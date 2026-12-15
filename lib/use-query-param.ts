"use client";

import { useSyncExternalStore } from "react";

/**
 * A query parameter of the page's address (`?hero-photos=off`), for experiments compared on the
 * real site. null on the server and during hydration's first render, so pass a default that suits it.
 */
export function useQueryParam(name: string): string | null {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("popstate", onChange);
      return () => window.removeEventListener("popstate", onChange);
    },
    () => new URLSearchParams(window.location.search).get(name),
    () => null,
  );
}
