import Image from "next/image";
import { ChapterDetails } from "@/components/home/ChapterDetails";
import { chapterPart } from "@/lib/home-chapters";
import nearbyHospital from "@/public/images/home/nearby-hospital.jpg";

/**
 * "Close to what matters most": Vision Book p. 22, word for word (docs/17-vision-book-content.md,
 * section 3). Its own section since Dec 13, 2026 (owner request; it used to be a few lines under the
 * map). The three sentences are listed one per row, unchanged. Each place is named as a nearby
 * resource, never a partner (CLAUDE.md, public copy rules).
 *
 * Photo: a frame from Andy's drone flight DJI_0150 (0:24), cropped close on the Lake Chelan Health
 * Hospital campus with the lake behind. It replaced the wider aerial that sat beside "A vision, not a
 * finished development", where the hospital was the main subject by accident.
 *
 * Since Dec 14, 2026 it closes Home's chapter 5, "A day in the life", with the Vision Narrative's
 * "Healthcare close to home" behind "Read the full chapter" under the card. That chapter says the
 * same thing at length, including "Their presence does not establish a formal partnership".
 */
const nearby = [
  "Lake Chelan Health Hospital offers the reassurance of nearby hospital and emergency medical services.",
  "Columbia Valley Community Health (CVCH) provides community-based healthcare.",
  "Walmart Supercenter offers everyday shopping and household essentials.",
];

export function CloseToWhatMatters() {
  return (
    <section id="nearby" aria-labelledby="nearby-title" className="bg-linen px-2 py-14 sm:px-4 sm:py-[96px] lg:px-(--frame-gutter)">
      <div className="grid overflow-hidden rounded-card bg-sand lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:order-last lg:aspect-auto lg:min-h-[480px]">
          <Image
            src={nearbyHospital}
            alt="Aerial view of the Lake Chelan Health Hospital campus, a low building with landscaped lawns, with the town of Chelan, Lake Chelan and the mountains beyond."
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
        <div className="flex flex-col justify-center gap-6 px-[22px] py-12 sm:px-14 sm:py-16">
          <h2 id="nearby-title" className="max-w-[14ch] text-section leading-none">
            Close to what matters most
          </h2>
          <ul className="flex max-w-[560px] flex-col">
            {nearby.map((line) => (
              <li key={line} className="border-t border-line py-4 text-xl leading-lead last:pb-0">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ChapterDetails chapters={[chapterPart("a-day-in-the-life", "healthcare-close-to-home").chapter]} className="mt-8 sm:mt-10" />
    </section>
  );
}
