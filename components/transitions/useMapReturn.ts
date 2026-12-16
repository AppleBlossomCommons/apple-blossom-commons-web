"use client";

import { type RefObject, useCallback, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { type DistrictRef, useSiteTransition } from "./SiteTransition";

/**
 * For the map on MAP_PAGE: when a district page's "Back to the map" (or the browser's Back) brings
 * the reader here, put the map in view before the first paint and close the circle onto it.
 * `onReturn` gets the district being left, so the map can show it chosen.
 */
export function useMapReturn(target: RefObject<HTMLElement | null>, onReturn?: (district: DistrictRef) => void) {
  const transition = useSiteTransition();
  const subscribe = useCallback((onChange: () => void) => transition?.subscribeReturn(onChange) ?? (() => {}), [transition]);
  const ret = useSyncExternalStore(subscribe, () => transition?.peekReturn() ?? null, () => null);
  const handled = useRef<object | null>(null);

  useLayoutEffect(() => {
    if (!ret || !transition || handled.current === ret) return;
    handled.current = ret;
    onReturn?.(ret);
    const center = () => {
      const el = target.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const top = window.scrollY + r.top - Math.max(80, (window.innerHeight - r.height) / 2);
      window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
    };
    center();
    // A frame later, in case the browser's scroll restoration on Back moved the page.
    requestAnimationFrame(() => {
      center();
      const r = target.current?.getBoundingClientRect();
      transition.closeOnMap(r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : { x: window.innerWidth / 2, y: window.innerHeight / 2 });
    });
  }, [ret, transition, target, onReturn]);
}
