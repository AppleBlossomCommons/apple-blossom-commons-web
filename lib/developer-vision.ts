import visionData from "@/data/developer-vision.json";
import keyFactData from "@/data/key-facts.json";

/**
 * Andy's "Complete Developer Vision" (data/developer-vision.json), the exact language for the Our
 * Vision page (owner, Dec 22, 2026), ready to show: the acreage filled in from data/key-facts.json
 * (CLAUDE.md rule 4), and every pulled quote checked against its section when the site builds.
 */
export type VisionBlock = { text: string; kind?: "subhead" | "caption" };
export type FrameworkRow = { id: string; name: string; detail: string };

const fill = (text: string) => text.replaceAll("{siteAcres}", String(keyFactData.siteAcres.value));
const fillBlocks = (blocks: { text: string; kind?: string }[]) => blocks.map((b) => ({ ...b, text: fill(b.text) }) as VisionBlock);

const { opening, framework } = visionData;

export const VISION_OPENING = {
  ...opening,
  headline: fill(opening.headline),
  blocks: fillBlocks(opening.blocks),
};

export const VISION_FRAMEWORK = {
  ...framework,
  rows: framework.rows.map((r): FrameworkRow => ({ ...r, name: fill(r.name), detail: fill(r.detail) })),
};

/** One row of the framework, by id. */
export function frameworkRow(id: string): FrameworkRow {
  const row = VISION_FRAMEWORK.rows.find((r) => r.id === id);
  if (!row) throw new Error(`developer-vision.json: unknown framework row "${id}"`);
  return row;
}

/** A line quoted from a set of blocks; the build fails if it isn't there word for word. */
export function quoteFrom(blocks: VisionBlock[], line: string): string {
  if (!blocks.some((b) => b.text.includes(line))) throw new Error(`developer-vision.json: not word for word: "${line}"`);
  return line;
}

export type VisionSection = { id: string; title: string; blocks: VisionBlock[] };

const sections = new Map<string, VisionSection>(
  visionData.sections.map((s) => [s.id, { id: s.id, title: s.title, blocks: fillBlocks(s.blocks) }]),
);

/** One of the document's headed sections, by id. */
export function visionSection(id: string): VisionSection {
  const s = sections.get(id);
  if (!s) throw new Error(`developer-vision.json: unknown section "${id}"`);
  return s;
}

/** A text split into its sentences, so each can sit on its own without changing a word. */
export function sentencesOf(text: string): string[] {
  return text.split(/(?<=[.?!]) +/);
}

/**
 * One or more whole sentences from a section. The build fails unless they are there word for word
 * and complete (owner, Dec 22, 2026: only the document's text, never paraphrased or shortened).
 */
export function say(id: string, text: string): string {
  const wanted = sentencesOf(text);
  const found = visionSection(id).blocks.some((b) => {
    const all = sentencesOf(b.text);
    return all.some((_, i) => wanted.every((w, k) => all[i + k] === w));
  });
  if (!found) throw new Error(`developer-vision.json: not whole sentences of "${id}": "${text}"`);
  return text;
}

/** Where whole sentences sit in their section, so lines shown together keep the document's order. */
export function placeOf(id: string, text: string): number {
  return visionSection(id).blocks.map((b) => b.text).join("\n").indexOf(say(id, text));
}

/** A phrase from a section, for list items and labels; the build fails if it isn't there. */
export function phrase(id: string, text: string): string {
  return quoteFrom(visionSection(id).blocks, text);
}

/** The whole sentence of a section that contains some words (for one that carries a figure). */
export function sentenceWith(id: string, words: string): string {
  const s = visionSection(id).blocks.flatMap((b) => sentencesOf(b.text)).find((t) => t.includes(words));
  if (!s) throw new Error(`developer-vision.json: no sentence with "${words}" in "${id}"`);
  return s;
}

/** The items of a sentence that lists things with semicolons ("…: a; b; and c."), after `start`. */
export function listAfter(id: string, start: string): string[] {
  const sentence = visionSection(id).blocks.flatMap((b) => sentencesOf(b.text)).find((t) => t.startsWith(start) && t.includes(";"));
  if (!sentence) throw new Error(`developer-vision.json: no list after "${start}" in "${id}"`);
  return sentence
    .slice(start.length)
    .replace(/\.$/, "")
    .split(";")
    .map((item) => phrase(id, item.trim().replace(/^and /, "")));
}

/**
 * The page's chapters, for the chapter list, in the document's own order (owner, Dec 22, 2026). Each
 * label is a phrase from the document: a heading in the chapter it opens, or for the first chapter
 * his "Our vision for Apple Blossom Commons". The ids stayed, so Home's links and old links still
 * land in the right place; "community-living" is new.
 */
export const VISION_CHAPTERS = [
  { id: "the-vision", label: "Our vision", from: "Our vision for Apple Blossom Commons" },
  { id: "why-chelan", label: "Possibilities of Chelan", from: "discovering-chelan" },
  { id: "what-is-planned", label: "Master planning", from: "master-planning" },
  { id: "who-is-it-for", label: "Aging in place", from: "aging-in-place" },
  { id: "a-day-in-the-life", label: "Imagine a day", from: "imagine-a-day" },
  { id: "community-living", label: "A complete community", from: "complete-community" },
  { id: "how-will-it-grow", label: "Responsible development", from: "land-stewardship" },
  { id: "our-legacy", label: "A legacy", from: "legacy" },
].map(({ id, label, from }) => {
  const heading = sections.get(from)?.title ?? from;
  if (!heading.toLowerCase().includes(label.toLowerCase())) throw new Error(`"${label}" is not in the heading "${heading}"`);
  return { id, label };
});
