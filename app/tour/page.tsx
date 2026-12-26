import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { preconnect } from "react-dom";
import { buttonClass } from "@/components/site/buttons";
import { TourExperience } from "@/components/tour/TourExperience";
import { mapDistricts } from "@/lib/tour-districts";
import { tourMapStart, tours, tourVideoBase } from "@/lib/tours";
import orchardLane from "@/public/images/about/about-hero-orchard-lane.jpg";
import hero from "@/public/images/tour/tour-hero-land.jpg";

export const metadata: Metadata = {
  title: "Site Tour",
  description: "Short drone flights over the land, and drives and walks around it, each paired with a map that follows along as the video plays.",
};

/**
 * Site Tour (docs/13-site-tour.md): a short photo header, the full-bleed sand stage with the From above /
 * On the ground switch, player, map, landmarks and clip list, then a linen closing band.
 */
export default function TourPage() {
  // The map tiles load straight away, and the clips on demand: open those connections early.
  preconnect("https://ibasemaps-api.arcgis.com");
  preconnect("https://static-map-tiles-api.arcgis.com");
  if (tourVideoBase.startsWith("https://")) preconnect(new URL(tourVideoBase).origin);

  return (
    <>
      {/* Photo header, kept short so the video starts on the first screen. */}
      <section aria-labelledby="tour-page-title" className="px-2 pb-2 sm:px-4 sm:pb-4 lg:px-(--wide-gutter)">
        <div className="relative isolate flex min-h-[340px] items-end overflow-hidden rounded-hero-sm px-5 pb-[26px] pt-24 sm:min-h-[400px] sm:rounded-hero sm:px-12 sm:pb-10">
          <Image
            src={hero}
            alt="Aerial view of a road winding through open golden land in autumn, with the town, Lake Chelan and the mountains beyond."
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="-z-20 object-cover object-[50%_32%]"
          />
          {/* The same dark-brown fade as the About header, so the white text keeps 4.5:1 contrast. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(59_47_42/0.82)_0%,rgb(59_47_42/0.69)_50%,rgb(59_47_42/0.6)_78%,rgb(59_47_42/0.1)_100%)] min-[900px]:bg-[linear-gradient(to_top,rgb(59_47_42/0.82)_0%,rgb(59_47_42/0.65)_64%,rgb(59_47_42/0)_88%)]"
          />
          <div className="grid w-full items-end gap-4 text-white min-[900px]:grid-cols-[auto_minmax(0,640px)] min-[900px]:justify-between min-[900px]:gap-16">
            <h1 id="tour-page-title" className="text-[46px] leading-[0.98] sm:text-page sm:leading-[0.96] sm:tracking-[-0.03em]">
              Site Tour
            </h1>
            <div>
              <p className="sm:text-[21px] sm:leading-lead">
                Short drone flights over the land, and drives and walks around it, each paired with a map that follows along as the video plays.
              </p>
              <p className="mt-2 text-[0.9375rem] leading-snug">
                Choose a clip and press play. Select any landmark, or any point on a route, to jump to that moment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <TourExperience tours={tours} videoBase={tourVideoBase} mapStart={tourMapStart} mapDistricts={mapDistricts} />

      {/* Closing question on a photo card. The space above matches the footer's own top margin, so it is even above and below. */}
      <section aria-labelledby="tour-questions-title" className="px-2 pt-[clamp(64px,7vw,96px)] sm:px-4 lg:px-(--wide-gutter)">
        <div className="relative isolate flex min-h-[500px] items-end overflow-hidden rounded-hero-sm px-5 pb-[26px] pt-40 sm:min-h-[460px] sm:items-center sm:rounded-hero sm:px-12 sm:py-16">
          <Image
            src={orchardLane}
            alt="Illustrative concept of a dirt lane between blossoming apple trees, leading down toward a lake and mountains."
            fill
            placeholder="blur"
            sizes="100vw"
            className="-z-20 object-cover object-[50%_60%]"
          />
          {/* Dark-brown fade behind the text (from the bottom on phones, from the left above), so white text keeps 4.5:1 contrast. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(59_47_42/0.82)_0px,rgb(59_47_42/0.7)_330px,rgb(59_47_42/0)_100%)] sm:bg-[linear-gradient(to_right,rgb(59_47_42/0.82)_0px,rgb(59_47_42/0.7)_500px,rgb(59_47_42/0)_900px)]"
          />
          <div className="text-white">
            <h2 id="tour-questions-title" className="max-w-[18ch] text-4xl leading-none sm:text-section">
              Questions about the land or the plan?
            </h2>
            <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
              <Link href="/plan" className={buttonClass("onPhoto", "lg")}>
                See the plan
              </Link>
              <Link href="/contact" className={buttonClass("primary", "lg")}>
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
