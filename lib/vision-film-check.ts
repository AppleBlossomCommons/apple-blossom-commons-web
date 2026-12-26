import filmData from "@/data/vision-film.json";
import { say, sentencesOf, VISION_OPENING } from "@/lib/developer-vision";
import { FILM } from "@/lib/vision-film";

/**
 * Stops the build if a line of the Home hero film isn't in Andy's Complete Developer Vision, whole
 * and word for word. Kept apart from lib/vision-film.ts, which runs in the browser, so the whole
 * document isn't sent to every visitor to Home; only the Home page, on the server, calls it.
 */
export function checkFilmWords() {
  const { blocks, headline, label, slogan, subhead } = VISION_OPENING;
  FILM.lines.forEach((line, i) => {
    const { from } = filmData.lines[i];
    if (from === "cover") {
      if (![headline, subhead, slogan].includes(line.text)) throw new Error(`vision-film.json: not on the cover: "${line.text}"`);
    } else if (from === "opening") {
      if (!blocks.some((b) => sentencesOf(b.text).includes(line.text))) throw new Error(`vision-film.json: not a sentence of the opening: "${line.text}"`);
    } else say(from, line.text);
  });
  if (FILM.sections[0].eyebrow !== label) throw new Error(`vision-film.json: the eyebrow is not the document's title: "${label}"`);
}
