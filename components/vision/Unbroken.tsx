import { Fragment } from "react";

/**
 * Text whose hyphenated words stay on one line ("technology-assisted", "community-oriented"), and
 * whose spaced hyphens never start one ("Chelan Wine Village - celebrating…"). Only where lines
 * break changes: every character of Andy's text stays as written, so copying and page search work.
 */
export function Unbroken({ children }: { children: string }) {
  return children.split(/(\S+ -(?= )|\S+-\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
