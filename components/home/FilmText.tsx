import { Fragment } from "react";

/**
 * Text from the hero film with its keywords in yellow (Andy's request, Dec 14, 2026; "highlight" in
 * data/vision-film.json). The yellow is --film-yellow, made for the hero's dark fade only.
 * `on` false shows the text plain (`?hero-highlights=off`).
 */
export function FilmText({ text, highlight, on = true }: { text: string; highlight: string[]; on?: boolean }) {
  if (!on || highlight.length === 0) return text;
  // Longest first, so "Beauty and dignity" wins over a shorter phrase inside it.
  const escaped = [...highlight].sort((a, b) => b.length - a.length).map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`));
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="text-film-yellow">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
