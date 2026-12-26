import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { PartnerInquiryForm } from "@/components/partners/PartnerInquiryForm";
import { buttonClass } from "@/components/site/buttons";
import { JumpLink } from "@/components/site/JumpLink";
import { eyebrow } from "@/components/site/layout";
import { whyChelanLink } from "@/components/site/nav";
import { Unbroken } from "@/components/vision/Unbroken";
import { listAfter, phrase, visionSection } from "@/lib/developer-vision";
import { districts } from "@/lib/districts";
import hero from "@/public/images/partners/partners-hero-land.jpg";

/**
 * Partner with Us (Dec 13, 2026): a hero from Andy's Vision Book, p. 31, section 18 of his Complete
 * Developer Vision, and the inquiry form (docs/17, section 7). Cut to these on Dec 23, 2026 (owner)
 * to keep the page simple. The public reports live only on /research (owner decision, Nov 22, 2026),
 * so there is no research band here.
 */
export const metadata: Metadata = {
  title: "Partner with Us",
  description:
    "Apple Blossom Commons invites qualified developers, land purchasers, senior living operators, healthcare organizations, technology innovators and entrepreneurs to start a conversation with Chelan Village, LP.",
};

// Vision Book, p. 31 ("Help bring the vision to life", closing line).
const invitationClosing = "Bring your expertise. Share your imagination. Help create something lasting.";

// Andy's Complete Developer Vision, section 18: the same text as on Our Vision, all of it. Its
// heading here is ours, not Andy's (owner's choice, Dec 24, 2026).
const collaboration = visionSection("strategic-collaboration");
const partnerTypes = listAfter(collaboration.id, "We welcome");
// The "We welcome" sentence is shown as the list, so the paragraphs around it are the rest.
const welcomeAt = collaboration.blocks.findIndex((b) => b.text.startsWith("We welcome"));
const beforeWelcome = collaboration.blocks.slice(0, welcomeAt);
const afterWelcome = collaboration.blocks.slice(welcomeAt + 1);

const sectionPad = "px-5 py-14 sm:px-[clamp(16px,4vw,56px)] lg:px-(--frame-gutter) sm:py-[96px]";
const twoColumns = "grid items-start gap-6 min-[1000px]:grid-cols-[5fr_7fr] min-[1000px]:gap-20";
const sectionTitle = "text-4xl leading-none sm:text-section min-[1000px]:max-w-[14ch]";

export default function PartnersPage() {
  return (
    <>
      {/* Hero: Andy's land from the air, with a light wash for the dark heading (as on About Us) */}
      <section aria-labelledby="partners-title" className="px-2 sm:px-4 lg:px-(--frame-gutter)">
        <div className="relative isolate flex min-h-[600px] items-end overflow-hidden rounded-hero-sm px-5 pb-[26px] pt-40 sm:min-h-[620px] sm:rounded-hero sm:px-16 sm:pb-[60px]">
          <Image
            src={hero}
            alt="Aerial view over the open, golden land of Apple Blossom Commons in autumn, with the hospital campus and the town beyond and Lake Chelan between the mountains."
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="-z-20 object-cover object-[50%_30%]"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-white/95 via-white/75 via-50% to-transparent to-80%" />
          <div className="grid w-full items-end gap-5 text-hearth min-[900px]:grid-cols-[1.1fr_1fr] min-[900px]:gap-16">
            <div className="flex flex-col gap-4">
              <Reveal as="p" kind="fade" className={`${eyebrow} text-hearth`}>
                Partner with Us
              </Reveal>
              <Reveal as="h1" kind="head" id="partners-title" className="text-[46px] leading-[0.98] sm:text-page sm:leading-[0.96] sm:tracking-[-0.03em]">
                Help bring the vision to life
              </Reveal>
            </div>
            <div className="flex flex-col items-start gap-5 pb-2">
              <Reveal as="p" kind="fade" className="font-display text-[21px] font-semibold leading-snug sm:text-[26px]">
                {invitationClosing}
              </Reveal>
              <JumpLink href="#inquiry" className={`w-full sm:w-auto ${buttonClass("primary", "lg")}`}>
                Become a Partner
              </JumpLink>
            </div>
          </div>
        </div>
      </section>

      {/* Build a part of it with us (Complete Developer Vision, section 18). The
          list spans both rows on the right; phones and screen readers get the document's order. */}
      <section
        id="strategic-collaboration"
        aria-labelledby="collaboration-title"
        className={`grid items-start gap-x-20 gap-y-6 min-[1000px]:gap-y-4 min-[1000px]:grid-cols-2 min-[1000px]:grid-rows-[auto_1fr] ${sectionPad}`}
      >
        <div className="flex flex-col gap-6">
          <Reveal as="h2" kind="head" id="collaboration-title" className="text-4xl leading-none sm:text-section">
            Build a part of it with us
          </Reveal>
          {beforeWelcome.map((b) => (
            <Reveal key={b.text} as="p" kind="fade" className="max-w-[640px] sm:text-xl">
              <Unbroken>{b.text}</Unbroken>
            </Reveal>
          ))}
        </div>
        <Reveal
          kind="fade"
          className="-mx-2 rounded-[20px] bg-sand px-5 py-6 sm:mx-0 sm:rounded-[24px] sm:p-10 min-[1000px]:col-start-2 min-[1000px]:row-span-2 min-[1000px]:row-start-1"
        >
          <h3 id="welcome-title" className="mb-5 text-[24px] leading-none sm:text-[28px]">
            {phrase(collaboration.id, "We welcome")}
          </h3>
          <ul aria-labelledby="welcome-title" className="flex flex-col gap-3 text-lg leading-lead">
            {partnerTypes.map((type) => (
              <li key={type} className="flex gap-3">
                <span aria-hidden className="mt-[0.5em] size-2 shrink-0 rounded-full bg-sage-deep" />
                <span>
                  <Unbroken>{type}</Unbroken>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal kind="fade" className="flex flex-col gap-4 sm:text-xl min-[1000px]:col-start-1 min-[1000px]:row-start-2">
          {afterWelcome.map((b) => (
            <p key={b.text} className="max-w-[640px]">
              <Unbroken>{b.text}</Unbroken>
            </p>
          ))}
          <Link href={whyChelanLink.href} className={`mt-2 self-start ${buttonClass("secondary", "md")}`}>
            {whyChelanLink.label}
          </Link>
        </Reveal>
      </section>

      {/* Become a Partner: the inquiry form (docs/07) */}
      <section id="inquiry" aria-labelledby="inquiry-title" tabIndex={-1} className={`${twoColumns} outline-none ${sectionPad}`}>
        <div className="flex flex-col gap-4 sm:gap-6 min-[1000px]:sticky min-[1000px]:top-28">
          <Reveal as="h2" kind="head" id="inquiry-title" className={sectionTitle}>
            Become a Partner
          </Reveal>
          <Reveal as="p" kind="fade" className="max-w-[480px] sm:text-xl">
            Tell us who you are and what you have in mind. A member of Chelan Village, LP will follow up.
          </Reveal>
        </div>
        <div className="-mx-2 rounded-[20px] bg-sand px-5 py-6 sm:mx-0 sm:rounded-[24px] sm:p-10">
          <PartnerInquiryForm districtNames={districts.map((d) => d.name)} />
        </div>
      </section>
    </>
  );
}
