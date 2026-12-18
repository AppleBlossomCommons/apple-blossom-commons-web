import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ConceptNote } from "@/components/site/Places";
import { featureImage } from "@/lib/district-feature";
import type { DistrictFeature } from "@/lib/districts";

/**
 * A district's feature (owner request, Dec 18, 2026): a heading, one picture and a short list, shown
 * instead of "What's planned here". Discovery Commons uses it for the Learn, Engage, Thrive and
 * Belong lines from page 18 of the July 16, 2026 masterplan. Laptops and up: picture on the left,
 * list on the right; phones: picture, then list. The concept note follows, as under the place cards.
 */
export function DistrictFeatureSection({ feature }: { feature: DistrictFeature }) {
  const image = featureImage(feature.image);

  return (
    <section aria-labelledby="feature-title" className="px-[clamp(16px,4vw,56px)] pt-[clamp(48px,6vw,76px)] lg:px-(--frame-gutter)">
      <Reveal as="h2" kind="head" id="feature-title" className="mb-8 max-w-[860px] text-section leading-[1.05] sm:mb-12">
        {feature.title}
      </Reveal>
      <div className="grid grid-cols-1 items-center gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        {image && (
          <Reveal as="div" kind="card" className="overflow-hidden rounded-card">
            <Image
              src={image}
              alt={feature.alt}
              placeholder="blur"
              sizes="(min-width: 1352px) 720px, (min-width: 1024px) 55vw, calc(100vw - 2 * clamp(16px, 4vw, 56px))"
              className="block h-auto w-full"
            />
          </Reveal>
        )}
        <ul>
          {feature.items.map((item) => (
            <Reveal as="li" kind="fade" key={item.name} className="flex flex-col gap-1 border-t border-line py-5 last:border-b">
              <span className="text-card font-bold leading-tight">{item.name}</span>
              <span className="text-[17px] leading-snug">{item.text}</span>
            </Reveal>
          ))}
        </ul>
      </div>
      <ConceptNote className="mt-10 sm:mt-14" />
    </section>
  );
}
