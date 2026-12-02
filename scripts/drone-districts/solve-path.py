"""Works out where the drone was, and which way its camera faced, from a tracer project.

Each keyframe in a project matches points in the video frame to points on the masterplan. With
data/plan-georeference.json (where the masterplan sits on the map) those plan points become real
ground positions, and a camera solve recovers the drone's position, height and heading.
The result is the "anchors" list a Site Tour aerial clip needs in data/tours.json:

    {"t": seconds, "ll": [lat, lng], "look": compass bearing the camera faces}

Usage (from the repo root, with the Python set up for the label tool):

    scripts/drone-labels/.venv/bin/python scripts/drone-districts/solve-path.py \\
        scripts/drone-districts/projects/DJI_0155.json [--offset 0] [--focal 3120 | --solve-focal]

--offset   seconds to subtract from the keyframe times (when the tour clip starts later in the original)
--focal    lens focal length in pixels at 3840 px wide. 3120 is what DJI_0155 and DJI_0171 solve to.
--solve-focal  estimate the focal length from the keyframes instead (needs several good keyframes)

The positions are as good as the matched points: expect tens of metres, not survey accuracy.
"""

import argparse
import json
import math

import cv2
import numpy as np

R = 6371008.8
REF = (47.8388, -119.988)  # site centre, for flat metres


def ll2en(la, lo):
    return ((lo - REF[1]) * math.radians(1) * R * math.cos(math.radians(REF[0])), (la - REF[0]) * math.radians(1) * R)


def en2ll(e, n):
    return (REF[0] + n / (math.radians(1) * R), REF[1] + e / (math.radians(1) * R * math.cos(math.radians(REF[0]))))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--offset", type=float, default=0.0)
    ap.add_argument("--focal", type=float, default=3120.0)
    ap.add_argument("--solve-focal", action="store_true")
    a = ap.parse_args()

    geo = json.load(open("data/plan-georeference.json"))
    lat_c, lng_c = np.array(geo["affine"]["lat"]), np.array(geo["affine"]["lng"])

    def plan2en(p):  # plan frame px -> sheet px -> lat/lng -> metres
        s = np.array([2 * p[0], 2 * p[1], 1.0])
        return ll2en(float(s @ lat_c), float(s @ lng_c))

    proj = json.load(open(a.project))
    obj, img, ts, size = [], [], [], None
    for s in proj["stills"]:
        pr = [p for p in s.get("pairs", []) if p.get("plan") and p.get("img")]
        if len(pr) < 4:
            continue
        obj.append(np.array([[*plan2en(p["plan"]), 0.0] for p in pr], np.float32))
        img.append(np.array([p["img"] for p in pr], np.float32))
        ts.append(s["t"])
        size = (s["w"], s["h"])
    if not obj:
        raise SystemExit("No keyframes with 4 or more matched points.")

    w, h = size
    f = a.focal * w / 3840
    K = np.array([[f, 0, w / 2], [0, f, h / 2], [0, 0, 1]], np.float64)
    dist = np.zeros(5)
    if a.solve_focal:
        # One lens for all keyframes: estimate its focal length together with every pose.
        flags = (cv2.CALIB_USE_INTRINSIC_GUESS | cv2.CALIB_FIX_PRINCIPAL_POINT | cv2.CALIB_FIX_ASPECT_RATIO
                 | cv2.CALIB_ZERO_TANGENT_DIST | cv2.CALIB_FIX_K1 | cv2.CALIB_FIX_K2 | cv2.CALIB_FIX_K3)
        rms, K, dist, rvecs, tvecs = cv2.calibrateCamera(obj, img, size, K, dist, flags=flags)
        print(f"overall fit {rms:.0f} px")
    else:
        # Known lens: solve each keyframe on its own (SQPnP finds the right pose even from 4 points).
        rvecs, tvecs = [], []
        for o, i in zip(obj, img):
            o64, i64 = o.astype(np.float64), i.astype(np.float64)
            _, rv, tv = cv2.solvePnP(o64, i64, K, dist, flags=cv2.SOLVEPNP_SQPNP)
            rv, tv = cv2.solvePnPRefineLM(o64, i64, K, dist, rv, tv)
            rvecs.append(rv)
            tvecs.append(tv)
    print(f"focal {K[0, 0] * 3840 / w:.0f} px at 3840 wide (horizontal view {math.degrees(2 * math.atan(w / 2 / K[0, 0])):.0f} deg)")

    anchors = []
    for t, rv, tv, o, i in zip(ts, rvecs, tvecs, obj, img):
        Rm, _ = cv2.Rodrigues(rv)
        C = (-Rm.T @ tv).ravel()
        axis = Rm.T @ np.array([0, 0, 1.0])  # optical axis in (east, north, up)
        look = (math.degrees(math.atan2(axis[0], axis[1])) + 360) % 360
        la, lo = en2ll(C[0], C[1])
        pr, _ = cv2.projectPoints(o, rv, tv, K, dist)
        err = float(np.median(np.linalg.norm(pr.reshape(-1, 2) - i, axis=1)))
        tt = round(t - a.offset, 2)
        print(f"  {tt:6.2f} s  {la:.6f}, {lo:.6f}  height {C[2]:4.0f} m  facing {look:5.1f} deg  "
              f"(points off by {err:.0f} px, median)")
        anchors.append({"t": tt, "ll": [round(la, 6), round(lo, 6)], "look": round(look)})
    print(json.dumps(anchors))


if __name__ == "__main__":
    main()
