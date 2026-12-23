"use client";

import type { StaticImageData } from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { type Bounds, DistrictMap, DistrictRoundel } from "@/components/plan/DistrictMap";
import type { PlanDistrict } from "@/components/plan/types";
import { buttonClass } from "@/components/site/buttons";
import { useSiteTransition } from "@/components/transitions/SiteTransition";
import { DistrictLink } from "@/components/transitions/TransitionLinks";

/**
 * Andy's district map beside "A master plan with a purpose" on Our Vision (owner, Dec 15, 2026: "much
 * like the one from /plan"). It replaced the 3D map ("Ten neighborhoods, one plan", HomeMap), which
 * is archived. The same map as The Plan's (DistrictMap), with a short numbered list of the
 * districts under it instead of Andy's full legend, which stays on The Plan.
 *
 * The list is the keyboard and screen-reader path: each name links to its district page, and
 * pointing at or focusing one outlines it on the map. A click on the map opens that district too.
 */
export function VisionDistrictMap({
  districts,
  image,
  bounds,
  disclaimer,
}: {
  districts: PlanDistrict[];
  image: StaticImageData;
  bounds: Bounds;
  disclaimer: string;
}) {
  const [active, setActive] = useState<string | null>(null);
  const transition = useSiteTransition();
  const router = useRouter();

  const open = (key: string, point: { x: number; y: number }) => {
    const d = districts.find((x) => x.key === key);
    if (!d) return;
    if (transition) transition.toDistrict({ slug: d.slug, color: d.color }, point);
    else router.push(`/districts/${d.slug}`);
  };

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <DistrictMap
        districts={districts}
        image={image}
        bounds={bounds}
        disclaimer={disclaimer}
        active={active}
        onHover={setActive}
        onChoose={open}
        sizes="(min-width: 1024px) 52vw, 100vw"
      />
      <nav aria-label="Districts">
        <ol className="grid gap-x-4 gap-y-0.5 sm:grid-cols-2">
          {districts.map((d) => (
            <li key={d.key}>
              <DistrictLink
                district={{ slug: d.slug, color: d.color }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(d.key)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(d.key)}
                onBlur={() => setActive(null)}
                className={`flex min-h-11 items-center gap-2.5 rounded-chip px-2 py-1.5 lg:min-h-0 text-[17px] font-bold leading-snug transition-colors duration-200 motion-reduce:transition-none ${
                  active === d.key ? "bg-sand" : ""
                }`}
              >
                <DistrictRoundel district={d} size="sm" />
                {d.name}
              </DistrictLink>
            </li>
          ))}
        </ol>
      </nav>
      <Link href="/plan" className={`self-start ${buttonClass("secondary", "md")}`}>
        Explore The Plan
      </Link>
    </div>
  );
}
