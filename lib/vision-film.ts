import keyFactData from "@/data/key-facts.json";
import filmData from "@/data/vision-film.json";

/**
 * The Home hero film's words (data/vision-film.json), ready to show: figures filled in from the
 * data files (CLAUDE.md rule 4), and each section's span of lines and seconds worked out once.
 */
export type FilmPhrase = { text: string; at: number };
export type FilmLine = {
  section: number;
  start: number;
  /** The whole line as one sentence (the phrases joined, for a line that has them). */
  text: string;
  /** For a line whose parts appear one at a time; otherwise empty. */
  phrases: FilmPhrase[];
  /** A picture shown with the line (components/home/FilmPhotos.tsx), or null. */
  photo: string | null;
  /** Words or phrases of the line shown in yellow (FilmText), each found in the line as written. */
  highlight: string[];
};
export type FilmSection = {
  id: string;
  label: string;
  /** What shows above the section's lines: its label, or a longer title of its own. */
  eyebrow: string;
  /** Index of its first line, and one past its last. */
  first: number;
  end: number;
  /** When it starts and ends on the film's clock, in seconds. */
  from: number;
  to: number;
};

const fill = (text: string) => text.replaceAll("{siteAcres}", String(keyFactData.siteAcres.value));

const sectionIndex = new Map(filmData.sections.map((s, i) => [s.id, i]));

const lines: FilmLine[] = filmData.lines.map((l) => {
  const section = sectionIndex.get(l.section);
  if (section === undefined) throw new Error(`vision-film.json: unknown section "${l.section}"`);
  const phrases = ("phrases" in l && l.phrases ? l.phrases : []).map((p) => ({ text: fill(p.text), at: p.at }));
  const text = "text" in l && l.text ? fill(l.text) : phrases.map((p) => p.text).join(" ");
  const photo = "photo" in l && l.photo ? l.photo : null;
  const highlight = "highlight" in l && l.highlight ? l.highlight : [];
  const missing = highlight.find((h) => !text.includes(h));
  if (missing) throw new Error(`vision-film.json: "${missing}" is not in the line "${text}"`);
  return { section, start: l.start, text, phrases, photo, highlight };
});

const sections: FilmSection[] = filmData.sections.map((s, i) => {
  const first = lines.findIndex((l) => l.section === i);
  const end = lines.findLastIndex((l) => l.section === i) + 1;
  return {
    id: s.id,
    label: s.label,
    eyebrow: "eyebrow" in s && s.eyebrow ? s.eyebrow : s.label,
    first,
    end,
    from: lines[first].start,
    to: end < lines.length ? lines[end].start : filmData.length,
  };
});

export const FILM = { title: filmData.title, length: filmData.length, lines, sections };

/** The line on screen at a moment of the film. */
export function lineAt(t: number) {
  let i = 0;
  while (i + 1 < lines.length && t >= lines[i + 1].start) i++;
  return i;
}

/** How many of a line's phrases are showing at a moment of the film (all of them once it's over). */
export function phrasesAt(line: number, t: number) {
  const l = lines[line];
  return l.phrases.filter((p) => t >= l.start + p.at).length;
}
