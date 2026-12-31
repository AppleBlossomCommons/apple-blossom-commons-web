import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { DoorwayCards } from "@/components/site/DoorwayCards";
import { eyebrow } from "@/components/site/layout";
import { whyChelanLink } from "@/components/site/nav";
import andyPortrait from "@/public/images/about/andy-yeung-portrait.webp";
import erikPortrait from "@/public/images/about/erik-hunter-portrait.webp";
import huyPortrait from "@/public/images/about/huy-phung-portrait.webp";
import aboutHero from "@/public/images/research/library-hero-lake.jpg";
import ourStoryAerial from "@/public/images/about/our-story-aerial.jpg";
import landToday from "@/public/images/home/vision-land-today.jpg";
import porch from "@/public/images/home/porch-every-chapter.jpg";
import hospitalCampus from "@/public/images/home/nearby-hospital.jpg";
import lakeView from "@/public/images/home/lake-chelan-view.jpg";
import neighborhoodShops from "@/public/images/plan/village-neighborhood-shops.webp";

// Copy from docs/12-about-us-content.md. Everything about Andy still needs his sign-off (section 9),
// as do Huy's and Erik's sections from each of them (sections 4b and 4c),
// and the optional pull quote and photo caption are left out until he approves them.
export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the people behind Apple Blossom Commons, a community being planned slowly and carefully near Lake Chelan.",
};

// Photos already used elsewhere on the site, one per value (owner request, Dec 24, 2026).
const values: { title: string; text: string; photo: StaticImageData; alt: string; focus?: string }[] = [
  {
    title: "Taking our time.",
    text: "Good places aren't built in a rush. Each neighborhood comes when there's real need for it.",
    photo: landToday,
    alt: "Aerial view of open, golden land on the edge of Chelan today, with trees and dry hills beyond.",
  },
  {
    title: "A home for every chapter.",
    text: "Families, active adults and people who need more care, all in one community, so a move doesn't mean leaving your neighbors.",
    photo: porch,
    alt: "Illustrative concept of a cottage porch, where an older woman and a young girl sit reading together beside a blossoming tree.",
    focus: "object-[50%_65%]",
  },
  {
    title: "Medical care, close by.",
    text: "Senior homes are planned within a short walk of the hospital campus.",
    photo: hospitalCampus,
    alt: "Aerial view of the hospital campus, a low building with lawns, with Lake Chelan and the mountains beyond.",
  },
  {
    title: "Protecting what makes Chelan special.",
    text: "The views, the open hillsides and a small-town pace. A large share of the land is planned to stay open, with trails and a scenic overlook.",
    photo: lakeView,
    alt: "View over green hillsides to Lake Chelan and the mountains under a clear blue sky.",
  },
  {
    title: "Adding to downtown, not competing with it.",
    text: "The village is sized for the people who live nearby, so it adds to what downtown Chelan already offers.",
    photo: neighborhoodShops,
    alt: "Illustrative concept of a small timber and stone corner shop with a fruit stand and a bench on its porch.",
  },
];

const sectionPad = "px-5 py-14 sm:px-[clamp(16px,4vw,56px)] lg:px-(--frame-gutter) sm:py-[96px]";
const sectionTitle = "text-4xl leading-none sm:text-section";
const inlineLink = "font-bold text-hearth underline decoration-sage-deep decoration-2 underline-offset-4 hover:text-hearth";

export default function AboutPage() {
  return (
    <>
      {/* Intro: photo header with white text (owner request, Dec 24, 2026) */}
      <section aria-labelledby="about-title" className="px-2 sm:px-4 lg:px-(--frame-gutter)">
        <div className="relative isolate flex h-[540px] items-end overflow-hidden rounded-hero-sm px-5 pb-[26px] sm:h-[580px] sm:rounded-hero sm:px-16 sm:pb-[60px]">
          <Image
            src={aboutHero}
            alt="Lake Chelan on a clear summer day, seen over green hillsides and vineyards, with mountains beyond."
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="-z-20 object-cover object-[50%_85%]"
          />
          {/* Soft dark-brown fade, as on the doorway cards, so the white text keeps 4.5:1 contrast. Taller on phones, where the text stacks higher. */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(59_47_42/0.82)_0%,rgb(59_47_42/0.69)_50%,rgb(59_47_42/0.67)_73%,rgb(59_47_42/0)_100%)] max-[359px]:bg-[linear-gradient(to_top,rgb(59_47_42/0.82)_0%,rgb(59_47_42/0.69)_50%,rgb(59_47_42/0.67)_92%,rgb(59_47_42/0.4)_100%)] min-[900px]:bg-[linear-gradient(to_top,rgb(59_47_42/0.82)_0%,rgb(59_47_42/0.68)_40%,rgb(59_47_42/0.58)_56%,rgb(59_47_42/0)_88%)]" />
          <div className="grid w-full items-end gap-3.5 text-white min-[900px]:grid-cols-[1.3fr_1fr] min-[900px]:gap-16">
            <div className="flex flex-col gap-4">
              <Reveal as="p" kind="fade" className={`${eyebrow} text-white!`}>
                About us
              </Reveal>
              <Reveal
                as="h1"
                kind="head"
                id="about-title"
                className="text-[46px] leading-[0.98] sm:text-page sm:leading-[0.96] sm:tracking-[-0.03em]"
              >
                A place to call home, planned with patience
              </Reveal>
            </div>
            <Reveal as="p" kind="fade" className="pb-2 sm:text-[21px] sm:leading-lead">
              Apple Blossom Commons is a community being planned near Lake Chelan for people at every stage of life. Behind it are people who
              care about this place and want to get it right, even if that takes time.
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our story */}
      <section
        id="our-story"
        aria-labelledby="our-story-title"
        className={`grid items-center gap-10 min-[1000px]:grid-cols-2 min-[1000px]:gap-20 ${sectionPad}`}
      >
        <div className="flex flex-col gap-5 sm:gap-6">
          <Reveal as="h2" kind="head" id="our-story-title" className={sectionTitle}>
            It started with a view
          </Reveal>
          <Reveal kind="fade" className="flex max-w-[600px] flex-col gap-4 sm:text-xl">
            <p>
              The land where Apple Blossom Commons will grow sits on open hillsides at the edge of town, looking out over the lake and the valley.
              Our{" "}
              <Link href={whyChelanLink.href} className={inlineLink}>
                {whyChelanLink.label}
              </Link>{" "}
              page has more about the town and what is nearby.
            </p>
            <p>
              When Andy Yeung looked at it, he saw the start of a village. A place where retirees and young families could live side by side.
              Where a cup of coffee, a visit to the doctor and a walk among the trees could all be close to home. Where people could stay in the
              community they love as their needs change.
            </p>
            <p>
              That idea became Apple Blossom Commons. It is still taking shape, and it will grow slowly, one neighborhood at a time, over many
              years.
            </p>
            {/* From the former "Who we are" section, merged here Dec 24, 2026 (owner request). */}
            <p>
              At Chelan Village, LP, we think of ourselves as caretakers. We aren&apos;t planning to build every home ourselves. Our job is to
              shape the plan, take care of the land, and welcome builders, care providers and local businesses who share our long view.
            </p>
            <p>
              Like any proposal, each neighborhood goes through Chelan&apos;s public review process before it is built. You can read what
              we&apos;ve learned so far in our{" "}
              <Link href="/research" className={inlineLink}>
                Research Library
              </Link>
              .
            </p>
          </Reveal>
        </div>
        <Reveal kind="card" className="relative aspect-[4/3] overflow-hidden rounded-card">
          <Image
            src={ourStoryAerial}
            alt="Aerial view over open golden hillside on the edge of Chelan, looking toward Lake Chelan and the mountains beyond."
            fill
            sizes="(min-width: 1000px) 50vw, 100vw"
            className="object-cover"
          />
        </Reveal>
      </section>

      {/* Meet Andy: photo beside the text on desktop, stacked on phones */}
      <section
        id="andy"
        aria-labelledby="andy-title"
        className={`grid items-center gap-8 min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[900px]:gap-20 ${sectionPad} pt-0 sm:pt-0`}
      >
        <Reveal kind="card" className="w-full max-w-[520px]">
          <Image
            src={andyPortrait}
            alt="Portrait of Andy Yeung, founder of Apple Blossom Commons, in glasses and a black jacket against a warm red and orange background."
            sizes="(min-width: 900px) 40vw, (min-width: 560px) 520px, 100vw"
            className="aspect-[4/5] h-auto w-full rounded-card object-cover"
          />
        </Reveal>
        <div className="flex flex-col gap-5 sm:gap-6">
          <div className="flex flex-col gap-2">
            <Reveal as="h2" kind="head" id="andy-title" className={sectionTitle}>
              Andy Yeung
            </Reveal>
            <Reveal as="p" kind="fade" className="text-lg font-bold sm:text-xl">
              Founder &amp; Visionary
            </Reveal>
          </div>
          <Reveal kind="fade" className="flex max-w-[600px] flex-col gap-4 sm:text-xl">
            <p>
              Apple Blossom Commons began with Andy Yeung&apos;s vision of a community with a true village feel, a place that welcomes seniors and
              families alike.
            </p>
            <p>
              Andy leads Chelan Village, LP, which looks after the land and the long-term plan. He has guided Apple Blossom Commons from the
              beginning, and his idea is still at its heart: a place where people feel at home, with neighbors close by and medical care within reach.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Meet Huy: same layout as Andy's section */}
      <section
        id="huy"
        aria-labelledby="huy-title"
        className={`grid items-center gap-8 min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[900px]:gap-20 ${sectionPad} pt-0 sm:pt-0`}
      >
        <Reveal kind="card" className="w-full max-w-[520px]">
          <Image
            src={huyPortrait}
            alt="Portrait of Huy Phung, co-founder of Apple Blossom Commons, smiling in a checked shirt against a pale blue background."
            sizes="(min-width: 900px) 40vw, (min-width: 560px) 520px, 100vw"
            className="aspect-[4/5] h-auto w-full rounded-card object-cover"
          />
        </Reveal>
        <div className="flex flex-col gap-5 sm:gap-6">
          <div className="flex flex-col gap-2">
            <Reveal as="h2" kind="head" id="huy-title" className={sectionTitle}>
              Huy Phung
            </Reveal>
            <Reveal as="p" kind="fade" className="text-lg font-bold sm:text-xl">
              Co-founder
            </Reveal>
          </div>
          <Reveal kind="fade" className="flex max-w-[600px] flex-col gap-4 sm:text-xl">
            <p>
              Huy Phung co-manages Apple Blossom Center Holdings and helps lead the vision behind Apple Blossom Commons. He has 30 years of
              technology leadership and more than 25 years of real estate investing. He applies both to one goal: building Chelan into a place
              where people want to live, work and gather year-round.
            </p>
            <p>
              In 2021 Huy helped lead the purchase of Apple Blossom Center. Since then he has guided the property through entitlements, lot
              sales and infrastructure planning. Looking ahead, he is focused on senior housing and development that serves Chelan residents
              all year.
            </p>
            <p>
              His technology career began at Accenture and includes nearly two decades at Microsoft, where he led global programs in
              e-commerce, security and Microsoft 365. That background shapes how he runs Apple Blossom Commons, with clear plans, measurable
              milestones and open communication.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Meet Erik: same layout as Andy's and Huy's sections. Text drafted from Erik's LinkedIn profile (docs/12, section 4c). */}
      <section
        id="erik"
        aria-labelledby="erik-title"
        className={`grid items-center gap-8 min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[900px]:gap-20 ${sectionPad} pt-0 sm:pt-0`}
      >
        <Reveal kind="card" className="w-full max-w-[520px]">
          <Image
            src={erikPortrait}
            alt="Portrait of Erik Hunter, co-founder of Apple Blossom Commons, smiling in glasses, a navy jacket and a white shirt against a pale blue background."
            sizes="(min-width: 900px) 40vw, (min-width: 560px) 520px, 100vw"
            className="aspect-[4/5] h-auto w-full rounded-card object-cover"
          />
        </Reveal>
        <div className="flex flex-col gap-5 sm:gap-6">
          <div className="flex flex-col gap-2">
            <Reveal as="h2" kind="head" id="erik-title" className={sectionTitle}>
              Erik Hunter
            </Reveal>
            <Reveal as="p" kind="fade" className="text-lg font-bold sm:text-xl">
              Co-founder
            </Reveal>
          </div>
          <Reveal kind="fade" className="flex max-w-[600px] flex-col gap-4 sm:text-xl">
            <p>
              Erik Hunter is a co-founder of Apple Blossom Commons, with 25 years of experience in business leadership and real
              estate. That experience covers both sides of a long-term project: developing land and buildings, and leading the
              teams that keep things running well.
            </p>
            <p>
              In 2019 Erik founded Urban Property Investments, a real estate company working across the Pacific Northwest. Over
              six years Erik led projects from purchase through development and renovation, including single-family homes,
              apartment buildings and raw land, before selling the portfolio in 2025.
            </p>
            <p>
              Erik&apos;s earlier career was in technology and travel, with six years at Microsoft in Redmond and London and more
              than 13 years at Expedia Group, rising to vice president. Erik describes a love of building as the thread through
              all of it, along with a belief in the right strategy and the right team.
            </p>
          </Reveal>
        </div>
      </section>

      {/* What we care about */}
      <section id="values" aria-labelledby="values-title" className={`bg-sand ${sectionPad}`}>
        <Reveal as="h2" kind="head" id="values-title" className={`mb-10 sm:mb-14 ${sectionTitle}`}>
          What we care about
        </Reveal>
        {/* Desktop: three across, then two wider ones, so both rows are full. Tablets: the fifth takes the full row. */}
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
          {values.map((item, i) => (
            <Reveal
              key={item.title}
              as="li"
              kind="card"
              index={i}
              className={`flex flex-col gap-3 sm:max-lg:last:col-span-2 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
            >
              <div
                className={`relative mb-3 aspect-[3/2] overflow-hidden rounded-card ${i === 4 ? "sm:aspect-[2/1]" : ""} ${i < 3 ? "" : "lg:aspect-[2/1]"}`}
              >
                <Image
                  src={item.photo}
                  alt={item.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className={`object-cover ${item.focus ?? "object-center"}`}
                />
              </div>
              <h3 className="text-[26px] leading-[1.1] tracking-[-0.015em] sm:text-[28px]">{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal as="p" kind="fade" className="mt-12 max-w-[640px] text-lg sm:mt-16 sm:text-xl">
          And we listen. Supportive, critical or undecided,{" "}
          <Link href="/contact" className={inlineLink}>
            every view helps make a better plan
          </Link>
          .
        </Reveal>
      </section>

      {/* Say hello: Home's three audience cards, under this page's own heading */}
      <DoorwayCards
        id="say-hello"
        heading={{
          id: "say-hello-title",
          title: "Come say hello",
          text: "Whether you live in Chelan, are thinking about living here or want to build something with us, we'd love to hear from you.",
        }}
      />
    </>
  );
}
