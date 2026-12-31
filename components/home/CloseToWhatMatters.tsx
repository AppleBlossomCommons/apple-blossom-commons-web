import Link from "next/link";
import { ChapterDetails } from "@/components/home/ChapterDetails";
import { type NearbyPlace, NearbyPhotos } from "@/components/home/NearbyPhotos";
import { buttonClass } from "@/components/site/buttons";
import { whyChelanLink } from "@/components/site/nav";
import { chapterPart } from "@/lib/home-chapters";
import nearbyCvch from "@/public/images/home/nearby-cvch.jpg";
import nearbyHospital from "@/public/images/home/nearby-hospital.jpg";
import nearbyWalmart from "@/public/images/home/nearby-walmart.jpg";

/**
 * "Close to what matters most": Vision Book p. 22, word for word (docs/17-vision-book-content.md,
 * section 3). Its own section since Dec 13, 2026 (owner request; it used to be a few lines under the
 * map). Since Dec 15, 2026 each place shows as its name and the rest of its sentence over its
 * photo (the whole sentences stay for screen readers; see below). Each place is named as a nearby
 * resource, never a partner (CLAUDE.md, public copy rules).
 *
 * Photos: one per place, cycling (NearbyPhotos). Until Dec 15, 2026 only the hospital frame showed;
 * it replaced the wider aerial that sat beside "A vision, not a finished development", where the
 * hospital was the main subject by accident.
 *
 * Since Dec 14, 2026 it closes Home's chapter 5, "A day in the life", with the Vision Narrative's
 * "Healthcare close to home" behind "Read the full chapter" under the card. That chapter says the
 * same thing at length, including "Their presence does not establish a formal partnership".
 */
// Vision Book p. 22, one sentence per place, each with its photo (owner, Dec 15, 2026: the card
// cycles through the three places, NearbyPhotos). All three photos are 16:9 stills from Andy's drone
// flights, with no location data: the hospital from DJI_0150 at 0:24 (whole frame), CVCH from
// DJI_0194 at 0:38 (the right part: the clinic is the gray building; the one on the left of the
// whole frame is the hospital) and Walmart Supercenter from DJI_0166 at 0:43.
// `name` and `detail` set out over the photo (owner's layout, Dec 15, 2026): the place's name, then
// the rest of its sentence after the verb ("offers the", "provides", "offers"), first letter capitalized.
// Andy hasn't seen the shortened lines; screen readers get the whole sentences.
// Also on Why Chelan? (app/why-chelan/page.tsx).
export const nearbyPlaces: NearbyPlace[] = [
  {
    line: "Lake Chelan Health Hospital offers the reassurance of nearby hospital and emergency medical services.",
    name: "Lake Chelan Health Hospital",
    detail: "Reassurance of nearby hospital and emergency medical services",
    photo: nearbyHospital,
    alt: "Aerial view of the Lake Chelan Health Hospital campus, a low building with landscaped lawns, with the town of Chelan, Lake Chelan and the mountains beyond.",
    focus: "object-[45%_50%]",
  },
  {
    line: "Columbia Valley Community Health (CVCH) provides community-based healthcare.",
    name: "Columbia Valley Community Health (CVCH)",
    detail: "Community-based healthcare",
    photo: nearbyCvch,
    alt: "Aerial view of the Columbia Valley Community Health clinic in Chelan, a low gray building among autumn trees, with homes on the hillside, Lake Chelan and the mountains beyond.",
    focus: "object-[72%_50%]",
  },
  {
    line: "Walmart Supercenter offers everyday shopping and household essentials.",
    name: "Walmart Supercenter",
    detail: "Everyday shopping and household essentials",
    photo: nearbyWalmart,
    alt: "Aerial view of the Walmart Supercenter in Chelan, with red autumn trees along its parking lot and dry hills and mountains beyond.",
    focus: "object-[35%_50%]",
  },
];

export function CloseToWhatMatters() {
  return (
    <section id="nearby" aria-labelledby="nearby-title" className="bg-linen px-2 py-14 sm:px-4 sm:py-[96px] lg:px-(--frame-gutter)">
      {/* The heading sits above the card since Dec 15, 2026 (owner), so the photo fills the card. */}
      <h2 id="nearby-title" className="mb-8 px-2 text-section leading-none sm:mb-10 sm:px-0">
        Close to what matters most
      </h2>
      <NearbyPhotos places={nearbyPlaces} />
      <ChapterDetails chapters={[chapterPart("a-day-in-the-life", "healthcare-close-to-home").chapter]} className="mt-8 sm:mt-10" />
      <Link href={whyChelanLink.href} className={`mx-2 mt-8 sm:mx-0 ${buttonClass("secondary", "md")}`}>
        More about Chelan
      </Link>
    </section>
  );
}
