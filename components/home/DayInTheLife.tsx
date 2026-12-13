import { Reveal } from "@/components/motion/Reveal";

// Vision Book p. 11 ("A day in the life"), word for word (owner decision, Dec 13, 2026). The time
// labels replace the book's "At 8 a.m.," openings. The two sentences about the neighborhood cart are
// left out: it's a phase 3 idea (p. 17) and would read as a promise on Home.
const moments = [
  { time: "8 a.m.", text: "Your cottage opens the blinds and reminds you of a routine appointment." },
  { time: "9 a.m.", text: "You speak with your clinician by video." },
  { time: "10 a.m.", text: "You ask your assistant to arrange a ride to the café and confirm your usual coffee order." },
  {
    time: "Later",
    text: "You shop for groceries, meet friends, attend a painting class or visit the garden. You decide when to return home.",
  },
];

/**
 * "A day in the life": a quiet text-only timeline, heading, subhead and closing line from p. 11.
 * No photo, because the Vision Book's café image shows a crowd (public copy rules in CLAUDE.md).
 * Four columns on wide screens, a vertical list with a hairline on phones.
 */
export function DayInTheLife() {
  return (
    <section
      aria-labelledby="day-title"
      className="bg-linen px-[clamp(16px,4vw,56px)] pb-[clamp(64px,7vw,96px)] pt-[clamp(56px,7vw,96px)] lg:px-(--frame-gutter)"
    >
      <div className="mb-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-end gap-x-16 gap-y-4 sm:mb-14">
        <Reveal as="h2" kind="head" id="day-title" className="text-section leading-none">
          A day in the life
        </Reveal>
        <Reveal as="p" kind="fade" className="max-w-[520px] text-xl text-muted">
          From morning coffee to sunset.
        </Reveal>
      </div>

      <ol className="grid gap-0 border-l border-line pl-6 lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:pl-0">
        {moments.map((m) => (
          <li key={m.time} className="relative flex flex-col gap-2 pb-7 last:pb-0 lg:border-t lg:border-hearth lg:pb-0 lg:pt-4">
            {/* The dot on the phone hairline. */}
            <span aria-hidden="true" className="absolute -left-[29px] top-[9px] size-[9px] rounded-full bg-sage-deep lg:hidden" />
            <p className="text-[0.9375rem] font-bold text-muted">{m.time}</p>
            <p className="text-xl leading-snug">{m.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 font-display text-[clamp(24px,2.2vw,30px)] font-semibold leading-snug sm:mt-14">Your day belongs to you.</p>
    </section>
  );
}
