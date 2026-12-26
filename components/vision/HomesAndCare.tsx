"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

export type HomeOrCare = {
  /** The item's words, from the document's sentence. */
  name: string;
  photo: StaticImageData;
  alt: string;
  /** Which part of the photo stays in view when the frame crops it (Tailwind object-position class). */
  focus?: string;
};

/**
 * The ten kinds of homes and care Andy's sentence lists, as one large photo and the list beside it
 * (owner, Dec 22, 2026). It replaced ten small photos in a grid. A list and not a carousel, so the
 * whole range stays in view: that range is the sentence's point. Pointing at, tapping or tabbing to
 * a name shows its photo, like the district map's list higher on the page. Nothing moves by itself.
 *
 * On phones and tablets the photo sits above the list and stays in view while the list scrolls by,
 * so a tap on the last name still shows its photo. Its height is capped for phones held sideways,
 * and the names keep clear of it when tabbing back up (scroll-mt).
 *
 * Only the first photo loads with the page; the rest load when someone reaches for the list.
 */
export function HomesAndCare({ labelledBy, items }: { labelledBy: string; items: HomeOrCare[] }) {
  const [active, setActive] = useState(0);
  const [reached, setReached] = useState(false);

  return (
    <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="sticky top-[calc(72px+var(--page-sticky))] z-10 aspect-[3/2] max-h-[45svh] w-full self-start overflow-hidden rounded-[clamp(16px,1.6vw,24px)] bg-line lg:relative lg:top-auto lg:z-auto lg:aspect-auto lg:h-full lg:max-h-none lg:min-h-[480px]">
        {items.map((item, i) =>
          i === active || i === 0 || reached ? (
            <Image
              key={item.name}
              src={item.photo}
              alt={i === active ? item.alt : ""}
              aria-hidden={i === active ? undefined : true}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 52vw, 100vw"
              className={`object-cover transition-opacity duration-300 ease-out ${item.focus ?? "object-center"} ${i === active ? "opacity-100" : "opacity-0"}`}
            />
          ) : null,
        )}
      </div>
      <ol
        aria-labelledby={labelledBy}
        onPointerEnter={() => setReached(true)}
        onFocus={() => setReached(true)}
        className="flex flex-col justify-between"
      >
        {items.map((item, i) => (
          <li key={item.name}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className={`flex min-h-12 w-full scroll-mt-[46svh] cursor-pointer lg:scroll-mt-0 items-center rounded-chip px-4 py-2 text-left text-lg font-bold leading-snug transition-colors duration-150 xl:text-xl xl:leading-snug ${
                i === active ? "bg-linen" : ""
              }`}
            >
              <span className="first-letter:uppercase">{item.name}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
