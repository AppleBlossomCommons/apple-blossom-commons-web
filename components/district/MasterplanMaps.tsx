import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { masterplanMapImage } from "@/lib/district-maps";
import type { MasterplanGroup, MasterplanMap, Place } from "@/lib/districts";

/**
 * "On the masterplan" (owner request, Dec 15, 2026): maps cut from the masterplan's district sheets
 * (the Wine Village's pages 4 and 5; the Wellness District's page 7, Orchard Grove's page 8, Heritage Grove's pages 9 and 10 and Apple Blossom Residence's page 12 from Dec 17, 2026; Harvest Crossing's page 13, Summit Recreation Park's page 14, Discovery Commons's page 16, Orchard Preserve's page 17 and the Grand Orchard Hotel's page 18 from Dec 18, 2026), each with its legend as text, so the legend is the map's HTML
 * equivalent. Numbered lines carry the same circled numbers as the map. Shown above "What's planned
 * here"; districts without `masterplanMaps` skip the section.
 *
 * Dec 16, 2026 (owner: the full-width maps took most of the screen and put the legend out of sight):
 * on laptops and up, the legend is a column on the left, as on the masterplan sheet, and the map
 * sits beside it, held in view while the legend scrolls. Phones show the map, then the legend.
 * Dec 17, 2026 (owner: the map can be slightly bigger): legend one third, map two thirds (was 5:7).
 * Dec 17, 2026 (Heritage Grove): a map may carry the sheet's lead text (`intro`) and headed lists
 * (`groups`, the club house amenities), shown in the legend column.
 */
export function MasterplanMaps({ slug, maps }: { slug: string; maps: MasterplanMap[] }) {
  const shown = maps.flatMap((map) => {
    const image = masterplanMapImage(slug, map.id);
    return image ? [{ map, image }] : [];
  });
  if (shown.length === 0) return null;

  return (
    <section aria-labelledby="masterplan-title" className="px-[clamp(16px,4vw,56px)] pt-[clamp(48px,6vw,76px)] lg:px-(--frame-gutter)">
      <Reveal as="h2" kind="head" id="masterplan-title" className="mb-8 text-section leading-none sm:mb-12">
        On the masterplan
      </Reveal>
      <div className="flex flex-col gap-[clamp(56px,7vw,96px)]">
        {shown.map(({ map, image }) => (
          <div key={map.id} className="flex flex-col gap-6 sm:gap-8">
            <Reveal as="h3" kind="head" className="text-[26px] leading-[1.1] tracking-[-0.015em] sm:text-[32px]">
              {map.title}
            </Reveal>
            <div className="grid grid-cols-1 items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <Reveal as="figure" kind="card" className="flex flex-col gap-3 lg:sticky lg:top-[88px] lg:order-2">
                <div className="overflow-hidden rounded-card">
                  <Image
                    src={image}
                    alt={map.alt}
                    placeholder="blur"
                    sizes="(min-width: 1352px) 800px, (min-width: 1024px) 62vw, calc(100vw - 2 * clamp(16px, 4vw, 56px))"
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-base text-muted">
                  <span>From the July 2026 masterplan. Illustrative, not a survey or final design.</span>
                  <a
                    href={image.src}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex min-h-11 items-center font-bold text-hearth underline decoration-hearth/40 decoration-2 underline-offset-[3px] hover:decoration-hearth"
                  >
                    Open the map full size<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </figcaption>
              </Reveal>
              <div className="flex flex-col gap-8 lg:order-1">
                {map.intro && (
                  <Reveal as="p" kind="fade" className="text-[17px] leading-relaxed">
                    {map.intro}
                  </Reveal>
                )}
                {map.areas.length > 0 && <Legend places={map.areas} />}
                {map.numbered.length > 0 && <Legend places={map.numbered} numbered />}
                {map.groups?.map((group) => <Group key={group.name} group={group} />)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** One legend list. `numbered`: each line starts with its circled number, as on the map. */
function Legend({ places, numbered = false }: { places: Place[]; numbered?: boolean }) {
  return (
    <ul>
      {places.map((place, i) => (
        <Reveal as="li" kind="fade" key={`${i}-${place.name}`} className="flex gap-3.5 border-t border-line py-3.5 text-[17px] leading-snug last:border-b">
          {numbered && (
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-hearth text-[15px] font-bold leading-none">
              {i + 1}
            </span>
          )}
          <p>
            <span className="font-bold">{place.name}</span>
            {place.text && <> – {place.text}</>}
          </p>
        </Reveal>
      ))}
    </ul>
  );
}

/** A headed list from the sheet, such as one club house's amenities. */
function Group({ group }: { group: MasterplanGroup }) {
  return (
    <Reveal as="div" kind="fade" className="flex flex-col gap-3">
      <h4 className="text-[19px] font-bold leading-snug">{group.name}</h4>
      {group.intro && <p className="text-[17px] leading-relaxed">{group.intro}</p>}
      <ul>
        {group.items.map((item) => (
          <li key={item} className="border-t border-line py-2.5 text-[17px] leading-snug last:border-b">
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
