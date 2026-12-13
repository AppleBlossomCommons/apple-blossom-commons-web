import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/site/buttons";

// Vision Book p. 3, word for word (owner decision, Dec 13, 2026; docs/17-vision-book-content.md, section 3).
const parts = ["Master plan", "Partners", "Phased delivery"];

/**
 * "A vision, not a finished development": who does what and how the community grows, just above
 * the Home doorway cards. Links to "Who we are" on About Us, where "How the plan comes together"
 * is planned to go (docs/17, section 4).
 */
export function PlanNotPromise() {
  return (
    <section aria-labelledby="vision-band-title" className="px-2 pt-14 sm:px-4 sm:pt-[96px] lg:px-(--frame-gutter)">
      <div className="grid gap-10 rounded-card bg-sand px-[22px] py-12 sm:px-14 sm:py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
        <div className="flex flex-col gap-5">
          <Reveal as="h2" kind="head" id="vision-band-title" className="text-section leading-none">
            A vision, not a finished development
          </Reveal>
          <p className="max-w-[640px] text-xl leading-normal">
            Apple Blossom Commons is an independent master-planning and land stewardship initiative. Its purpose is to establish a coherent
            framework for complementary projects, not to promise that every proposed building or service will be delivered.
          </p>
          <p className="max-w-[640px] text-xl leading-normal">
            Our role is to nurture the vision, coordinate opportunities and invite others to help create something lasting.
          </p>
          <Link href="/about#who-we-are" className={`mt-2 self-start ${buttonClass("secondary", "md")}`}>
            Who we are
          </Link>
        </div>
        <ol className="flex flex-col">
          {parts.map((p, i) => (
            <li key={p} className="flex items-baseline gap-4 border-t border-hearth py-3.5 text-xl last:border-b">
              <span aria-hidden="true" className="w-7 text-[0.9375rem] font-bold text-muted tabular">
                {String(i + 1).padStart(2, "0")}
              </span>
              {p}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
