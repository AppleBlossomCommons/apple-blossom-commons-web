import Image, { type StaticImageData } from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { DistrictLink } from "@/components/transitions/TransitionLinks";
import { getDistrictByKey, type DistrictKey } from "@/lib/districts";
import { getPlaceImage, PLAN_IMAGE_DIR, visionImages, type PlaceImage } from "@/lib/place-images";
import coupleWalking from "@/public/images/home/couple-walking-path.jpg";
import heritageGarden from "@/public/images/home/heritage-garden-raised-beds.jpg";
import lakeView from "@/public/images/home/lake-chelan-view.jpg";
import morningMug from "@/public/images/home/morning-mug-lake.jpg";
import orchardKitchen from "@/public/images/home/orchard-grove-kitchen.jpg";

/**
 * "Move in once, stay as your needs change": the four levels of support, from the retired Plan page
 * Neighborhoods for a lifetime (rebuilt image-first on Nov 20, 2026; copy from docs/14 section 4).
 * Since Dec 14, 2026 it sits in "Who is it for?" on Our Vision, as the support next door to
 * independent living (CLAUDE.md, The Vision Book). "Why plan this way" and "What makes this one
 * different" were removed with the page: the Vision Book's chapters say the same.
 */

const sectionPad = "px-5 py-16 sm:px-[clamp(16px,4vw,56px)] lg:px-(--frame-gutter) sm:py-[96px]";
const headingClass = "text-[34px] leading-none sm:text-section";
const introClass = "max-w-[760px] text-xl leading-lead sm:text-[23px]";
const subheadingClass = "text-2xl leading-[1.1] tracking-[-0.02em] sm:text-[30px]";

/* ------------------------------------------------------------------------------------------------
 * Photos
 * --------------------------------------------------------------------------------------------- */

/** A picture ready to draw: a file in public/images/plan (a slot) or a static import. */
type Photo = { src: string | StaticImageData; alt: string; ai?: boolean; focus?: string };

/** A slot from lib/place-images.ts, as a Photo, once its file is in place (`ready`). */
function fromSlot(slot: PlaceImage | undefined): Photo | undefined {
  if (!slot?.ready || !slot.file) return undefined;
  return { src: `${PLAN_IMAGE_DIR}/${slot.file}`, alt: slot.alt ?? "", ai: slot.source === "ai" };
}

/**
 * The slot's own picture when it's ready, otherwise a stand-in that already exists. So when a new
 * stock photo arrives (save it, set `ready: true` in lib/place-images.ts), it replaces the stand-in
 * here with no other change. No placeholder tiles on public pages (critique, Nov 20, 2026).
 */
function slotOr(slot: PlaceImage | undefined, standIn: Photo): Photo {
  return fromSlot(slot) ?? standIn;
}

// Stand-ins. These Home photos are AI images; like on Home, they carry no "Illustrative concept"
// label (owner decision, Nov 10, 2026), but the alt text says what they show.
const standIns = {
  morningMug: { src: morningMug, alt: "A coffee mug on a porch rail, looking over blossoming orchard rows to the lake." },
  coupleWalking: { src: coupleWalking, alt: "An older couple walks arm in arm along a quiet paved path between young trees and golden hills." },
  lakeView: { src: lakeView, alt: "A garden terrace with a lawn and flowering shrubs looking out over the lake and hills." },
  heritageGarden: {
    src: heritageGarden,
    alt: "An older woman in a wheelchair plants herbs in a raised garden bed with a smiling care aide, outside a single-storey building with a timber porch.",
    focus: "object-[40%_50%]",
  },
  orchardKitchen: {
    src: orchardKitchen,
    alt: "An older couple laughs while cooking together in a bright kitchen with timber beams and tall windows onto pines and lavender.",
    focus: "object-[45%_50%]",
  },
} satisfies Record<string, Photo>;

const vision = (key: keyof typeof visionImages) => fromSlot(visionImages[key])!;

function PhotoFrame({
  photo,
  sizes,
  className = "",
  priority = false,
}: {
  photo: Photo;
  sizes: string;
  /** Sets the frame's shape (an aspect ratio, or a height). */
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden rounded-card bg-sand ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder={typeof photo.src === "string" ? "empty" : "blur"}
        className={`object-cover ${photo.focus ?? ""}`}
      />
      {/* No "Illustrative concept" label on the picture (owner decision, Nov 22, 2026); the alt text still says it. */}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------
 * Move in once, stay as your needs change (#life-plan; was "What is a Life Plan Community?")
 * --------------------------------------------------------------------------------------------- */

const steps: { title: string; text: string; slot: string; standIn: Photo }[] = [
  {
    title: "Independent living.",
    text: "Your own cottage, townhome or apartment, with the upkeep planned as a shared service.",
    slot: "Independent living",
    standIn: vision("home"),
  },
  {
    title: "A little help each day.",
    text: "Assisted living, for when everyday routines take more effort.",
    slot: "Assisted living",
    standIn: standIns.morningMug,
  },
  {
    title: "Memory care.",
    text: "Homes designed for people living with Alzheimer's or dementia, planned with staff trained in their care.",
    slot: "Memory care",
    standIn: standIns.coupleWalking,
  },
  {
    title: "Nursing care.",
    text: "Around-the-clock care for people who need it.",
    slot: "Nursing care",
    standIn: standIns.lakeView,
  },
];

/**
 * "Move in once, stay as your needs change" (#life-plan): the idea in plain words, then the four
 * levels as a photo path. Owner decision (Nov 20, 2026): lead with what it means, not the industry
 * term. "Life Plan Community" appears once, as a small line, for operators, investors and anyone
 * who meets the term elsewhere. The #life-plan id stays so old links keep working.
 */
export function LifePlan() {
  return (
    <section id="life-plan" aria-labelledby="life-plan-title" className={sectionPad}>
      <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:gap-5">
        <Reveal as="h2" kind="head" id="life-plan-title" className={headingClass}>
          Move in once, stay as your needs change
        </Reveal>
        <Reveal as="p" kind="fade" className={introClass}>
          Homes for active years and every level of care are planned together in one community. You move in while you&apos;re active and
          independent. If your needs change, more support is available close to your home, your friends and your routines.
        </Reveal>
        <Reveal as="p" kind="fade" className="max-w-[640px] text-muted">
          Planners call this a Life Plan Community. You may also hear the older name, &ldquo;continuing care retirement community&rdquo;.
        </Reveal>
      </div>

      <h3 className={`${subheadingClass} mb-6 sm:mb-8`}>One community, four levels of support</h3>
      <CarePath />
      <GroveCards />
    </section>
  );
}

/**
 * Where each level is planned, as two photo cards that line up under the path on wide screens:
 * Orchard Grove under step 1, Heritage Grove across steps 2 to 4. Each whole card is one link to
 * the district page. Copy is the paragraph it replaced (Nov 22, 2026), split between the two, with "the other three" named.
 */
const groves: { key: DistrictKey; steps: string; text: string; photo: Photo; span: string }[] = [
  {
    key: "orchardgrove",
    steps: "Step 1",
    text: "Cottages and townhomes for active adults are planned here. Most people move in at this step.",
    photo: standIns.orchardKitchen,
    span: "min-[1100px]:col-span-1",
  },
  {
    key: "heritage",
    steps: "Steps 2 to 4",
    text: "Next door, planned for assisted living, memory care and nursing care, so more support is a short walk away.",
    photo: standIns.heritageGarden,
    span: "min-[1100px]:col-span-3",
  },
];

function GroveCards() {
  return (
    <ul className="mt-10 grid grid-cols-1 gap-6 min-[640px]:grid-cols-2 sm:mt-14 min-[1100px]:grid-cols-4">
      {groves.map((g, i) => {
        const d = getDistrictByKey(g.key);
        return (
          <Reveal
            key={g.key}
            as="li"
            kind="card"
            index={i}
            className={`group relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden rounded-card focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-hearth sm:min-h-[440px] ${g.span}`}
          >
            {/* Decorative: the district name and text on the card say where it leads. */}
            <Image
              src={g.photo.src}
              alt=""
              fill
              sizes={i === 0 ? "(min-width: 1100px) 25vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1100px) 75vw, (min-width: 640px) 50vw, 100vw"}
              // Hover (or keyboard focus) eases the photo in to 106%, like the doorway cards.
              className={`-z-[2] object-cover transition-transform duration-[1100ms] ease-(--ease-out) motion-safe:group-hover:scale-[1.06] motion-safe:group-focus-within:scale-[1.06] ${g.photo.focus ?? ""}`}
            />
            <span aria-hidden="true" className="absolute inset-0 -z-[1] bg-gradient-to-t from-[rgb(38_30_26/0.88)] via-[rgb(38_30_26/0.55)] to-[rgb(38_30_26/0.05)]" />
            <div className="flex max-w-[460px] flex-col gap-2 p-6 text-white sm:p-7">
              <p className="text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-white/90">{g.steps}</p>
              <h4 className="text-[28px] font-bold leading-[1.05] tracking-[-0.015em] text-white sm:text-[32px]">
                <DistrictLink
                  district={{ slug: d.slug, color: d.color }}
                  className="text-white no-underline outline-none after:absolute after:inset-0 after:content-['']"
                >
                  {d.name}
                </DistrictLink>
              </h4>
              <p className="text-white/95">{g.text}</p>
              <p aria-hidden="true" className="mt-2 font-bold text-white">
                Explore {d.name}&nbsp;→
              </p>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}

/**
 * The four levels as a path: a photo each, joined by a Deep Sage line with numbered stops. Across on
 * wide screens, down on phones. A real ordered list with the full text; the line is decoration.
 */
function CarePath() {
  return (
    <ol className="grid grid-cols-1 gap-10 min-[640px]:grid-cols-2 min-[640px]:gap-x-6 min-[1100px]:grid-cols-4">
      {steps.map((step, i) => (
        <Reveal key={step.title} as="li" kind="card" index={i} className="relative flex flex-col gap-4">
          <PhotoFrame
            photo={slotOr(getPlaceImage("heritage", step.slot), step.standIn)}
            sizes="(min-width: 1100px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="aspect-[16/9] min-[640px]:aspect-[4/3]"
          />
          <div className="relative flex items-center gap-3">
            <span
              aria-hidden="true"
              className="tabular relative z-[1] flex size-9 shrink-0 items-center justify-center rounded-full border-[3px] border-sage-deep bg-linen text-base font-bold"
            >
              {i + 1}
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="absolute left-9 -right-6 top-1/2 hidden h-[3px] -translate-y-1/2 bg-sage-deep min-[1100px]:block" />
            )}
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-[23px] leading-[1.1] tracking-[-0.015em] sm:text-[26px]">{step.title}</h4>
            <p className="max-w-[340px]">{step.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
