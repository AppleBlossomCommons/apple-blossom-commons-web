"""Render a drone video with the masterplan districts following the ground.

    python3 scripts/drone-districts/render.py PROJECT.json [--start 0 --end 31]

PROJECT.json is a project file saved from the Drone district tracer ("Save… > Project file").
Every frame of the video that has 4 or more matched points becomes a keyframe: there the
districts sit exactly where the tracer projected them. Between keyframes the ground is tracked
with optical flow (many points, one plane fitted per frame), forward from one keyframe and
backward from the next, and the two are blended so errors don't build up. Before the first and
after the last keyframe there is only one direction to track, so drift can grow there: add
keyframes every 3-6 seconds for long clips.

Districts drawn: those you projected on the keyframes (or --districts wine,discovery,...).
Shapes come from data/district-geometry-v1.json and colors and names from data/districts.json.
Output: drone-videos/districts/<video>_districts_<start>-<end>s.mp4 (H.264, no audio).
"""
import argparse
import json
import os
import subprocess
import sys
import tempfile
import time

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
DATA = os.path.join(ROOT, "data")
VIDEOS = os.path.join(ROOT, "drone-videos")
OUT_DIR = os.path.join(VIDEOS, "districts")
NOTE = "Illustrative interpretation of the July 2026 masterplan. Not a survey or final design."
FONTS_BOLD = ["/System/Library/Fonts/Supplemental/Arial Bold.ttf", "/Library/Fonts/Arial Bold.ttf",
              "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
              "/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]
FONTS_REG = ["/System/Library/Fonts/Supplemental/Arial.ttf", "/Library/Fonts/Arial.ttf",
             "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
             "/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf",
             "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]
TRACK_W = 960
LK = dict(winSize=(21, 21), maxLevel=4, criteria=(cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 30, 0.01))
HEARTH = (46, 36, 29)


def log(msg):
    print(msg, flush=True)


def load_font(cands, size):
    for p in cands:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default(size)


# ---------------------------------------------------------------- video io
def probe(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                        "stream=width,height,r_frame_rate:format=duration", "-of", "json", path],
                       capture_output=True, text=True, check=True)
    j = json.loads(r.stdout)
    s = j["streams"][0]
    num, den = map(int, s["r_frame_rate"].split("/"))
    return s["width"], s["height"], num / den, float(j["format"]["duration"])


def reader(path, start, end, w, h, fmt):
    vf = f"scale={w}:{h}:flags=area,format={fmt}"
    return subprocess.Popen(["ffmpeg", "-v", "error", "-ss", f"{start:.3f}", "-i", path, "-t", f"{end - start:.3f}",
                             "-vf", vf, "-f", "rawvideo", "-"], stdout=subprocess.PIPE, bufsize=10 ** 8)


def read(proc, n):
    b = proc.stdout.read(n)
    return b if len(b) == n else None


# ---------------------------------------------------------------- geometry
def load_plan():
    g = json.load(open(os.path.join(DATA, "district-geometry-v1.json")))
    W, H = g["size"]
    plan = {k: [np.array([[x + W / 2, H / 2 - y] for x, y in p], np.float64) for p in polys]
            for k, polys in g["polys"].items()}
    return plan, (W, H)


def load_districts():
    d = json.load(open(os.path.join(DATA, "districts.json")))
    lst = d["districts"] if isinstance(d, dict) else d
    return sorted(lst, key=lambda x: x.get("n", 99))


def hexrgb(c):
    c = c.lstrip("#")
    return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4))


def darker(rgb, k=0.55):
    return tuple(int(v + (t - v) * k) for v, t in zip(rgb, HEARTH))


def homog(H, pts):
    return np.c_[pts, np.ones(len(pts))] @ H.T


def clip_w(P, wmin):
    """Clip a projected (homogeneous) polygon to w >= wmin, then divide. Keeps shapes sane near the horizon."""
    out = []
    n = len(P)
    for i in range(n):
        a, b = P[i], P[(i + 1) % n]
        ai, bi = a[2] >= wmin, b[2] >= wmin
        if ai:
            out.append(a)
        if ai != bi:
            t = (wmin - a[2]) / (b[2] - a[2])
            out.append(a + (b - a) * t)
    if len(out) < 3:
        return np.zeros((0, 2))
    out = np.array(out)
    return out[:, :2] / out[:, 2:3]


def clip_rect(poly, x0, y0, x1, y1):
    def clip(pts, inside, inter):
        res = []
        for i in range(len(pts)):
            a, b = pts[i], pts[(i + 1) % len(pts)]
            if inside(a):
                res.append(a)
                if not inside(b):
                    res.append(inter(a, b))
            elif inside(b):
                res.append(inter(a, b))
        return res

    def ix(x):
        return lambda a, b: (x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]))

    def iy(y):
        return lambda a, b: (a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y)

    pts = [tuple(p) for p in poly]
    for ins, it in ((lambda p: p[0] >= x0, ix(x0)), (lambda p: p[0] <= x1, ix(x1)),
                    (lambda p: p[1] >= y0, iy(y0)), (lambda p: p[1] <= y1, iy(y1))):
        if not pts:
            break
        pts = clip(pts, ins, it)
    return np.array(pts) if len(pts) >= 3 else np.zeros((0, 2))


def area_centroid(p):
    x, y = p[:, 0], p[:, 1]
    x1, y1 = np.roll(x, -1), np.roll(y, -1)
    f = x * y1 - x1 * y
    a = f.sum() / 2
    if abs(a) < 1e-6:
        return 0.0, p.mean(axis=0)
    return abs(a), np.array([((x + x1) * f).sum() / (6 * a), ((y + y1) * f).sum() / (6 * a)])


# ---------------------------------------------------------------- homographies
def normalize(H, center):
    w = homog(H, np.array([center]))[0, 2]
    return H / w if abs(w) > 1e-12 else H


def keyframes(project, video_name, start, end, fps, vw, vh):
    ks = []
    for s in project.get("stills", []):
        if (s.get("source") or {}).get("name") != video_name or s.get("t") is None:
            continue
        if not (start - 1e-6 <= s["t"] <= end + 1e-6):
            continue
        pr = [p for p in s.get("pairs", []) if p.get("plan") and p.get("img")]
        if len(pr) < 4:
            continue
        sx = vw / (s.get("w") or vw)
        sy = vh / (s.get("h") or vh)
        src = np.array([p["plan"] for p in pr], np.float64)
        dst = np.array([[p["img"][0] * sx, p["img"][1] * sy] for p in pr], np.float64)
        H, _ = cv2.findHomography(src, dst, 0)
        if H is None:
            log(f"  skipped the frame at {s['t']:.2f}s: its points can't be matched")
            continue
        ks.append(dict(i=int(round((s["t"] - start) * fps)), t=s["t"], H=H, plan_pts=src,
                       keys={sh["key"] for sh in s.get("shapes", [])}))
    ks.sort(key=lambda k: k["i"])
    out = []
    for k in ks:
        if out and out[-1]["i"] == k["i"]:
            out[-1] = k
        else:
            out.append(k)
    return out


class Tracker:
    def __init__(self, frames, hull, plan_pts, center):
        self.frames, self.hull, self.plan_pts, self.center = frames, hull, plan_pts, center
        self.misses = 0
        h, w = frames.shape[1:]
        self.w, self.h = w, h

    def wmin(self, H):
        ws = homog(H, self.plan_pts)[:, 2]
        return 0.2 * ws.min() if ws.min() > 0 else 1e-3

    def mask(self, H):
        m = np.zeros((self.h, self.w), np.uint8)
        poly = clip_w(homog(H, self.hull), self.wmin(H))
        if len(poly) >= 3:
            poly = clip_rect(poly, -10, -10, self.w + 10, self.h + 10)
        if len(poly) >= 3:
            cv2.fillPoly(m, [np.round(poly).astype(np.int32)], 255)
        if m.mean() < 255 * 0.06:   # site barely in view: use the lower half of the frame
            m[:] = 0
            m[self.h // 2:] = 255
        return m

    def step(self, i, j, H):
        a, b = self.frames[i], self.frames[j]
        pts = cv2.goodFeaturesToTrack(a, maxCorners=900, qualityLevel=0.005, minDistance=7,
                                      mask=self.mask(H), blockSize=7)
        if pts is None or len(pts) < 15:
            return None
        nxt, st, _ = cv2.calcOpticalFlowPyrLK(a, b, pts, None, **LK)
        back, st2, _ = cv2.calcOpticalFlowPyrLK(b, a, nxt, None, **LK)
        ok = (st.ravel() == 1) & (st2.ravel() == 1) & (np.linalg.norm((back - pts).reshape(-1, 2), axis=1) < 0.8)
        if ok.sum() < 15:
            return None
        G, inl = cv2.findHomography(pts[ok], nxt[ok], cv2.RANSAC, 1.5, maxIters=4000, confidence=0.995)
        if G is None or inl is None or inl.sum() < 12:
            return None
        return G

    def chain(self, i0, H0, i1):
        step = 1 if i1 > i0 else -1
        Hs = {i0: H0}
        H, prev = H0, np.eye(3)
        i = i0
        while i != i1:
            j = i + step
            G = self.step(i, j, H)
            if G is None:
                G = prev
                self.misses += 1
            H = normalize(G @ H, self.center)
            Hs[j] = H
            prev = G
            i = j
        return Hs


def smoothstep(x):
    x = min(max(x, 0.0), 1.0)
    return x * x * (3 - 2 * x)


def solve(frames, ks, n, hull, center, smooth):
    """Per-frame plan -> tracking-frame homographies."""
    plan_pts = np.vstack([k["plan_pts"] for k in ks])
    tr = Tracker(frames, hull, plan_pts, center)
    Hf = [None] * n
    first, last = ks[0], ks[-1]
    total = n
    done = 0
    t0 = time.time()

    def report(extra):
        nonlocal done
        done += extra
        log(f"  tracking {min(done, total)}/{total} frames ({time.time() - t0:.0f}s)")

    if first["i"] > 0:
        b = tr.chain(first["i"], first["Ht"], 0)
        for t in range(0, first["i"] + 1):
            Hf[t] = b[t]
        report(first["i"])
    for a, b in zip(ks, ks[1:]):
        fw = tr.chain(a["i"], a["Ht"], b["i"])
        bw = tr.chain(b["i"], b["Ht"], a["i"])
        span = b["i"] - a["i"]
        for t in range(a["i"], b["i"] + 1):
            w = smoothstep((t - a["i"]) / span)
            Hf[t] = normalize((1 - w) * fw[t] + w * bw[t], center)
        report(span)
    if last["i"] < n - 1:
        f = tr.chain(last["i"], last["Ht"], n - 1)
        for t in range(last["i"], n):
            Hf[t] = f[t]
        report(n - 1 - last["i"])
    for k in ks:
        Hf[k["i"]] = k["Ht"]
    if smooth > 0:
        keyset = {k["i"] for k in ks}
        sm = []
        for t in range(n):
            if t in keyset:
                sm.append(Hf[t])
                continue
            lo, hi = max(0, t - smooth), min(n, t + smooth + 1)
            sm.append(normalize(sum(Hf[lo:hi]) / (hi - lo), center))
        Hf = sm
    if tr.misses:
        log(f"  note: tracking fell back to the previous motion on {tr.misses} frame steps")
    return Hf, plan_pts


# ---------------------------------------------------------------- drawing
class Painter:
    def __init__(self, ow, oh, plan, districts, keys, opacity):
        self.ow, self.oh = ow, oh
        self.plan = plan
        self.items = [(d["key"], d["name"], hexrgb(d["color"])) for d in districts if d["key"] in keys and d["key"] in plan]
        self.opacity = opacity
        self.font = load_font(FONTS_BOLD, max(14, round(oh * 0.0205)))
        self.note_font = load_font(FONTS_REG, max(13, round(oh * 0.021)))
        gh = int(oh * 0.13)
        g = np.linspace(0, 0.62, gh, dtype=np.float32) ** 1.2
        self.grad_y0 = oh - gh
        self.grad = g[:, None, None]
        self.grad_col = np.array([46, 32, 22], np.float32)
        self.labels = {}   # key -> [x, y, alpha]
        self.lw = max(1, round(oh / 540))

    def polys(self, H, key, wmin):
        out = []
        m = self.ow
        for p in self.plan[key]:
            q = clip_w(homog(H, p), wmin)
            if len(q) >= 3:
                q = clip_rect(q, -m, -m, self.ow + m, self.oh + m)
            if len(q) >= 3:
                out.append(q)
        return out

    def draw(self, frame, H, wmin, fade, dt):
        oh, ow = self.oh, self.ow
        f = frame
        shapes = []
        for key, name, rgb in self.items:
            ps = self.polys(H, key, wmin)
            shapes.append((key, name, rgb, ps))
            if not ps or fade <= 0:
                continue
            allp = np.vstack(ps)
            x0, y0 = np.floor(np.maximum(allp.min(0), 0)).astype(int)
            x1, y1 = np.ceil(np.minimum(allp.max(0), [ow - 1, oh - 1])).astype(int)
            if x1 <= x0 or y1 <= y0:
                continue
            m = np.zeros((y1 - y0 + 1, x1 - x0 + 1), np.uint8)
            cv2.fillPoly(m, [np.round((q - [x0, y0]) * 16).astype(np.int32) for q in ps], 255, cv2.LINE_AA, shift=4)
            a = (m.astype(np.float32) * (self.opacity * fade / 255))[..., None]
            roi = f[y0:y1 + 1, x0:x1 + 1].astype(np.float32)
            f[y0:y1 + 1, x0:x1 + 1] = (roi + (np.array(rgb, np.float32) - roi) * a).astype(np.uint8)
        if fade > 0:
            over = f.copy()
            for key, name, rgb, ps in shapes:
                pts = [np.round(q * 16).astype(np.int32) for q in ps]
                if pts:
                    cv2.polylines(over, pts, True, (255, 255, 255), 3 * self.lw, cv2.LINE_AA, shift=4)
                    cv2.polylines(over, pts, True, darker(rgb), max(1, round(1.4 * self.lw)), cv2.LINE_AA, shift=4)
            cv2.addWeighted(over, fade * 0.95, f, 1 - fade * 0.95, 0, dst=f)
        # note gradient
        r = f[self.grad_y0:].astype(np.float32)
        f[self.grad_y0:] = (r + (self.grad_col - r) * self.grad).astype(np.uint8)
        img = Image.fromarray(f)
        d = ImageDraw.Draw(img, "RGBA")
        # labels: largest visible piece of each district, smoothed
        for key, name, rgb, ps in shapes:
            best, pos = 0.0, None
            for q in ps:
                v = clip_rect(q, 0, 0, ow, oh)
                if len(v) >= 3:
                    a, c = area_centroid(v)
                    if a > best:
                        best, pos = a, c
            lab = self.labels.setdefault(key, [None, None, 0.0])
            show = pos is not None and best > ow * oh * 0.004
            target = 1.0 if show else 0.0
            lab[2] += np.clip(target - lab[2], -dt / 0.4, dt / 0.4)
            if show:
                if lab[0] is None:
                    lab[0], lab[1] = pos
                else:
                    lab[0] += (pos[0] - lab[0]) * 0.25
                    lab[1] += (pos[1] - lab[1]) * 0.25
            al = lab[2] * fade
            if al <= 0.02 or lab[0] is None:
                continue
            tw = d.textlength(name, font=self.font)
            ph = self.font.size * 1.75
            pw = tw + self.font.size * 1.3
            x = min(max(lab[0], pw / 2 + 8), ow - pw / 2 - 8)
            y = min(max(lab[1], ph / 2 + 8), self.grad_y0 - ph / 2)
            d.rounded_rectangle([x - pw / 2, y - ph / 2, x + pw / 2, y + ph / 2], radius=ph / 2,
                                fill=(46, 36, 29, int(215 * al)))
            d.text((x, y), name, font=self.font, fill=(255, 255, 255, int(255 * al)), anchor="mm")
        d.text((round(ow * 0.025), round(oh - oh * 0.035)), NOTE, font=self.note_font, fill=(255, 255, 255, 255), anchor="ls")
        return np.asarray(img)


# ---------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("project", help="project .json saved from the Drone district tracer")
    ap.add_argument("--video", help="video file (default: drone-videos/<name in the project>)")
    ap.add_argument("--start", type=float, default=0.0, help="start time in seconds (default 0)")
    ap.add_argument("--end", type=float, help="end time in seconds (default: end of the clip)")
    ap.add_argument("--width", type=int, default=1920, help="output width (default 1920)")
    ap.add_argument("--districts", help="comma-separated keys to draw (default: those on your keyframes)")
    ap.add_argument("--opacity", type=float, default=0.5, help="fill opacity, 0-1 (default 0.5)")
    ap.add_argument("--reveal", type=float, help="seconds after --start when districts start fading in (default 0.5)")
    ap.add_argument("--fade", type=float, default=1.2, help="fade-in length in seconds (default 1.2)")
    ap.add_argument("--smooth", type=int, default=2, help="frames of smoothing on each side (default 2, 0 = off)")
    ap.add_argument("--previews", help="comma-separated times (s) to also save as .jpg for checking")
    ap.add_argument("--crf", type=int, default=20, help="H.264 quality, lower is better (default 20)")
    ap.add_argument("--out", help="output file (default drone-videos/districts/...)")
    args = ap.parse_args()

    project = json.load(open(args.project))
    names = sorted({(s.get("source") or {}).get("name") for s in project.get("stills", [])} - {None})
    if not names:
        sys.exit("The project has no frames from a video.")
    video = args.video or os.path.join(VIDEOS, names[0])
    vname = os.path.basename(video)
    if not os.path.exists(video):
        sys.exit(f"Can't find {video}. Put the original clip in drone-videos/ or pass --video.")
    vw, vh, fps, dur = probe(video)
    start = max(0.0, args.start)
    end = min(dur, args.end if args.end else dur)
    ks = keyframes(project, vname, start, end, fps, vw, vh)
    if not ks:
        sys.exit(f"No keyframes for {vname} between {start:.1f}s and {end:.1f}s. A keyframe is a frame with 4 or more matched points.")
    log(f"{vname}: {vw}x{vh} at {fps:.2f} fps, rendering {start:.2f}-{end:.2f}s with {len(ks)} keyframe(s) at "
        + ", ".join(f"{k['t']:.2f}s" for k in ks))

    plan, (PW, PH) = load_plan()
    center = (PW / 2, PH / 2)
    allpts = np.vstack([p for ps in plan.values() for p in ps]).astype(np.float32)
    hull = cv2.convexHull(allpts).reshape(-1, 2).astype(np.float64)
    hc = hull.mean(axis=0)
    hull = hc + (hull - hc) * 1.3

    tw = TRACK_W
    th = int(round(vh * tw / vw / 2) * 2)
    St = np.diag([tw / vw, th / vh, 1.0])
    for k in ks:
        k["Ht"] = normalize(St @ k["H"], center)

    # pass 1: tracking frames
    n_est = int(np.ceil((end - start) * fps)) + 3
    tmp = tempfile.NamedTemporaryFile(prefix="abc-track-", suffix=".u8", delete=False)
    tmp.close()
    frames = np.memmap(tmp.name, dtype=np.uint8, mode="w+", shape=(n_est, th, tw))
    t0 = time.time()
    proc = reader(video, start, end, tw, th, "gray")
    n = 0
    while n < n_est:
        b = read(proc, tw * th)
        if b is None:
            break
        frames[n] = np.frombuffer(b, np.uint8).reshape(th, tw)
        n += 1
        if n % 150 == 0:
            log(f"  reading {n} frames ({time.time() - t0:.0f}s)")
    proc.stdout.close()
    proc.wait()
    log(f"  read {n} frames in {time.time() - t0:.0f}s")
    for k in ks:
        k["i"] = min(k["i"], n - 1)
    try:
        Ht, plan_pts = solve(frames, ks, n, hull, center, args.smooth)
    finally:
        del frames
        os.unlink(tmp.name)

    # pass 2: render
    ow = args.width
    oh = int(round(vh * ow / vw / 2) * 2)
    So = np.diag([ow / tw, oh / th, 1.0])
    keys = set(args.districts.split(",")) if args.districts else set().union(*[k["keys"] for k in ks])
    if not keys:
        keys = set(plan)
    painter = Painter(ow, oh, plan, load_districts(), keys, args.opacity)
    os.makedirs(OUT_DIR, exist_ok=True)
    stem = os.path.splitext(vname)[0]
    out = args.out or os.path.join(OUT_DIR, f"{stem}_districts_{start:.0f}-{end:.0f}s.mp4")
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{ow}x{oh}",
                            "-r", f"{fps}", "-i", "-", "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", str(args.crf),
                            "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], stdin=subprocess.PIPE)
    prev_t = sorted(float(x) for x in args.previews.split(",")) if args.previews else []
    prev_i = {int(round((t - start) * fps)): t for t in prev_t}
    reveal = args.reveal if args.reveal is not None else 0.5
    proc = reader(video, start, end, ow, oh, "rgb24")
    t0 = time.time()
    for i in range(n):
        b = read(proc, ow * oh * 3)
        if b is None:
            break
        frame = np.frombuffer(b, np.uint8).reshape(oh, ow, 3).copy()
        H = normalize(So @ Ht[i], center)
        ws = homog(H, plan_pts)[:, 2]
        wmin = 0.2 * ws.min() if ws.min() > 0 else 1e-3
        fade = smoothstep((i / fps - reveal) / args.fade) if args.fade > 0 else 1.0
        img = painter.draw(frame, H, wmin, fade, 1 / fps)
        enc.stdin.write(img.tobytes())
        if i in prev_i:
            p = os.path.join(OUT_DIR, f"{stem}_preview_{prev_i[i]:.1f}s.jpg")
            Image.fromarray(img).save(p, quality=88)
        if (i + 1) % 150 == 0:
            log(f"  rendering {i + 1}/{n} frames ({time.time() - t0:.0f}s)")
    proc.stdout.close()
    proc.wait()
    enc.stdin.close()
    enc.wait()
    log(f"Done: {os.path.relpath(out, ROOT)}")


if __name__ == "__main__":
    main()
