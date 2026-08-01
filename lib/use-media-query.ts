"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Subscribes to a media query as an external store.
 *
 * `useSyncExternalStore` rather than state-in-an-effect: a media query *is* an
 * external store, and this way the value is right on the first client render
 * instead of one render late.
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    // Server snapshot. Assume motion is allowed and no fine pointer exists,
    // then correct on hydration — the safe default in both cases.
    () => false,
  );
}

export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/** True on devices with a real hover-capable pointer, i.e. not touch. */
export function useFinePointer() {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}
