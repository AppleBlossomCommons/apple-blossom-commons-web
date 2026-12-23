import Image, { type StaticImageData } from "next/image";
import { ArrowRight, ChevronDown } from "@/components/site/icons";
import { chapterEyebrow } from "@/components/site/layout";
import { frameworkRow, VISION_FRAMEWORK } from "@/lib/developer-vision";
import therapy from "@/public/images/plan/wellness-clinics-therapy.webp";
import courtyard from "@/public/images/plan/heritage-courtyard.webp";
import cottages from "@/public/images/plan/orchard-cottage-homes.webp";
import shops from "@/public/images/plan/village-neighborhood-shops.webp";

/**
 * "One connected community": the table on the last page of Andy's Complete Developer Vision, drawn
 * as one picture and moved to the top of Our Vision (owner, Dec 22, 2026), because it explains the
 * whole vision at a glance: what is already there, the plan, its four parts, the technology that
 * connects them, and the community they make. Read top to bottom; the arrows mark each step.
 *
 * Real text in an ordered list, so it reads in order on phones and to screen readers. The group is
 * seamless (docs/04, rule 10): no gaps or outlines, neighboring fills differ, only the outer
 * corners are rounded. His disclaimer stays in view under it. The photos are decorative.
 */
const parts: { id: string; href: string; photo: StaticImageData; fill: string }[] = [
  { id: "residential", href: "#beautiful-homes", photo: cottages, fill: "bg-tint-butter" },
  { id: "senior", href: "#aging-in-place", photo: courtyard, fill: "bg-linen" },
  { id: "healthcare", href: "#healthcare", photo: therapy, fill: "bg-tint-butter" },
  { id: "commercial", href: "#complete-community", photo: shops, fill: "bg-linen" },
];

/** The step from one row to the next: a round arrow sitting on the seam. */
function Step() {
  return (
    <span
      aria-hidden="true"
      className="absolute left-1/2 top-0 z-10 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-linen text-sage-deep"
    >
      <ChevronDown className="size-4" />
    </span>
  );
}

function Band({ id, fill, first = false, strong = false }: { id: string; fill: string; first?: boolean; strong?: boolean }) {
  const row = frameworkRow(id);
  return (
    <li className={`relative ${fill} px-6 py-7 text-center sm:px-10 lg:pb-6 lg:pt-5`}>
      {!first && <Step />}
      <h3 className={strong ? "text-[26px] leading-[1.1] sm:text-[clamp(30px,2.5vw,36px)]" : "text-[22px] leading-[1.15] sm:text-[24px]"}>{row.name}</h3>
      <p className="mx-auto mt-1.5 max-w-[62ch] text-lg lg:max-w-none">{row.detail}</p>
    </li>
  );
}

export function VisionFramework() {
  return (
    <section
      aria-labelledby="framework-title"
      className="bg-sand px-[clamp(16px,4vw,56px)] pb-[clamp(48px,5vw,72px)] pt-[clamp(40px,2.8vw,48px)] lg:px-(--frame-gutter)"
    >
      <p className={chapterEyebrow}>{VISION_FRAMEWORK.label}</p>
      <h2 id="framework-title" className="mb-6 mt-2 text-section leading-none">
        {VISION_FRAMEWORK.title}
      </h2>

      <ol className="overflow-hidden rounded-[clamp(16px,1.6vw,24px)]">
        <Band id="location" fill="bg-tint-lime" first />
        <Band id="plan" fill="bg-linen" />
        <li className="relative">
          <Step />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
            {parts.map((p, i) => {
              const row = frameworkRow(p.id);
              // Phones: a small photo beside the text, so the whole picture stays short. Two by two on tablets, the fills go checkerboard; four in a row on wide screens.
              const fill = i === 2 ? "bg-tint-butter sm:max-lg:bg-linen" : i === 3 ? "bg-linen sm:max-lg:bg-tint-butter" : p.fill;
              return (
                <li key={p.id} className={`group relative flex sm:flex-col ${fill}`}>
                  <div className="relative w-[34%] shrink-0 overflow-hidden sm:aspect-[2/1] sm:w-auto">
                    <Image src={p.photo} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 34vw" className="object-cover" />
                  </div>
                  <div className="flex grow flex-col gap-1.5 px-4 py-5 sm:px-5 sm:pb-6 sm:pt-4 lg:pb-7">
                    <h3 className="flex items-start justify-between gap-3 text-[20px] leading-[1.15] sm:text-[21px]">
                      {/* The whole card is the link (its ::after covers it). The focus ring sits inside, since the group clips its edges. */}
                      <a
                        href={p.href}
                        className="text-hearth no-underline outline-none after:absolute after:inset-0 after:content-[''] hover:text-hearth focus-visible:after:outline-2 focus-visible:after:-outline-offset-6 focus-visible:after:outline-lake-deep"
                      >
                        {row.name}
                      </a>
                      <ArrowRight className="mt-0.5 size-5 shrink-0 text-sage-deep transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1" />
                    </h3>
                    <p className="text-[17px] leading-[1.4] sm:text-lg">{row.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </li>
        <Band id="technology" fill="bg-tint-sky" />
        <Band id="community" fill="bg-orange" strong />
      </ol>

      <p className="mt-6 max-w-[88ch] text-base text-muted">{VISION_FRAMEWORK.disclaimer}</p>
    </section>
  );
}
