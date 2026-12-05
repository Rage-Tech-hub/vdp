"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * True once the component has hydrated on the client. Unlike a
 * `useState(false) + useEffect(() => setState(true))` flag, this never calls
 * setState inside an effect, so it cannot trigger a cascading render — and it
 * matches the server output exactly during hydration.
 */
export function useHydrated(): boolean {
  const clientSnapshot = useCallback(() => true, []);
  const serverSnapshot = useCallback(() => false, []);
  return useSyncExternalStore(noopSubscribe, clientSnapshot, serverSnapshot);
}

/**
 * Reactive media query. Returns false on the server and before hydration.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (typeof window === "undefined") return () => {};
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );
  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);
  const serverSnapshot = useCallback(() => false, []);
  return useSyncExternalStore(subscribe, getSnapshot, serverSnapshot);
}
