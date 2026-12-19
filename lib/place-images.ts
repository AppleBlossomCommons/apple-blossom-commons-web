import type { DistrictKey } from "./districts";

/**
 * Image slots for named places and The Plan's pillars (docs/11-plan-and-districts-content.md,
 * section 3, and docs/14-plan-vision-content.md, section 8).
 *
 * Until a picture arrives, each slot shows a flat pale color (`fill`) with a label saying what goes
 * there (`label`). Each slot also knows the picture it is waiting for: its file name, its alt text
 * and whether it is an AI image or licensed stock.
 *
 * TO SWAP IN A PICTURE:
 * 1. Save the file to public/images/plan/ with the name in `file` (3:2 landscape, WebP).
 * 2. Check the alt text still describes the picture (stock alt texts are drafts until the photo is chosen).
 * 3. Set `ready: true` on that slot. The card then shows the photo. AI images no longer get an
 *    "Illustrative concept" label on the picture (owner decision, Nov 22, 2026); start their alt
 *    text with "Illustrative concept of …" instead.
 * For licensed stock, note its source and license in data/sources.json or an image-credits list.
 *
 * Never use the masterplan's own pictures (reference/masterplan-images/) on the site (docs/14, section 9).
 */
export type PlaceImage = {
  /** Placeholder note for reviewers; screen readers skip it. */
  label: string;
  /** Placeholder color. */
  fill: string;
  /** File name in public/images/plan/. */
  file?: string;
  alt?: string;
  /** "ai" = AI image (alt text starts "Illustrative concept of …"); "stock" = licensed, people OK. */
  source?: "ai" | "stock";
  /** Set to true once the file is in public/images/plan/. */
  ready?: boolean;
  /** Folder for `file` and `compare` files, when not public/images/plan/. */
  dir?: string;
  /**
   * Two pictures of the same place shown with a before/after slider instead of one image
   * (components/site/CompareSlider.tsx). `before` is on the left, `after` on the right.
   */
  compare?: { before: CompareSide; after: CompareSide };
  /** For a `compare` pair: the side that stands for the place as a single picture (the district hero's photos). */
  single?: "before" | "after";
  /** For a `compare` pair with `single`: the district hero shows the other side too, right after it. */
  heroBoth?: boolean;
};

export type CompareSide = {
  /** File name in the slot's folder. */
  file: string;
  alt: string;
  /** Short caption on the picture's corner, such as "Summer · roller". */
  label: string;
};

/** Folder the slot files live in. */
export const PLAN_IMAGE_DIR = "/images/plan";

/** Summit Recreation Park's pictures. */
const SUMMIT_DIR = "/images/districts/summit-recreation-park";

const placeImages: Partial<Record<DistrictKey, Record<string, PlaceImage>>> = {
  // The village at the center (docs/14, 8.1). Alt texts from the pack, rewritten to match the pictures.
  // These five AI images show a few people, against the docs/14 no-people rule. The owner chose to
  // publish them for now (Nov 13, 2026); see docs/09-open-items.md. Upscaled from 1264 × 848.
  wine: {
    "Harvest Square": {
      label: "AI image: small plaza at golden hour, low round fountain, fire pits, timber-and-stone pavilions",
      fill: "#FFF2B3",
      file: "village-harvest-square.webp",
      source: "ai",
      alt: "Illustrative concept of Harvest Square: a stone plaza with a round fountain and fire pits, where a couple sits by the fire and a woman walks past, framed by low timber pavilions and golden hills.",
      ready: true,
    },
    "Vintner's Walk": {
      label: "AI image: quiet lane between low timber-and-stone storefronts, string lights, café tables, early morning",
      fill: "#FFE1ED",
      file: "village-vintners-walk.webp",
      source: "ai",
      alt: "Illustrative concept of Vintner's Walk: an older couple with coffee cups strolls a quiet lane of timber and stone shopfronts with café tables, planters and string lights.",
      ready: true,
    },
    "The Tasting Courtyard": {
      label: "AI image: small courtyard of tasting rooms, long table, vines overhead",
      fill: "#ECE7FC",
      file: "village-tasting-courtyard.webp",
      source: "ai",
      alt: "Illustrative concept of the Tasting Courtyard: small tasting rooms around a long table under a vine-covered pergola, where a host pours wine for two guests, with the lake in the distance.",
      ready: true,
    },
    "Market Hall": {
      label: "AI image: open-sided timber market hall, doors rolled up, produce crates and flowers, late-afternoon light",
      fill: "#EAF6CF",
      file: "village-market-hall.webp",
      source: "ai",
      alt: "Illustrative concept of Market Hall: an open timber hall with tables of fruit, vegetables, bread and flowers, where a vendor helps a shopper, doors rolled up to a terrace.",
      ready: true,
    },
    "The Barrel House": {
      label: "AI image: warm timber hall with stacked oak barrels, glass doors open to a terrace with fire pits",
      fill: "#FFE6CC",
      file: "village-barrel-house.webp",
      source: "ai",
      alt: "Illustrative concept of the Barrel House: a tall timber winery hall at dusk with oak barrels and steel tanks inside, and a couple seated by a fire pit on the terrace.",
      ready: true,
    },
    // District page only (Dec 16, 2026): Gemini, from the docs/14 §8.1 prompt with Harvest Square as the
    // style reference. No people. Upscaled from 1248 × 832; original in reference/plan-image-originals/.
    "Neighborhood shops": {
      label: "AI image: small corner shop on a quiet lane, timber porch, fruit stand and bench",
      fill: "#EAF6CF",
      file: "village-neighborhood-shops.webp",
      source: "ai",
      alt: "Illustrative concept of a neighborhood shop: a small dark-sided timber and stone corner store with its doors open, a fruit stand, bench and bistro table on the porch, and homes in the same style down a level path.",
      ready: true,
    },
  },
  // Wellness District (Dec 17, 2026): Gemini, from Claude outputs/image-prompts-wellness-2026-12-17.md,
  // 1248 × 832; originals in reference/plan-image-originals/. The medical campus is generic on purpose
  // (no name or logo; Lake Chelan Health is a neighbor only). The shuttle is self-driving with no driver
  // (owner request, Dec 17, 2026): a later phase, as the card's text says.
  wellness: {
    "Clinics and therapy": {
      label: "AI image: physical therapy studio, therapist beside an older man at wooden parallel bars",
      fill: "#FFE1ED",
      file: "wellness-clinics-therapy.webp",
      source: "ai",
      alt: "Illustrative concept of a bright physical therapy studio, where a therapist walks beside an older man at wooden parallel bars while an older woman exercises with resistance bands, with pines and the lake outside the tall windows.",
      ready: true,
    },
    "Medical assisted living": {
      label: "AI image: assisted living common room, nurse kneeling beside a resident by the window",
      fill: "#ECE7FC",
      file: "wellness-medical-assisted-living.webp",
      source: "ai",
      alt: "Illustrative concept of a sunny assisted living common room, where a nurse kneels to talk with a smiling resident by the window while two neighbors share tea behind them, near a stone fireplace.",
      ready: true,
    },
    "A short walk to the hospital campus": {
      label: "AI image: older couple walking a landscaped path toward a low timber-and-stone medical building",
      fill: "#EAF6CF",
      file: "wellness-short-walk.webp",
      source: "ai",
      alt: "Illustrative concept of an older couple walking arm in arm along a lavender-lined path toward a nearby timber-and-stone medical building, with pine-dotted golden hills and the lake beyond.",
      ready: true,
    },
    "Electric shuttles to the hospital": {
      label: "AI image: small self-driving electric shuttle at a level stop, older couple boarding",
      fill: "#EAF6FD",
      file: "wellness-electric-shuttle.webp",
      source: "ai",
      alt: "Illustrative concept of a small self-driving electric shuttle stopped beside a landscaped path, as an older woman steps aboard and an older man with a cane waits, with cottages, pines and the lake behind.",
      ready: true,
    },
    "Prescriptions delivered by robot": {
      label: "AI image: small wheeled delivery robot on a cottage front walk, resident lifting out a pharmacy bag",
      fill: "#FFF2B3",
      file: "wellness-prescription-robot.webp",
      source: "ai",
      alt: "Illustrative concept of a small wheeled delivery robot on a cottage front walk, its lid open as an older woman lifts out her prescription bag.",
      ready: true,
    },
  },
  // Orchard Grove (Dec 17, 2026): Gemini, from Claude outputs/image-prompts-orchard-grove-2026-12-17.md,
  // 1248 × 832; originals in reference/plan-image-originals/. The first four were made from the prompts'
  // first version (cedar, gabled roofs); "Everyday life, taken care of" from the revised, contemporary
  // Pacific Northwest version.
  orchardgrove: {
    "Cottage homes": {
      label: "AI image: older couple on the porch of a single-storey cottage, more cottages along a gravel path",
      fill: "#FDEFD6",
      file: "orchard-cottage-homes.webp",
      source: "ai",
      alt: "Illustrative concept of single-storey cottages along a quiet path, where an older couple shares coffee and the newspaper in rocking chairs on a step-free front porch, with a slatted privacy screen, pines and the lake beyond.",
      ready: true,
    },
    "Senior townhomes": {
      label: "AI image: row of two-storey townhomes with covered entries, two older neighbors chatting on the path",
      fill: "#FDEFD6",
      file: "orchard-senior-townhomes.webp",
      source: "ai",
      alt: "Illustrative concept of a row of two-storey cedar, stone and dark-sided townhomes with small covered entries, where two older neighbors chat beside a planter on a stone path, with the lake and hills beyond.",
      ready: true,
    },
    Apartments: {
      label: "AI image: small apartment building, step-free covered entry, resident with a walker and a neighbor with a dog",
      fill: "#FDEFD6",
      file: "orchard-apartments.webp",
      source: "ai",
      alt: "Illustrative concept of a small apartment building with a step-free covered entry, where an older woman with a rolling walker greets a neighbor on a bench with his dog, while a resident waters plants on a balcony above.",
      ready: true,
    },
    "The Recreation Center": {
      label: "AI image: older adults playing doubles tennis, friends on the walking path, garden beds and the community hall",
      fill: "#FDEFD6",
      file: "orchard-recreation-center.webp",
      source: "ai",
      alt: "Illustrative concept of a recreation center, where four older adults play doubles tennis while two friends walk the path beyond, past raised garden beds and a timber and stone community hall, with the lake and hills behind.",
      ready: true,
    },
    "Everyday life, taken care of": {
      label: "AI image: four older friends and a golden retriever on a hillside trail above modern cottages and the lake",
      fill: "#FDEFD6",
      file: "orchard-everyday-life.webp",
      source: "ai",
      alt: "Illustrative concept of four older friends and a golden retriever on a hillside trail through golden grass and sagebrush, above a neighborhood of low, modern cottages and the lake.",
      ready: true,
    },
  },
  // Heritage Grove (docs/14, 8.3, slots H1–H10). The pack gives no alt text here, so these are drafts:
  // stock for the four levels of care (people OK, with model releases), AI with no people for the spaces.
  heritage: {
    // Dec 17, 2026: Gemini, from Claude outputs/image-prompts-heritage-grove-2026-12-17.md, 1248 × 832;
    // originals in reference/plan-image-originals/. The five slots below that were still empty
    // (Independent living, Garden courtyards, Shared clubhouses, Dining, Activities and classes)
    // were planned as stock or as rooms with no people; they now show people, as other AI images do.
    "Independent living": {
      label: "AI image: three-storey stone and glass residence, covered entry, older couple walking home with groceries",
      fill: "#FFF2B3",
      file: "heritage-independent.webp",
      source: "ai",
      alt: "Illustrative concept of a three-storey modern residence of pale stone, charcoal panels and glass with deep overhangs and balconies, where an older couple, one with a cane and one carrying groceries, walks along a level path past lavender and a covered entry with a bench.",
      ready: true,
    },
    // Assisted living, memory care and nursing care: AI images with people, generated in Gemini
    // (owner decision, Nov 22, 2026), in place of the licensed stock docs/14 planned. Same rule as
    // the village images; see docs/09-open-items.md. Upscaled from 1264 × 848; originals in
    // reference/plan-image-originals/.
    "Assisted living": {
      label: "AI image: caregiver and older woman sharing tea in a modern timber-beamed living room",
      fill: "#FFE1ED",
      file: "heritage-assisted.webp",
      source: "ai",
      alt: "Illustrative concept of assisted living: a caregiver hands an older woman a cup of tea and they laugh together in a bright timber-beamed living room with a stone fireplace and tall windows to pines and golden hills.",
      ready: true,
    },
    "Memory care": {
      label: "AI image: older man and caregiver looking through a photo album on a sofa, garden door behind",
      fill: "#ECE7FC",
      file: "heritage-memory-care.webp",
      source: "ai",
      alt: "Illustrative concept of memory care: an older man points to a photo in an album as a caregiver listens beside him on the sofa, with family photos on a shelf and a glass door open to a garden path.",
      ready: true,
    },
    "Nursing care": {
      label: "AI image: nurse kneeling beside an older woman in an armchair, residential bedroom, garden window",
      fill: "#EAF6CF",
      file: "heritage-nursing.webp",
      source: "ai",
      alt: "Illustrative concept of nursing care: a nurse kneels beside an older woman in an armchair by a large window, holding her hand, in a bedroom with a quilted bed, wildflowers and a view of a garden and pines.",
      ready: true,
    },
    "Garden courtyards": {
      label: "AI image: sheltered courtyard between modern wings, resident with a walker and a visitor, neighbor resting on a bench",
      fill: "#EAF6CF",
      file: "heritage-courtyard.webp",
      source: "ai",
      alt: "Illustrative concept of a sunny garden courtyard enclosed by a low modern residence, where an older woman with a walker strolls the curving path with a younger visitor and an older man rests on a bench beside raised beds of lavender, with pines, hills and the lake beyond.",
      ready: true,
    },
    "Shared clubhouses": {
      label: "AI image: clubhouse lounge and library, two women by the stone fireplace, two men playing cribbage",
      fill: "#FFE6CC",
      file: "heritage-clubhouse.webp",
      source: "ai",
      alt: "Illustrative concept of a tall clubhouse lounge and library with a stone fireplace, wood ceiling and a wall of glass to the hills and lake, where two older women talk and read in armchairs by the fire and two older men play cribbage at a table beside the bookshelves.",
      ready: true,
    },
    "Fitness for every age": {
      // Stock photo. Source and license still to record (docs/14, 8.3).
      label: "Licensed stock with people: older couple boxing with gloves and pads in a gym",
      fill: "#EAF6FD",
      file: "heritage-fitness.webp",
      source: "stock",
      alt: "An older woman in boxing gloves smiles as she spars with an older man holding training pads in a brick-walled gym.",
      ready: true,
    },
    Dining: {
      label: "AI image: bistro dining room, three older friends sharing salmon, grain salad and fruit by open glass doors",
      fill: "#FFF2B3",
      file: "heritage-dining.webp",
      source: "ai",
      alt: "Illustrative concept of a bright bistro dining room, where three older friends laugh over a lunch of salmon, grain salad, bread and fresh fruit beside glass doors open to lavender and the lake, while a server brings a plate to an older couple by the window.",
      ready: true,
    },
    "Activities and classes": {
      label: "AI image: watercolor class in a bright activity room, older adults painting, an instructor helping",
      fill: "#FFE1ED",
      file: "heritage-activities.webp",
      source: "ai",
      alt: "Illustrative concept of a watercolor class in a bright activity room with tall windows to the pines and hills, where an older woman with her walker beside her paints at an easel, a young instructor helps another student, and two older men smile over a finished painting.",
      ready: true,
    },
    "Pet-friendly homes": {
      // Stock photo, cropped from a 4000 × 6000 portrait. Source and license still to record (docs/14, 8.3).
      label: "Licensed stock with people: older couple on a porch with two dogs",
      fill: "#ECE7FC",
      file: "heritage-pets.webp",
      source: "stock",
      alt: "An older couple sitting on a porch with their two black dogs.",
      ready: true,
    },
  },
  // Apple Blossom Residence (Dec 18, 2026): Gemini, from
  // Claude outputs/image-prompts-apple-blossom-residence-2026-12-17.md, 1248 × 832; originals in
  // reference/plan-image-originals/. Not senior housing, so the people are of all ages.
  abr: {
    Townhomes: {
      label: "AI image: row of modern family townhomes on a landscaped lane, a father with his children on a bike and a scooter",
      fill: "#EFEAE5",
      file: "residence-townhomes.webp",
      source: "ai",
      alt: "Illustrative concept of a row of modern stone and charcoal family townhomes with balconies along a landscaped lane, where a father walks beside his daughter on a bicycle and her brother on a scooter, and a woman waves up to a neighbor on a balcony.",
      ready: true,
    },
    Apartments: {
      label: "AI image: four-storey apartment building beside a courtyard lawn, a young family on a picnic blanket",
      fill: "#EFEAE5",
      file: "residence-apartments.webp",
      source: "ai",
      alt: "Illustrative concept of a modern four-storey stone and glass apartment building with balconies, beside a courtyard lawn where a young family sits on a picnic blanket and two children play on a timber balance beam.",
      ready: true,
    },
    "Detached homes": {
      label: "AI image: private backyard of a single-storey modern home, a family playing ball with their dog",
      fill: "#EFEAE5",
      file: "residence-detached-homes.webp",
      source: "ai",
      alt: "Illustrative concept of the private backyard of a modern single-storey stone and glass home behind a slatted wood fence, where a mother and son kick a ball with their dog while the father sets the table on the covered terrace.",
      ready: true,
    },
    "Green buffers": {
      label: "AI image: gravel path through native grasses and pines, a jogger and a couple walking a dog",
      fill: "#EFEAE5",
      file: "residence-green-buffers.webp",
      source: "ai",
      alt: "Illustrative concept of a gravel path through native grasses, sage and pines, where a woman jogs and a couple walks a small dog, with low modern homes among the trees and the lake and hills beyond.",
      ready: true,
    },
  },
  // Harvest Crossing (Dec 18, 2026): Gemini, from
  // Claude outputs/image-prompts-harvest-crossing-2026-12-18.md, 1248 × 832; originals in
  // reference/plan-image-originals/. Homes for people who work in Chelan, so the people are working-age adults.
  harvest: {
    "Apartments near the village": {
      label: "AI image: three-storey apartment building on a walking path, a nurse walking home and a man wheeling a bicycle",
      fill: "#F2EADF",
      file: "harvest-apartments.webp",
      source: "ai",
      alt: "Illustrative concept of a modern three-storey stone and charcoal apartment building with small balconies along a walking path, where a nurse in scrubs walks home with a tote bag and a man wheels his bicycle with a bag of groceries, beside a trail through native grasses and pines.",
      ready: true,
    },
    Townhomes: {
      label: "AI image: row of two-storey townhomes on a planted lane, a man home from work and a neighbor watering her garden",
      fill: "#F2EADF",
      file: "harvest-townhomes.webp",
      source: "ai",
      alt: "Illustrative concept of a row of modern two-storey stone and charcoal townhomes with balconies on a planted lane, where a man home from work sets down his bag at the door as his partner greets him holding their toddler, and a neighbor waters her front garden, with pine-covered hills and the lake beyond.",
      ready: true,
    },
    "Live-work zone": {
      label: "AI image: two-storey live-work buildings with ground-floor studios, a potter and a designer at work",
      fill: "#F2EADF",
      file: "harvest-live-work.webp",
      source: "ai",
      alt: "Illustrative concept of modern two-storey live-work buildings on a quiet lane, with a potter at her wheel and a designer at his drafting table in glass-fronted ground-floor studios, homes with balconies above, and a woman carrying flowers into the next studio.",
      ready: true,
    },
  },
  // Orchard Preserve (Dec 18, 2026): Gemini, from
  // Claude outputs/image-prompts-orchard-preserve-2026-12-18.md, 1248 × 832; originals in
  // reference/plan-image-originals/. Open land for every generation, so the people range from children to seventies.
  preserve: {
    "Green space": {
      label: "AI image: open golden hillside with scattered pines, an older couple on a bench and a father and daughter flying a kite",
      fill: "#E3F1E8",
      file: "preserve-green-space.webp",
      source: "ai",
      alt: "Illustrative concept of open, golden hillside with sagebrush, yellow wildflowers and scattered ponderosa pines, where an older couple sits on a stone and wood bench and a father and daughter fly a kite beside a winding path that leads to a few modern stone-and-glass homes.",
      ready: true,
    },
    "Common areas": {
      label: "AI image: modern open-sided pavilion with a stone wall, three generations sharing a picnic and neighbors at the next table",
      fill: "#E3F1E8",
      file: "preserve-common-areas.webp",
      source: "ai",
      alt: "Illustrative concept of a modern open-sided pavilion with a flat wood-lined roof, slim steel posts and a stacked-stone wall among pines, where three generations of a family share a meal at one table and neighbors talk at the next, with golden hills and the lake beyond.",
      ready: true,
    },
    "Bike trails": {
      label: "AI image: paved trail winding across a golden hillside above the lake, a woman and her grandson cycling and a man walking his dog",
      fill: "#E3F1E8",
      file: "preserve-bike-trails.webp",
      source: "ai",
      alt: "Illustrative concept of a paved trail winding across a golden hillside with sagebrush and ponderosa pines, where a woman and her grandson ride bicycles and a man walks his dog, past a few modern homes above the lake.",
      ready: true,
    },
  },
  // Grand Orchard Hotel (Dec 18, 2026): Gemini, from
  // Claude outputs/image-prompts-grand-orchard-hotel-2026-12-18.md, 1248 × 832; originals in
  // reference/plan-image-originals/. The self-serve shop is a vending lounge with a hot-meal machine
  // (owner, Dec 18, 2026), the masterplan's "24 hour automated retail". People are shown using it; no robots.
  hotel: {
    "Hotel cottages": {
      label: "AI image: a family with a suitcase walking a path past small modern stone cottages with deep roof overhangs",
      fill: "#EEF8E8",
      file: "hotel-cottages.webp",
      source: "ai",
      alt: "Illustrative concept of small single-storey hotel cottages of pale stone and dark metal with flat, wood-lined roof overhangs and wood decks, where a mother with a rolling suitcase, a father and their young daughter walk a curving path through sagebrush and lavender, with golden pine-dotted hills behind.",
      ready: true,
    },
    "Event space": {
      label: "AI image: light-filled event hall at dusk with round tables, an older woman arranging flowers and two people setting up",
      fill: "#EEF8E8",
      file: "hotel-event-space.webp",
      source: "ai",
      alt: "Illustrative concept of an event hall at dusk with a wood ceiling, a stone wall and a tall glass wall facing a terrace and pine-dotted hills, where an older woman arranges lavender on round tables set with cream linen while a man and a young woman get the room ready.",
      ready: true,
    },
    "Self-serve shop": {
      label: "AI image: vending lounge with built-in machines, a father lifting a hot ramen bowl from a pickup window beside his son",
      fill: "#EEF8E8",
      file: "hotel-self-serve-shop.webp",
      source: "ai",
      alt: "Illustrative concept of a small self-serve room in the evening, with vending machines for drinks, snacks and travel items built into a wood surround on a stone wall, where a father lifts a steaming ramen bowl from a hot-meal machine's pickup window while his son holds a bottle of juice, beside a window counter looking out on a lit path.",
      ready: true,
    },
  },
  // Summit Recreation Park (Dec 4, 2026). AI images upscaled from 1264 × 848 (originals in
  // reference/plan-image-originals/, prefixed "summit-"), except the sports fields, a photo of the
  // existing fields whose source and license are still to record.
  summit: {
    "Seasonal rink": {
      label: "AI image pair: covered timber rink pavilion, roller skating in summer and ice skating in winter",
      fill: "#EAF6FD",
      dir: SUMMIT_DIR,
      source: "ai",
      ready: true,
      // The hero's photos show the ice rink (owner, Dec 18, 2026), then the summer roller rink (owner, Dec 19, 2026).
      single: "after",
      heroBoth: true,
      compare: {
        before: {
          file: "rink-summer.webp",
          label: "Summer · roller",
          alt: "Illustrative concept of the seasonal rink in summer: a girl roller skates across the open rink while a father helps his child with skates on a bench under a timber pavilion, with golden hills and the lake beyond.",
        },
        after: {
          file: "rink-winter.webp",
          label: "Winter · ice",
          alt: "Illustrative concept of the seasonal rink in winter: a couple ice skates on the frozen rink beside the snow-dusted timber pavilion, with snowy hills and the lake beyond.",
        },
      },
    },
    "Sports fields": {
      // Photo of the existing fields. Source and license still to record.
      label: "Photo: the existing baseball fields below the hills",
      fill: "#EAF6CF",
      dir: SUMMIT_DIR,
      file: "sports-fields.webp",
      source: "stock",
      alt: "The existing baseball fields on a spring afternoon, with covered dugouts and stands, under a wide blue sky and green hills.",
      ready: true,
    },
    "Children's discovery park": {
      label: "AI image: nature play area with timber climbing posts, boulders and a splash pad",
      fill: "#FFF2B3",
      dir: SUMMIT_DIR,
      file: "discovery-park.webp",
      source: "ai",
      alt: "Illustrative concept of the children's discovery park: a girl plays in the fountains of a stone splash pad while her mother watches from a timber bench, beside log climbing posts, boulders and a small play tower, with vineyards and hills behind.",
      ready: true,
    },
    "The pond": {
      label: "AI image: small pond with reeds and ducks, a bench on a gravel path, a timber pavilion",
      fill: "#EAF6FD",
      dir: SUMMIT_DIR,
      file: "pond.webp",
      source: "ai",
      alt: "Illustrative concept of the pond: an older couple sits on a bench on a gravel path by a still pond with reeds and ducks, with a small timber pavilion and pine-covered hills behind.",
      ready: true,
    },
    "Vineyard hiking trail": {
      label: "AI image: dirt trail between vineyard rows and a rail fence, lake view",
      fill: "#EAF6CF",
      dir: SUMMIT_DIR,
      file: "vineyard-trail.webp",
      source: "ai",
      alt: "Illustrative concept of the vineyard hiking trail: a hiker walks a dirt path between grapevines and a wooden rail fence with wildflowers, toward low timber buildings, with the lake and hills in the distance.",
      ready: true,
    },
  },
};

export function getPlaceImage(district: DistrictKey, placeName: string): PlaceImage | undefined {
  return placeImages[district]?.[placeName];
}

/**
 * The place's one picture, when it is ready: its `file`, or for a before/after pair the side named
 * in `single`. Undefined for a pair without `single`.
 */
export function singlePicture(image: PlaceImage | undefined): { src: string; alt: string } | undefined {
  if (!image?.ready) return undefined;
  const dir = image.dir ?? PLAN_IMAGE_DIR;
  const side = image.single && image.compare?.[image.single];
  if (side) return { src: `${dir}/${side.file}`, alt: side.alt };
  return image.file && image.alt ? { src: `${dir}/${image.file}`, alt: image.alt } : undefined;
}

/**
 * The place's pictures for the district hero: its one picture, and for a before/after pair with
 * `heroBoth`, the other side right after it. Empty when the picture is not ready.
 */
export function heroPictures(image: PlaceImage | undefined): { src: string; alt: string }[] {
  const first = singlePicture(image);
  if (!first) return [];
  if (!image?.heroBoth || !image.single || !image.compare) return [first];
  const other = image.compare[image.single === "after" ? "before" : "after"];
  return [first, { src: `${image.dir ?? PLAN_IMAGE_DIR}/${other.file}`, alt: other.alt }];
}

/**
 * One picture standing for a district, for the "Next district" card: the first of its hero photos
 * (`heroPlaces`), else the first of its places whose picture is ready. Before/after pairs are skipped
 * unless they name a `single` side.
 * Undefined when the district has no picture yet.
 */
export function districtCoverImage(
  district: DistrictKey,
  heroPlaces: string[],
  places: { name: string }[],
): { src: string } | undefined {
  for (const name of [...heroPlaces, ...places.map((p) => p.name)]) {
    const picture = singlePicture(getPlaceImage(district, name));
    if (picture) return { src: picture.src };
  }
  return undefined;
}

/**
 * The Plan's "A different kind of retirement" pillars (docs/14, 8.2, slots V1–V3). All three arrived
 * as AI images with people (owner decision to publish, Nov 13, 2026; see docs/09-open-items.md),
 * upscaled from 1264 × 848.
 */
export const visionImages = {
  home: {
    label: "AI image: single-storey cottage with a covered porch, an older couple at a small table, golden hills",
    fill: "#FFE6CC",
    file: "vision-home.webp",
    source: "ai",
    alt: "Illustrative concept of a single-storey cottage: an older couple laughs over coffee at a small table on the covered porch, with lavender and golden hills beyond.",
    ready: true,
  },
  care: {
    label: "AI image: older couple walking a level path toward a timber-and-stone building, benches, pines",
    fill: "#EAF6CF",
    file: "vision-care.webp",
    source: "ai",
    alt: "Illustrative concept of an older couple walking hand in hand along a level gravel path past benches toward a low timber-and-stone building, with pines and golden hills.",
    ready: true,
  },
  technology: {
    // Shows a robot with a face, which docs/14 §10 left out; the owner chose to publish it (Nov 13, 2026).
    label: "AI image: bright cottage living room, a resident with tea beside a care robot, a small shuttle outside",
    fill: "#EAF6FD",
    file: "vision-technology.webp",
    source: "ai",
    alt: "Illustrative concept of a bright cottage living room: an older woman with a cup of tea smiles at a helper robot, while a small shuttle waits outside the window.",
    ready: true,
  },
} satisfies Record<string, PlaceImage>;
