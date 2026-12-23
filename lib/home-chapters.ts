import chapterData from "@/data/home-chapters.json";
import keyFactData from "@/data/key-facts.json";
import narrativeData from "@/data/vision-narrative.json";
import { say } from "@/lib/developer-vision";

/**
 * Home's seven chapters (data/home-chapters.json) and the Vision Narrative text they show
 * (data/vision-narrative.json), ready to use: figures filled in from the data files (CLAUDE.md
 * rule 4), and every id and paragraph number checked when the site builds.
 */
export type NarrativeChapter = { id: string; number: number; title: string; paragraphs: string[] };
export type ChapterPart = {
  chapter: NarrativeChapter;
  /** Paragraphs shown before "Read the full chapter" (all of them show once it's open). */
  lead: number[];
  /** The Vision Book line that closes it, or null. */
  closing: string | null;
};
export type HomeChapter = {
  id: string;
  label: string;
  parts: ChapterPart[];
  /**
   * The chapter's answer to its own question, for Home's "The vision in brief" list: whole
   * sentences of Andy's Complete Developer Vision, word for word (the build checks them).
   */
  answer: string | null;
};

const fill = (text: string) => text.replaceAll("{siteAcres}", String(keyFactData.siteAcres.value));

const narrative = new Map<string, NarrativeChapter>(
  narrativeData.chapters.map((c) => [c.id, { id: c.id, number: c.number, title: c.title, paragraphs: c.paragraphs.map(fill) }]),
);

/** The JSON's shape. TypeScript can't infer it from the file: its chapters differ in which keys they have. */
type RawPart = { narrative: string; lead?: number[]; closing?: { text: string; page: string } };
type RawAnswer = { text: string; vision: string };
type RawChapter = { id: string; label: string; parts?: RawPart[]; answer?: RawAnswer };

export const HOME_CHAPTERS: HomeChapter[] = (chapterData.chapters as RawChapter[]).map((c) => ({
  id: c.id,
  label: c.label,
  answer: c.answer ? say(c.answer.vision, c.answer.text) : null,
  parts: (c.parts ?? []).map((p) => {
    const chapter = narrative.get(p.narrative);
    if (!chapter) throw new Error(`home-chapters.json: unknown narrative chapter "${p.narrative}"`);
    const lead = p.lead ?? [];
    if (lead.some((n) => n < 0 || n >= chapter.paragraphs.length)) {
      throw new Error(`home-chapters.json: "${p.narrative}" has no paragraph ${lead.join(", ")}`);
    }
    return { chapter, lead, closing: p.closing?.text ?? null };
  }),
}));

/** One of Home's chapters, by id. */
export function homeChapter(id: string): HomeChapter {
  const c = HOME_CHAPTERS.find((ch) => ch.id === id);
  if (!c) throw new Error(`home-chapters.json: unknown chapter "${id}"`);
  return c;
}

/** A Narrative chapter as one of a Home chapter's parts, by the Narrative chapter's id. */
export function chapterPart(chapterId: string, narrativeId: string): ChapterPart {
  const p = homeChapter(chapterId).parts.find((part) => part.chapter.id === narrativeId);
  if (!p) throw new Error(`home-chapters.json: chapter "${chapterId}" has no part "${narrativeId}"`);
  return p;
}

/** A whole Narrative chapter with some paragraphs in view, for a page outside Home's chapters (district pages). */
export function narrativePart(narrativeId: string, lead: number[]): ChapterPart {
  const chapter = narrative.get(narrativeId);
  if (!chapter) throw new Error(`vision-narrative.json: unknown chapter "${narrativeId}"`);
  return { chapter, lead, closing: null };
}

/** The Our Vision page, where the chapters are told in full (since Dec 14, 2026; Home keeps a summary). */
export const VISION_PAGE = "/vision";

/** A chapter's address on the Our Vision page. */
export function chapterHref(id: string) {
  return `${VISION_PAGE}#${id}`;
}
