import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { PartnerInquiryForm } from "@/components/partners/PartnerInquiryForm";
import { buttonClass } from "@/components/site/buttons";
import { JumpLink } from "@/components/site/JumpLink";
import { eyebrow } from "@/components/site/layout";
import { whyChelanLink } from "@/components/site/nav";
import { districts } from "@/lib/districts";
import hero from "@/public/images/partners/partners-hero-land.jpg";

/**
 * Partner with Us (Dec 13, 2026), from Andy's Vision Book, pp. 31–33, word for word (docs/17,
 * section 7). p. 33 ("The future we imagine together") sits between pp. 31 and 32 (owner, Dec 15, 2026). p. 30 is left out because its list of partners names "public agencies" (CLAUDE.md),
 * and his sentences aren't shortened. The public reports live only on /research (owner decision,
 * Nov 22, 2026), so there is no research band here.
 */
export const metadata: Metadata = {
  title: "Partner with Us",
  description:
    "Apple Blossom Commons invites qualified developers, land purchasers, senior living operators, healthcare organizations, technology innovators and entrepreneurs to start a conversation with Chelan Village, LP.",
};

// Vision Book, p. 33 ("The future we imagine together", the book's closing page).
const future = [
  "We believe growing older should be celebrated, independence and dignity are worth preserving, and beautiful living should take many forms. We believe thoughtful technology can help people remain connected to life and to one another.",
  "Apple Blossom Commons is a vision in the making. Its proposed homes, amenities, technologies and services remain subject to feasibility, approvals, financing and qualified development partners. We invite residents, institutions and prospective partners to help shape the journey.",
];
const futureClosing = "Inspired by the beauty of Chelan. Designed around people. Envisioned for generations.";

// Vision Book, p. 31 ("Help bring the vision to life").
const invitation =
  "Apple Blossom Commons invites qualified residential developers, land purchasers, senior living operators, healthcare organizations, technology innovators and entrepreneurs to explore complementary opportunities. We seek partners who bring both execution capability and respect for the broader vision.";
const structures =
  "Potential structures may include land transactions, joint development arrangements, operating partnerships and other separately negotiated collaborations. Each opportunity must be evaluated for market demand, financing, infrastructure, design compatibility and long-term operational responsibilities.";
const invitationClosing = "Bring your expertise. Share your imagination. Help create something lasting.";

// Vision Book, p. 32 ("A disciplined path to investment").
const investment = [
  "The master plan provides a common vision, but individual projects must stand on their own merits. Prospective partners should undertake due diligence on land rights, approvals, infrastructure, costs, demand and operating assumptions before making commitments.",
  "A phased approach may allow lessons from early projects to inform later development. Partner selection should consider experience, financial capacity, design quality and alignment with the guiding principles. This vision book is an invitation to discussion, not an offer of securities, a financial projection or a representation of committed funding.",
];
const investmentClosing = "Commercial viability and community purpose should reinforce each other.";

const sectionPad = "px-5 py-14 sm:px-[clamp(16px,4vw,56px)] lg:px-(--frame-gutter) sm:py-[96px]";
const twoColumns = "grid items-start gap-6 min-[1000px]:grid-cols-[5fr_7fr] min-[1000px]:gap-20";
const sectionTitle = "text-4xl leading-none sm:text-section min-[1000px]:max-w-[14ch]";
const lead = "max-w-[640px] text-xl leading-lead sm:text-[23px]";
const closingLine = "max-w-[640px] border-l-[3px] border-sage-deep pl-4 font-display text-[19px] font-semibold leading-snug sm:text-[21px]";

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

      {/* Who we're looking for (p. 31) */}
      <section id="who" aria-labelledby="who-title" className={`${twoColumns} ${sectionPad}`}>
        <Reveal as="h2" kind="head" id="who-title" className={sectionTitle}>
          Who we&apos;re looking for
        </Reveal>
        <Reveal kind="fade" className="flex flex-col gap-[0.75em]">
          <p className={lead}>{invitation}</p>
          <p className="mt-1 max-w-[640px] sm:text-xl">{structures}</p>
          <Link href={whyChelanLink.href} className={`mt-4 self-start ${buttonClass("secondary", "md")}`}>
            {whyChelanLink.label}
          </Link>
        </Reveal>
      </section>

      {/* The future we imagine together (p. 33) */}
      <section id="future" aria-labelledby="future-title" className={`bg-sand ${twoColumns} ${sectionPad}`}>
        <Reveal as="h2" kind="head" id="future-title" className={sectionTitle}>
          The future we imagine together
        </Reveal>
        <Reveal kind="fade" className="flex flex-col gap-[0.75em]">
          <p className={lead}>{future[0]}</p>
          <p className="mt-1 max-w-[640px] sm:text-xl">{future[1]}</p>
          <p className={`mt-4 sm:mt-5 ${closingLine}`}>{futureClosing}</p>
        </Reveal>
      </section>

      {/* A disciplined path to investment (p. 32), including "not an offer of securities" */}
      <section id="investment" aria-labelledby="investment-title" className={`${twoColumns} ${sectionPad}`}>
        <Reveal as="h2" kind="head" id="investment-title" className={sectionTitle}>
          A disciplined path to investment
        </Reveal>
        <Reveal kind="fade" className="flex flex-col gap-[0.75em] sm:text-xl">
          {investment.map((p) => (
            <p key={p.slice(0, 24)} className="max-w-[640px]">
              {p}
            </p>
          ))}
          <p className={`mt-4 sm:mt-5 ${closingLine}`}>{investmentClosing}</p>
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
