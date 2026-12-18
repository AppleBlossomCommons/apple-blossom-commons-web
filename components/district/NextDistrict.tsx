import Image, { type StaticImageData } from "next/image";
import { DistrictLink } from "@/components/transitions/TransitionLinks";

/**
 * "Next district": a full-width band leading to the next district by number (10 wraps to 1). The
 * next district's image opens in a circle from the click point.
 *
 * Owner requests, Dec 17, 2026:
 * - `image`: one picture of the district the card leads to (`districtCoverImage` in
 *   lib/place-images.ts), on the band's right, or above the name on phones.
 * - `still`: the first frame of that district's drone clip fills the band, browned out the way the
 *   hero dims its film under the photos, with white text. The brown is 70% (the hero's is 62%) so the
 *   small label keeps 4.5:1 over the brightest parts of the photo. A square in the district's color
 *   marks it, as in the hero. Without a still, the band is the district's color with hearth text
 *   (7.6:1 or better on every district color).
 * - No arrow: the name underlines on hover instead.
 *
 * Both pictures are decorative: the link's text names the district, and they are on that district's
 * page with their alt text.
 */
export function NextDistrict({
  slug,
  n,
  name,
  color,
  image,
  still,
}: {
  slug: string;
  n: number;
  name: string;
  color: string;
  image?: { src: string };
  still?: StaticImageData;
}) {
  return (
    <nav aria-label="Next district" className="px-2 pb-2 sm:px-4 lg:px-(--frame-gutter) sm:pb-4">
      <DistrictLink
        district={{ slug, color }}
        style={{ background: color }}
        className={`group relative isolate flex w-full flex-wrap items-center justify-between gap-x-8 gap-y-4 overflow-hidden rounded-card no-underline ${
          still ? "text-white hover:text-white" : "text-hearth hover:text-hearth"
        } ${
          image
            ? "flex-col-reverse items-stretch p-3 pb-[clamp(24px,4vw,32px)] sm:flex-row sm:flex-nowrap sm:items-center sm:py-3 sm:pr-3 sm:pl-[clamp(20px,4vw,56px)]"
            : "px-[clamp(20px,4vw,56px)] py-[clamp(32px,4.5vw,64px)]"
        }`}
      >
        {still && (
          // Runs 14% past the band's bottom, so the caption printed along the bottom of every drone still
          // is cut off where the band is tall (phones) and the still shows at full height.
          <span aria-hidden="true" className="absolute inset-x-0 top-0 -bottom-[14%] -z-10">
            <Image src={still} alt="" fill sizes="(min-width: 1024px) 1240px, 100vw" placeholder="blur" className="object-cover" />
            <span className="absolute inset-0 bg-[rgb(38_30_26/0.7)]" />
          </span>
        )}
        <span className={`flex flex-col gap-2 ${image ? "px-[clamp(8px,2vw,16px)] sm:px-0" : ""}`}>
          <span className="flex items-center gap-2.5 text-base font-bold">
            {still && (
              <span aria-hidden="true" className="size-3 rounded-[3px] shadow-[0_0_0_1.5px_white]" style={{ background: color }} />
            )}
            Next district · {n}
          </span>
          <span className="font-display text-section font-semibold leading-none tracking-[-0.025em] decoration-2 underline-offset-[6px] group-hover:underline">
            {name}
          </span>
        </span>
        {image && (
          <span className="relative block aspect-[3/2] w-full shrink-0 overflow-hidden rounded-[calc(var(--radius-card)-4px)] sm:aspect-[16/9] sm:w-[clamp(260px,36%,460px)]">
            <Image src={image.src} alt="" fill sizes="(min-width: 640px) 460px, 100vw" className="object-cover" />
          </span>
        )}
      </DistrictLink>
    </nav>
  );
}
