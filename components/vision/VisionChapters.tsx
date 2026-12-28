import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonClass } from "@/components/site/buttons";
import { ArrowRight } from "@/components/site/icons";
import { whyChelanLink } from "@/components/site/nav";
import { DistrictLink } from "@/components/transitions/TransitionLinks";
import { DayCards } from "@/components/vision/DayCards";
import { HomesAndCare } from "@/components/vision/HomesAndCare";
import { Unbroken } from "@/components/vision/Unbroken";
import { VisionDistrictMap } from "@/components/vision/VisionDistrictMap";
import { VisionText } from "@/components/vision/VisionText";
import { listAfter, phrase, placeOf, say, sentencesOf, sentenceWith, visionSection } from "@/lib/developer-vision";
import { PLAN_ANDY_BOUNDS } from "@/lib/district-image";
import { getDistrictByKey, PLAN_DISCLAIMER } from "@/lib/districts";
import { planDistricts } from "@/lib/plan-props";
import andyMap from "@/public/plan/districts-sheet-andy.webp";
import landWide from "@/public/images/home/hero-still.jpg";
import coupleBiking from "@/public/images/home/couple-biking-orchard.jpg";
import coupleWalking from "@/public/images/home/couple-walking-path.jpg";
import cottageDoor from "@/public/images/home/cottage-door-wreath.jpg";
import dayMorning from "@/public/images/home/day-0800-morning-blinds.jpg";
import dayVideo from "@/public/images/home/day-0900-video-visit.jpg";
import heritageGarden from "@/public/images/home/heritage-garden-raised-beds.jpg";
import lakeView from "@/public/images/home/lake-chelan-view.jpg";
import neighborsFence from "@/public/images/home/neighbors-garden-fence.jpg";
import porch from "@/public/images/home/porch-every-chapter.jpg";
import healthcareHome from "@/public/images/home/step-healthcare.jpg";
import mobility from "@/public/images/home/step-mobility.jpg";
import savored from "@/public/images/home/step-savored.jpg";
import landToday from "@/public/images/home/vision-land-today.jpg";
import harvestTownhomes from "@/public/images/plan/harvest-townhomes.webp";
import assisted from "@/public/images/plan/heritage-assisted.webp";
import fitness from "@/public/images/plan/heritage-fitness.webp";
import independent from "@/public/images/plan/heritage-independent.webp";
import memoryCare from "@/public/images/plan/heritage-memory-care.webp";
import nursing from "@/public/images/plan/heritage-nursing.webp";
import recreation from "@/public/images/plan/orchard-recreation-center.webp";
import detachedHomes from "@/public/images/plan/residence-detached-homes.webp";
import technology from "@/public/images/plan/technology-human-touch.jpg";
import barrelHouse from "@/public/images/plan/village-barrel-house.webp";
import harvestSquare from "@/public/images/plan/village-harvest-square.webp";
import marketHall from "@/public/images/plan/village-market-hall.webp";
import tastingCourtyard from "@/public/images/plan/village-tasting-courtyard.webp";
import vintnersWalk from "@/public/images/plan/village-vintners-walk.webp";
import visionHome from "@/public/images/plan/vision-home.webp";
import helperRobot from "@/public/images/plan/vision-technology.webp";
import shuttle from "@/public/images/plan/wellness-electric-shuttle.webp";
import homeCare from "@/public/images/plan/wellness-medical-assisted-living.webp";

/**
 * Chapters 2 to 8 of Our Vision, in the order and exact words of Andy's Complete Developer Vision (owner,
 * Dec 22, 2026: only the document's text, never paraphrased or summarized). Nothing is typed here
 * that the build doesn't check: say() takes whole sentences only, phrase() and listAfter() take
 * words from a list or label, and all of them stop the build if the document doesn't have them.
 *
 * Sections follow the document's order, and so do the lines shown from each (Lines sorts them).
 *
 * Opening a section swaps its preview (`data-preview`) for the full text (app/globals.css), so no
 * sentence shows twice. Anything marked `data-preview` must therefore be in the full text.
 *
 * Each section shows its heading, a line or two from it and a picture, then its whole text behind
 * "Read the full section" (VisionText). Where a section describes care, prices, technology or
 * approvals, the sentence that sets its limits (`limits`) is part of the preview, so it shows either way. Two sections show whole:
 * the imagined day (DayCards) and From vision to reality.
 *
 * Static, like the rest of the page: no scroll-in motion except the day's stacking cards.
 */

const pad = "px-[clamp(16px,4vw,56px)] lg:px-(--frame-gutter)";
const room = "py-[clamp(56px,7vw,96px)]";
const round = "rounded-[clamp(16px,1.6vw,24px)]";
const leadClass = "text-[21px] leading-lead sm:text-[23px]";
const partHeading = "text-[28px] leading-[1.08] sm:text-[clamp(30px,2.6vw,38px)]";

type Photo = { src: StaticImageData; alt: string; focus?: string };

/** A chapter: the target of the chapter list. Its sections follow one another inside. */
function Chapter({ id, children }: { id: string; children: ReactNode }) {
  return (
    // The chapter list glides here and moves focus here. A container: no focus ring.
    <div id={id} tabIndex={-1} className="outline-none">
      {children}
    </div>
  );
}

function Picture({ photo, className, sizes }: { photo: Photo; className: string; sizes: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill placeholder="blur" sizes={sizes} className={`object-cover ${photo.focus ?? "object-center"}`} />
    </div>
  );
}

type WordsProps = {
  id: string;
  /** Whole sentences that open the section, one paragraph each. */
  lead: string[];
  /** The sentence that sets the section's limits: in view with the preview, and in the full text. */
  limits?: string;
  headingClass?: string;
  children?: ReactNode;
  /** Shown last, under "Read the full section". */
  after?: ReactNode;
};

/** Lines from a section in the document's order, whatever order they're given in. Only the limits get a sage rule at their side, so it always means a caution (owner, Dec 22, 2026). */
function Lines({ id, lead, limits }: Pick<WordsProps, "id" | "lead" | "limits">) {
  const lines = [...lead, ...(limits ? [limits] : [])].sort((a, b) => placeOf(id, a) - placeOf(id, b));
  return (
    <div data-preview className={`flex max-w-[680px] flex-col gap-5 ${leadClass}`}>
      {lines.map((l) => (
        <p key={l} className={l === limits ? "border-l-[3px] border-sage-deep pl-4 text-lg sm:text-lg" : undefined}>
          <Unbroken>{l}</Unbroken>
        </p>
      ))}
    </div>
  );
}

/** A bulleted list of phrases from a section. */
function Bullets({ labelledBy, items, className }: { labelledBy: string; items: string[]; className: string }) {
  return (
    <ul aria-labelledby={labelledBy} className={`gap-y-3 text-lg leading-lead ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.5em] size-2 shrink-0 rounded-full bg-sage-deep" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function SectionHeading({ id, className = "text-section leading-[1.03]" }: { id: string; className?: string }) {
  return (
    <h2 id={`${id}-title`} className={className}>
      <Unbroken>{visionSection(id).title}</Unbroken>
    </h2>
  );
}

/** Every paragraph of a section, behind its button. Captions show with their photos instead. */
function FullText({ id }: { id: string }) {
  const s = visionSection(id);
  return <VisionText title={s.title} blocks={s.blocks.filter((b) => b.kind !== "caption")} />;
}

/** A section's heading, opening lines, limits and full text. */
function Words({ id, lead, limits, headingClass, children, after }: WordsProps) {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeading id={id} className={headingClass} />
      <Lines id={id} lead={lead} limits={limits} />
      {children}
      <FullText id={id} />
      {after}
    </div>
  );
}

/** A section's heading on the left and its words on the right, so a section with no photo beside it still fills the row. */
function Wide({ id, lead, limits, children }: WordsProps) {
  return (
    <div className="grid items-start gap-x-16 gap-y-6 lg:grid-cols-2">
      <SectionHeading id={id} />
      <div className="flex flex-col gap-6">
        <Lines id={id} lead={lead} limits={limits} />
        {children}
        <FullText id={id} />
      </div>
    </div>
  );
}

/** A section with a photo beside its words. The photo stays in view while the full text is open. */
function Split({ photo, flip = false, ground, ...words }: WordsProps & { photo: Photo; flip?: boolean; ground: string }) {
  return (
    <section id={words.id} aria-labelledby={`${words.id}-title`} className={`${ground} ${room} ${pad}`}>
      <div className="grid items-start gap-x-16 gap-y-8 lg:grid-cols-2">
        <div className={`lg:sticky lg:top-[calc(96px+var(--page-sticky))] ${flip ? "lg:order-last" : ""}`}>
          <Picture photo={photo} sizes="(min-width: 1024px) 45vw, 100vw" className={`aspect-[3/2] ${round} lg:aspect-[5/4]`} />
        </div>
        <Words {...words} />
      </div>
    </section>
  );
}

/**
 * A section whose preview runs on across the full width under its photo (`wide`). Opening it moves
 * the full text up beside the photo, right under the heading, so the heading never floats alone
 * above a gap (owner, Dec 22, 2026). The photo then stays in view, as in Split.
 */
function Beside({ id, photo, aspect, lead, children, wide }: { id: string; photo: Photo; aspect: string; lead: string[]; children?: ReactNode; wide: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`bg-linen ${room} ${pad}`}>
      <div className="group/beside grid gap-x-16 lg:grid-cols-2 lg:has-open:grid-rows-[auto_1fr]">
        <div className="flex flex-col gap-6 self-center group-has-open/beside:self-start">
          <SectionHeading id={id} />
          <Lines id={id} lead={lead} />
          {children}
        </div>
        <div className="mt-8 self-center lg:mt-0 lg:group-has-open/beside:sticky lg:group-has-open/beside:top-[calc(96px+var(--page-sticky))] lg:group-has-open/beside:row-span-2 lg:group-has-open/beside:self-start">
          <Picture photo={photo} sizes="(min-width: 1024px) 45vw, 100vw" className={`aspect-[3/2] ${round} ${aspect}`} />
        </div>
        <div data-preview className="lg:col-span-2">
          {wide}
        </div>
        <div className="mt-7 lg:col-start-1 lg:group-has-open/beside:mt-6">
          <FullText id={id} />
        </div>
      </div>
    </section>
  );
}

/** Two sections side by side, each under its own photo. */
function Pair({ ground, items }: { ground: string; items: (WordsProps & { photo: Photo })[] }) {
  return (
    <div className={`${ground} ${room} ${pad} grid items-start gap-x-12 gap-y-16 lg:grid-cols-2`}>
      {items.map(({ photo, ...words }) => (
        <section key={words.id} id={words.id} aria-labelledby={`${words.id}-title`} className="flex flex-col gap-7">
          <Picture photo={photo} sizes="(min-width: 1024px) 45vw, 100vw" className={`aspect-[3/2] ${round} lg:aspect-[16/9]`} />
          <Words {...words} headingClass={partHeading} />
        </section>
      ))}
    </div>
  );
}

/** A sentence whose opening words are bold, so a row of them can be scanned. */
function Opened({ id, bold, text }: { id: string; bold: string; text: string }) {
  say(id, text);
  if (!text.startsWith(bold)) throw new Error(`"${text}" doesn't start with "${bold}"`);
  return (
    <>
      <b>{bold}</b>
      {text.slice(bold.length)}
    </>
  );
}

/* Chapter 2: Possibilities of Chelan ----------------------------------------------------------- */

/**
 * The hospital, clinic and Walmart photos that cycled under this section moved to the "Why Chelan?"
 * page for partners (owner, Dec 22, 2026). They are also on the Wellness District page.
 */
export function PossibilitiesOfChelan() {
  return (
    <Chapter id="why-chelan">
      <Split
        ground="bg-sand"
        id="discovering-chelan"
        photo={{ src: lakeView, alt: "A garden terrace with a lawn and flowering shrubs looking out over the lake and hills.", focus: "object-[50%_55%]" }}
        lead={[
          "There is something extraordinary about Chelan.",
          "The presence of a modern community hospital, established healthcare services, everyday shopping conveniences, recreation and regional infrastructure creates a compelling foundation for senior-friendly development.",
          "Our intention is not to change what makes Chelan special, but to discover, connect and enhance its existing qualities through thoughtful master planning.",
        ]}
        // The label is ours (owner, Dec 28, 2026).
        after={
          <Link
            href={whyChelanLink.href}
            className="inline-flex items-center gap-2 self-start py-1 text-lg font-bold text-hearth underline decoration-sage-deep decoration-2 underline-offset-4 hover:text-hearth hover:decoration-hearth"
          >
            More about Chelan
            <ArrowRight />
          </Link>
        }
      />
    </Chapter>
  );
}

/* Chapter 3: Master planning -------------------------------------------------------------------- */

export function MasterPlanning() {
  return (
    <Chapter id="what-is-planned">
      <section id="master-planning" aria-labelledby="master-planning-title" className={`bg-linen ${room} ${pad}`}>
        <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <Words
            id="master-planning"
            lead={[
              "The opportunity before us extends far beyond the development of individual parcels of land.",
              "The true value of master planning lies not simply in determining what can be built on the land, but in understanding how everything we build can work together to enrich the lives of the people who will call it home.",
            ]}
          />
          <div className="lg:sticky lg:top-[calc(96px+var(--page-sticky))]">
            <VisionDistrictMap districts={planDistricts()} image={andyMap} bounds={PLAN_ANDY_BOUNDS} disclaimer={PLAN_DISCLAIMER} />
          </div>
        </div>
      </section>
    </Chapter>
  );
}

/* Chapter 4: Aging in place --------------------------------------------------------------------- */

const continuumStart = "Our master plan seeks to accommodate a broad continuum of residential living and care:";
/** One photo for each kind of home and care the sentence lists, in its order. */
const continuumPhotos: Photo[] = [
  { src: detachedHomes, alt: "Illustrative concept of a single-storey stone and glass home, where a mother and son kick a ball with their dog in the backyard while the father sets the table on the terrace." },
  { src: cottageDoor, alt: "Illustrative concept of a dark timber residence with a wide wooden front door, a wreath, stone steps and a blossoming branch.", focus: "object-[50%_62%]" },
  { src: visionHome, alt: "Illustrative concept of a single-storey cottage: an older couple laughs over coffee at a small table on the covered porch, with lavender and golden hills beyond." },
  { src: harvestTownhomes, alt: "Illustrative concept of a row of two-storey stone and charcoal townhomes on a planted lane, with neighbors at their doors and pine-covered hills beyond." },
  { src: independent, alt: "Illustrative concept of a three-storey residence of pale stone and glass with balconies, where an older couple walks along a level path past lavender." },
  { src: assisted, alt: "Illustrative concept of a caregiver and an older woman laughing over a cup of tea in a bright living room with a stone fireplace." },
  { src: memoryCare, alt: "Illustrative concept of an older man pointing to a photo in an album as a caregiver listens beside him on the sofa." },
  { src: nursing, alt: "Illustrative concept of a nurse kneeling beside an older woman in an armchair by a large window, holding her hand, in a bedroom with a view of pines." },
  { src: fitness, alt: "An older woman in boxing gloves smiles as she spars with an older man holding training pads in a brick-walled gym." },
  { src: homeCare, alt: "Illustrative concept of a nurse kneeling to talk with a smiling older woman by the window of a sunny living room, while two neighbors share tea behind them." },
];

export function AgingInPlace() {
  const continuum = listAfter("aging-in-place", continuumStart);
  if (continuum.length !== continuumPhotos.length) throw new Error("The continuum of homes and care needs one photo each.");
  const mobilityCaption = visionSection("neighborhood-mobility").blocks.find((b) => b.kind === "caption")?.text;
  return (
    <Chapter id="who-is-it-for">
      {/* One section in two parts: opening its text also hides the limits under the list. */}
      <div data-vision-section>
      <Split
        ground="bg-sand"
        id="aging-in-place"
        photo={{
          src: heritageGarden,
          alt: "An older woman in a wheelchair plants herbs in a raised garden bed with a smiling care aide, outside a single-storey building with a timber porch.",
          focus: "object-[45%_50%]",
        }}
        lead={[
          "At Apple Blossom Commons, we envision a different approach. What if an entire community could be planned around the evolving needs of its residents?",
          "What if people could begin their retirement in a beautiful independent residence, transition into a more supportive environment when necessary, and remain connected to familiar surroundings throughout the different stages of aging?",
        ]}
      />

      <div className={`bg-sand pb-[clamp(56px,7vw,96px)] ${pad}`}>
        <p id="continuum-title" className="mb-7 max-w-[24em] font-display text-[24px] font-semibold leading-[1.2] sm:text-[28px]">
          {phrase("aging-in-place", continuumStart)}
        </p>
        <HomesAndCare
          labelledBy="continuum-title"
          items={continuum.map((name, i) => ({ name, photo: continuumPhotos[i].src, alt: continuumPhotos[i].alt, focus: continuumPhotos[i].focus }))}
        />
        {/* After the list, as in the document: the sentence that sets the limits of the care listed above. */}
        <div className="mt-10">
          <Lines id="aging-in-place" lead={[]} limits="Specialized facilities would require qualified operators, licensing, funding and approvals; no care arrangement is represented as currently available through the project." />
        </div>
      </div>
      </div>

      <Beside
        id="beautiful-homes"
        photo={{ src: porch, alt: "An older woman reads with a young girl on a cottage porch, with a blossoming tree and golden hills beyond.", focus: "object-[40%_60%]" }}
        aspect="lg:aspect-[16/10]"
        lead={["Beautiful community living should accommodate people with different aspirations, lifestyles and financial circumstances."]}
        wide={
          <>
            <ul className="mb-10 mt-10 grid gap-x-10 gap-y-7 sm:mt-14 lg:grid-cols-3">
              {[
                ["For longtime residents of Chelan and Manson,", "we hope to create opportunities to downsize without leaving the community they love."],
                ["For retirees seeking a new chapter,", "we hope to offer an attractive alternative to conventional retirement communities."],
                ["For households with more modest resources,", "we seek housing choices that allow them to participate in the same welcoming community."],
              ].map(([bold, rest]) => (
                <li key={bold} className="border-t-[3px] border-sage-deep pt-4 text-xl leading-lead">
                  <Opened id="beautiful-homes" bold={bold} text={`${bold} ${rest}`} />
                </li>
              ))}
            </ul>
            <p className="max-w-[680px] border-l-[3px] border-sage-deep pl-4 text-lg">
              {say("beautiful-homes", "We will seek to evaluate these options without promising specific prices or unit counts.")}
            </p>
          </>
        }
      />

      <Pair
        ground="bg-sand"
        items={[
          {
            id: "healthcare",
            photo: {
              src: healthcareHome,
              alt: "A visiting nurse checks an older man's blood pressure at his kitchen table while his wife pours tea, in a bright cottage kitchen with views of the hills.",
              focus: "object-[45%_60%]",
            },
            lead: [
              "One of the most compelling advantages of Apple Blossom Commons is its proximity to established healthcare facilities.",
              "Our vision is a community-wide living environment that helps residents spend more time enjoying life and less time arranging life around healthcare.",
            ],
          },
          {
            id: "technology-assisted-living",
            photo: {
              src: technology,
              alt: "In a bright cottage living room, an older woman raises her hand toward the windows as the shades rise, while her daughter smiles beside her holding a tablet.",
              focus: "object-[50%_75%]",
            },
            lead: [
              "As master developers, we believe communities planned today should anticipate technologies that may become part of everyday life tomorrow.",
              "Our objective is not to replace human relationships or professional caregivers with machines. It is to explore how technology can preserve independence, enhance connections, provide appropriate reassurance and allow people to enjoy their lives with dignity.",
            ],
            limits: "Personal monitoring must be optional, transparent and respectful of privacy, with human support and manual controls available.",
          },
        ]}
      />

      <section id="neighborhood-mobility" aria-labelledby="neighborhood-mobility-title" className={`bg-linen ${room} ${pad}`}>
        <figure className="mb-9">
          <Picture
            photo={{ src: mobility, alt: "Two older women walk a landscaped path between cottages as an attendant helps a resident onto a small electric shuttle.", focus: "object-[60%_62%]" }}
            sizes="(min-width: 1440px) 1240px, 100vw"
            className={`aspect-[3/2] ${round} lg:aspect-[21/9]`}
          />
          <figcaption className="mt-3 text-base leading-lead text-muted">{mobilityCaption}</figcaption>
        </figure>
        <Wide
          id="neighborhood-mobility"
          lead={["We envision pedestrian-first residential neighborhoods complemented by intelligent, low-speed electric transportation.", "Growing older should not necessarily mean losing the freedom to go places."]}
          limits="Staffed electric carts could precede autonomous trials; accessible boarding, weather, emergency stopping, human assistance, insurance and regulatory requirements would guide implementation."
        />
      </section>
    </Chapter>
  );
}

/* Chapter 5: Imagine a day ---------------------------------------------------------------------- */

/** One photo for each paragraph of the day, in its order. */
const dayPhotos: Photo[] = [
  { src: dayMorning, alt: "An older man stretches on the edge of his bed as the window shades rise on a view of pines and the lake.", focus: "object-[50%_45%]" },
  { src: dayVideo, alt: "An older woman talks with her clinician by video on a tablet in a bright living room overlooking the lake.", focus: "object-[50%_45%]" },
  { src: shuttle, alt: "Illustrative concept of a resident stepping into a small electric shuttle outside a row of cottages.", focus: "object-[60%_60%]" },
  { src: marketHall, alt: "Illustrative concept of an older woman choosing apples at a produce stand in an open-air market hall.", focus: "object-[50%_50%]" },
  { src: savored, alt: "Two old friends laugh and hold hands over glasses of wine and a plate of bread and cheese on a stone terrace under a vine-covered pergola, with the lake beyond.", focus: "object-[50%_45%]" },
];

const helps = [
  "arrange transportation",
  "coordinate appointments",
  "order groceries",
  "reserve recreational facilities",
  "discover events",
  "communicate with loved ones",
];

export function ImagineADay() {
  const day = visionSection("imagine-a-day");
  const paragraphs = day.blocks.filter((b) => !b.kind).map((b) => b.text);
  const caption = day.blocks.find((b) => b.kind === "caption")?.text;
  if (paragraphs.length !== dayPhotos.length + 1) throw new Error("The imagined day needs one photo per moment.");
  return (
    <Chapter id="a-day-in-the-life">
      <DayCards
        id="imagine-a-day"
        title={day.title}
        cards={dayPhotos.map(({ src, alt, focus }, i) => {
          const [opening, ...rest] = sentencesOf(paragraphs[i]);
          return {
            photo: src,
            alt,
            focus,
            opening,
            rest: rest.join(" "),
            // The document's caption belongs to its picture of the cart.
            caption: src === shuttle ? caption : undefined,
            closing: i === dayPhotos.length - 1 ? paragraphs[i + 1] : undefined,
          };
        })}
      />

      {/* "The platform must remain accessible…" is only in the full text (owner, Dec 22, 2026); the consent line stays in the preview. */}
      <Beside
        id="connected-community"
        photo={{
          src: helperRobot,
          alt: "Illustrative concept of a bright cottage living room: an older woman with a cup of tea smiles at a helper robot, while a small shuttle waits outside the window.",
          focus: "object-[50%_60%]",
        }}
        aspect=""
        lead={[
          "The future of technology-assisted living extends beyond the boundaries of an individual residence.",
          "A personal AI assistant could become an intuitive interface between the resident and the neighborhood.",
        ]}
        wide={
          <p className="mt-9 max-w-[1000px] text-[22px] leading-lead sm:text-[26px]">
            <Unbroken>
              {say(
                "connected-community",
                "Our aspiration is not simply to develop smart homes. It is to create the physical and digital foundations of an intelligent community that progressively adapts to residents' needs - a community where technology serves people, rather than requiring people to adapt their lives around it.",
              )}
            </Unbroken>
          </p>
        }
      >
        <div data-preview className="flex flex-col gap-4">
          <p id="helps-title" className="font-display text-[22px] font-semibold leading-snug">
            {phrase("connected-community", "With appropriate consent and privacy safeguards, it could help")}
          </p>
          <Bullets
            labelledBy="helps-title"
            items={helps.map((h) => phrase("connected-community", h))}
            className="grid sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3 sm:gap-x-8"
          />
        </div>
      </Beside>
    </Chapter>
  );
}

/* Chapter 6: A complete community --------------------------------------------------------------- */

const villagePhotos: Photo[] = [
  { src: tastingCourtyard, alt: "Illustrative concept of a small courtyard between tasting rooms, where a few people share a long table under a vine-covered pergola." },
  { src: barrelHouse, alt: "Illustrative concept of a long timber winemaking hall at dusk, with its doors open onto barrels and two people by a fire pit." },
  { src: vintnersWalk, alt: "Illustrative concept of a couple walking with coffee along a quiet lane of small shops." },
];

export function CompleteCommunity() {
  const wine = getDistrictByKey("wine");
  return (
    <Chapter id="community-living">
      <Pair
        ground="bg-sand"
        items={[
          {
            id: "walkable-green",
            photo: { src: coupleWalking, alt: "An older couple walks arm in arm along a quiet paved path between young trees and golden hills.", focus: "object-[50%_70%]" },
            lead: [
              "A beautiful neighborhood should encourage residents to step outside, enjoy their surroundings, encounter neighbors and remain physically and socially active.",
            ],
          },
          {
            id: "complete-community",
            photo: { src: harvestSquare, alt: "Illustrative concept of a village plaza at dusk, with a fountain, garden beds and two people beside a fire pit.", focus: "object-[50%_70%]" },
            lead: ["A place where everyday activities naturally create opportunities for human connection."],
          },
        ]}
      />

      <section id="chelan-wine-village" aria-labelledby="chelan-wine-village-title" className={`bg-linen ${room} ${pad}`}>
        {/* A seamless group (docs/04, rule 10). */}
        <div className={`mb-9 grid grid-cols-3 overflow-hidden ${round}`}>
          {villagePhotos.map((p) => (
            <Picture key={p.alt} photo={p} sizes="33vw" className="aspect-[3/4] sm:aspect-[4/3]" />
          ))}
        </div>
        <Wide
          id="chelan-wine-village"
          lead={["A place where the pleasures of living in Chelan can be experienced, shared and celebrated throughout the year."]}
        >
          <DistrictLink
            district={{ slug: wine.slug, color: wine.color }}
            className="group/link inline-flex min-h-11 items-center gap-2 self-start font-bold text-hearth underline decoration-sage-deep decoration-2 underline-offset-4 hover:text-hearth"
          >
            Explore {wine.name}
            <ArrowRight className="size-5 text-sage-deep transition-transform duration-200 ease-out motion-safe:group-hover/link:translate-x-1" />
          </DistrictLink>
        </Wide>
      </section>

      <Split
        ground="bg-sand"
        id="healthy-living"
        photo={{ src: recreation, alt: "Illustrative concept of older neighbors playing a friendly doubles match beside a timber recreation center and raised garden beds." }}
        lead={[
          "Healthy aging involves much more than medical care. It involves remaining physically active, intellectually engaged, socially connected and emotionally fulfilled.",
          "Retirement need not represent the end of personal growth.",
        ]}
      />

      <Split
        ground="bg-linen"
        id="rooted-in-chelan"
        flip
        photo={{ src: neighborsFence, alt: "Two neighbors talk over a garden fence beside a blossoming apple tree, with golden hills beyond.", focus: "object-[50%_50%]" }}
        lead={[
          "For the people of Chelan and Manson who have spent their lives in this valley, we hope to create opportunities to remain as housing and healthcare needs evolve.",
          "Our vision is not an isolated retirement enclave, but a welcoming, senior-friendly community that remains connected to the broader valley.",
          "At the same time, we welcome new permanent residents who appreciate the beauty, character and lifestyle of Chelan.",
        ]}
        limits="Growth should be balanced against housing costs, infrastructure and service capacity."
      />
    </Chapter>
  );
}

/* Chapter 7: Responsible development ------------------------------------------------------------ */

export function ResponsibleDevelopment() {
  const s = visionSection("vision-to-reality");
  const [opening, steps, phases, tech, closing] = s.blocks.map((b) => b.text);
  const partners = listAfter("strategic-collaboration", "We welcome");
  return (
    <Chapter id="how-will-it-grow">
      <Pair
        ground="bg-sand"
        items={[
          {
            id: "regional-infrastructure",
            photo: { src: landWide, alt: "Aerial view over open land toward the town of Chelan, the lake and the mountains.", focus: "object-[50%_40%]" },
            lead: ["A forward-looking community requires more than attractive architecture and innovative concepts. It requires dependable infrastructure capable of supporting long-term residential, commercial, healthcare and technological needs."],
            limits: "We seek to evaluate how those resources can support future development and emerging technologies rather than assume capacity at every parcel.",
          },
          {
            id: "land-stewardship",
            photo: { src: landToday, alt: "Aerial view of the open land today, with autumn trees along its edge and dry hills beyond." },
            lead: [
              "As master developers, we recognize that decisions about this land today will influence the character and functionality of the community for decades.",
            ],
            // Found by its opening words, so the acreage still comes from data/key-facts.json.
            limits: sentenceWith("land-stewardship", "is an umbrella planning area"),
          },
        ]}
      />

      <section id="strategic-collaboration" aria-labelledby="strategic-collaboration-title" className={`bg-linen ${room} ${pad}`}>
        {/* The welcome box spans both rows, so the text on the left runs on beside it with no gap, while
            phones and screen readers still get everything in the document's order. */}
        <div className="grid items-start gap-x-16 gap-y-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
          <div className="flex flex-col gap-6">
            <SectionHeading id="strategic-collaboration" />
            <Lines
              id="strategic-collaboration"
              lead={[
                "Apple Blossom Commons is envisioned not simply as an individual real estate project, but as a master-planned platform for collaboration.",
              ]}
            />
          </div>
          <div data-preview className={`bg-sand ${round} p-6 sm:p-9 lg:col-start-2 lg:row-span-2 lg:row-start-1`}>
            <p id="welcome-title" className="mb-5 font-display text-[24px] font-semibold leading-none sm:text-[28px]">
              {phrase("strategic-collaboration", "We welcome")}
            </p>
            <Bullets labelledBy="welcome-title" items={partners} className="flex flex-col" />
          </div>
          <div className="flex flex-col gap-6 lg:col-start-1 lg:row-start-2">
            <Lines
              id="strategic-collaboration"
              lead={[
                "Through collaboration, we hope to attract the expertise, resources, innovation and investment necessary to transform the potential of the land into a meaningful living community.",
              ]}
              limits="Each project must establish its own market feasibility, capital requirements, approvals and operating responsibilities."
            />
            <Link href="/partners" className={`self-start ${buttonClass("primary", "lg")}`}>
              Partner with Us
            </Link>
            <FullText id="strategic-collaboration" />
          </div>
        </div>
      </section>

      <section id="vision-to-reality" aria-labelledby="vision-to-reality-title" className={`bg-sand ${room} ${pad}`}>
        <h2 id="vision-to-reality-title" className="text-section leading-[1.03]">
          {s.title}
        </h2>
        <p className={`mt-6 max-w-[760px] ${leadClass}`}>
          <Unbroken>{opening}</Unbroken>
        </p>
        <ol className="mt-10 grid gap-x-10 gap-y-9 sm:mt-12 lg:grid-cols-3">
          {sentencesOf(steps).map((step, i, all) => (
            <li key={step} className="relative flex items-start gap-4 lg:flex-col">
              <div aria-hidden="true" className="relative flex shrink-0 items-center lg:w-full">
                <span className="tabular relative z-[1] flex size-10 items-center justify-center rounded-full bg-orange text-lg font-bold">{i + 1}</span>
                {i < all.length - 1 && <span className="absolute -right-10 left-10 top-1/2 hidden h-[3px] -translate-y-1/2 bg-sage-deep lg:block" />}
              </div>
              <p className="text-lg sm:text-xl sm:leading-lead">
                <b>{step.slice(0, step.indexOf(",") + 1)}</b>
                {step.slice(step.indexOf(",") + 1)}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-2">
          {[
            { text: phases, bold: "Initial phases", fill: "bg-tint-lime" },
            { text: tech, bold: "Technology-assisted living", fill: "bg-tint-sky" },
          ].map(({ text, bold, fill }) => (
            <div key={bold} className={`flex flex-col gap-[0.75em] ${fill} ${round} p-6 text-lg sm:p-9`}>
              {sentencesOf(text).map((t) =>
                t.startsWith(bold) ? (
                  <p key={t}>
                    <b>{bold}</b>
                    {t.slice(bold.length)}
                  </p>
                ) : (
                  <p key={t}>{t}</p>
                ),
              )}
            </div>
          ))}
        </div>
        <p className="mt-9 max-w-[760px] text-xl leading-lead">{closing}</p>
      </section>

      <section id="new-model" aria-labelledby="new-model-title" className={`bg-linen ${room} ${pad}`}>
        {/* "No funding, partnership or public endorsement is assumed." follows the collaboration it limits, in the full text only (owner, Dec 22, 2026). */}
        <Wide
          id="new-model"
          lead={[
            "Across the country, communities face the challenges of aging populations, housing costs, healthcare accessibility, caregiver shortages, transportation limitations and social isolation.",
            "Apple Blossom Commons could offer a demonstration of how master planning, healthcare accessibility, diverse housing, intelligent mobility, AI, robotics and community-oriented design work together to support healthy aging.",
          ]}
        />
      </section>
    </Chapter>
  );
}

/* Chapter 8: A legacy ---------------------------------------------------------- */

export function LegacyForGenerations() {
  const blocks = visionSection("legacy").blocks.map((b) => b.text);
  return (
    <Chapter id="our-legacy">
      <Split
        ground="bg-sand"
        id="legacy"
        photo={{ src: coupleBiking, alt: "An older couple cycles along a gravel lane between blossoming apple trees, with the lake and hills beyond.", focus: "object-[45%_60%]" }}
        lead={sentencesOf(blocks[3])}
      />
      {/* The document's own last words. */}
      <div className={`bg-tint-sky py-[clamp(56px,7vw,104px)] text-center ${pad}`}>
        <p className="text-xl leading-lead">{blocks[4]}</p>
        <p className="mx-auto mt-4 flex max-w-[22em] flex-col gap-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] sm:gap-1 sm:text-[clamp(32px,3.4vw,48px)]">
          {sentencesOf(blocks[5]).map((t) => (
            <span key={t} className="text-balance">
              {t}{" "}
            </span>
          ))}
        </p>
      </div>
    </Chapter>
  );
}
