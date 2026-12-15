/** Page container: the desktop frame (--frame-gutter in globals.css), with tighter sides on phones. */
export const container = "w-full px-4 sm:px-6 lg:px-(--frame-gutter)";

/** Small uppercase label above section headings ("ABOUT US"). Body font, bold, so it holds up at this size. */
export const eyebrow = "text-[0.75rem] font-bold uppercase tracking-[0.08em] text-muted sm:text-[0.8125rem]";

/**
 * The chapter label on Home and Our Vision ("Why Chelan?"; no numbers since Dec 15, 2026, owner). Bigger and in lake blue since
 * Dec 14, 2026, at Andy's request (he suggested blue or yellow; yellow text fails contrast,
 * docs/04 rule 7). lake-deep measures 5.2:1 on linen and 4.7:1 on sand.
 */
export const chapterEyebrow = "text-[1.0625rem] font-bold uppercase tracking-[0.06em] text-lake-deep sm:text-[1.25rem]";
