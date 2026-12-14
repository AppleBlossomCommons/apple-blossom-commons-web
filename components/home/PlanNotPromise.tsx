import Image from "next/image";
import Link from "next/link";
import { buttonClass } from "@/components/site/buttons";
import landToday from "@/public/images/home/vision-land-today.jpg";

/**
 * "A vision, not a finished development": Vision Book p. 3, word for word (owner decision, Dec 13,
 * 2026; docs/17-vision-book-content.md, section 3), just above the Home doorway cards.
 *
 * Beside it, a real drone photo of the land as it is today (drone flight DJI_0151, 0:18: open field,
 * autumn trees, Lake Chelan beyond), which fits the point that this is a plan, not a finished place.
 * It replaced the About Us aerial on Dec 13, 2026 (owner request): that one centered on the hospital
 * campus, which now has its own section ("Close to what matters most"). The numbered list of the book's three labels (Master
 * plan, Partners, Phased delivery) was removed the same day: the owner found it awkward. Static, no
 * scroll-in motion. Links to "Who we are" on About Us, where "How the plan comes together" is
 * planned to go (docs/17, section 4).
 */
export function PlanNotPromise() {
  return (
    <section aria-labelledby="vision-band-title" className="px-2 pt-14 sm:px-4 sm:pt-[96px] lg:px-(--frame-gutter)">
      <div className="grid overflow-hidden rounded-card bg-sand lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[480px]">
          <Image
            src={landToday}
            alt="Aerial view over an open golden field edged with autumn trees on the edge of Chelan, looking toward Lake Chelan and the hills beyond."
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[18%_50%]"
          />
        </div>
        <div className="flex flex-col justify-center gap-5 px-[22px] py-12 sm:px-14 sm:py-16">
          <h2 id="vision-band-title" className="max-w-[16ch] text-section leading-none">
            A vision, not a finished development
          </h2>
          <p className="max-w-[560px] text-xl leading-lead">
            Apple Blossom Commons is an independent master-planning and land stewardship initiative. Its purpose is to establish a coherent
            framework for complementary projects, not to promise that every proposed building or service will be delivered.
          </p>
          <p className="max-w-[560px] text-xl leading-lead">
            Our role is to nurture the vision, coordinate opportunities and invite others to help create something lasting.
          </p>
          <Link href="/about#who-we-are" className={`mt-2 self-start ${buttonClass("secondary", "md")}`}>
            Who we are
          </Link>
        </div>
      </div>
    </section>
  );
}
