"use client";

import { useState } from "react";
import { buttonClass } from "@/components/site/buttons";

/**
 * Opens every "Read the full section" on Our Vision at once, for someone reading the whole document,
 * and closes them again (labels ours). The sections stay native <details>, so each still opens alone.
 */
export function ShowAllText() {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    const next = !open;
    document.querySelectorAll<HTMLDetailsElement>("details[data-vision-text]").forEach((d) => {
      d.open = next;
    });
    setOpen(next);
  };
  return (
    <button type="button" aria-pressed={open} onClick={toggle} className={buttonClass("primary", "md")}>
      Show the full text
    </button>
  );
}
