"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";
import { useHydrated } from "@/lib/hooks";

/**
 * The 3D engine is heavy and client-only. Mounting it *after* hydration (and
 * only then) means the server and the first client render produce identical
 * markup — the photo fallback — so there is no hydration mismatch, and
 * three.js never lands in the server bundle or the initial paint.
 */
const VillaScene = dynamic(() => import("./VillaScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

/** Shown while the 3D engine loads, or when WebGL is unavailable. */
function SceneFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/properties/estate-streetscape.jpg"
        alt="A modern Villas De Paradis residence at dusk"
        className="animate-kenburns h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
    </div>
  );
}

class SceneBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return <SceneFallback />;
    return this.props.children;
  }
}

export default function SceneLoader({ active }: { active: boolean }) {
  const hydrated = useHydrated();

  return (
    <SceneBoundary>
      {hydrated ? <VillaScene active={active} /> : <SceneFallback />}
    </SceneBoundary>
  );
}
