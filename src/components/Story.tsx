"use client";

import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import SceneLoader from "./scene/SceneLoader";
import { sceneStore } from "@/lib/scene-store";
import { useBooking } from "./BookingContext";
import { scrollToId } from "./SmoothScroll";
import { Arrow, Button, Eyebrow, WordReveal } from "./ui";
import { PLACES } from "@/data/vdp";

type Side = "left" | "right" | "center";

function Chapter({
  progress,
  from,
  to,
  side,
  first = false,
  children,
}: {
  progress: MotionValue<number>;
  from: number;
  to: number;
  side: Side;
  first?: boolean;
  children: ReactNode;
}) {
  // Motion maps these input ranges straight onto WAAPI keyframe `offset`s, so
  // they must stay inside [0, 1] and never decrease — Chrome rejects a
  // negative offset outright, which takes the whole app down with it.
  const a = first ? 0 : Math.max(0.001, from - 0.04);
  const b = first ? 0.001 : from + 0.04;
  const opacity = useTransform(progress, [a, b, to - 0.045, to], first ? [1, 1, 1, 0] : [0, 1, 1, 0]);
  const y = useTransform(progress, [a, b, to - 0.045, to], first ? [0, 0, 0, -70] : [70, 0, 0, -70]);
  const pointerEvents = useTransform(opacity, (v) => (v > 0.45 ? "auto" : "none"));

  const justify =
    side === "left" ? "md:justify-start" : side === "right" ? "md:justify-end" : "md:justify-center";
  // A real scrim rather than token gradients: the copy sits over a
  // photographic 3D scene, so it needs a guaranteed dark field behind it at
  // every scroll position and viewport — not a 30% mid-stop.
  const sideScrim =
    side === "left"
      ? "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.86) 24%, rgba(0,0,0,0.55) 48%, rgba(0,0,0,0) 76%)"
      : side === "right"
        ? "linear-gradient(to left, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.86) 24%, rgba(0,0,0,0.55) 48%, rgba(0,0,0,0) 76%)"
        : "radial-gradient(ellipse 72% 62% at 50% 52%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.62) 46%, rgba(0,0,0,0) 78%)";

  return (
    <motion.div
      style={{ opacity, pointerEvents }}
      className="absolute inset-0 flex items-end px-6 pb-24 md:items-center md:px-14 md:pb-0 lg:px-24"
    >
      {/* Base: darkens toward the bottom (mobile copy sits low) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 32%, rgba(0,0,0,0) 68%)",
        }}
      />
      {/* Side: gives the desktop copy column its own dark field */}
      <div className="absolute inset-0 hidden md:block" style={{ backgroundImage: sideScrim }} />
      <motion.div style={{ y }} className={`relative flex w-full ${justify}`}>
        <div className={side === "center" ? "mx-auto max-w-3xl text-center" : "max-w-xl"}>{children}</div>
      </motion.div>
    </motion.div>
  );
}

function Dot({ progress, at, label }: { progress: MotionValue<number>; at: number; label: string }) {
  // Offsets must be non-negative and non-decreasing (see Chapter).
  const lo = Math.max(0.001, at - 0.14);
  const opacity = useTransform(progress, [lo, at, Math.min(1, at + 0.14)], [0.4, 1, 0.4]);
  const scale = useTransform(progress, [lo, at, Math.min(1, at + 0.14)], [1, 1.8, 1]);
  return (
    <div className="flex items-center justify-end gap-3">
      <motion.span style={{ opacity }} className="hidden text-[10px] font-semibold uppercase tracking-[0.25em] text-bone xl:block">
        {label}
      </motion.span>
      <motion.span style={{ opacity, scale }} className="block h-1.5 w-1.5 rounded-full bg-brass" />
    </div>
  );
}

function formatClock(min: number) {
  const m = Math.round(min);
  const h = Math.floor(m / 60) % 24;
  const mm = m % 60;
  return `${h.toString().padStart(2, "0")}:${mm.toString().padStart(2, "0")}`;
}

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const inView = useInView(ref, { margin: "400px 0px 400px 0px" });
  const [go, setGo] = useState(false);
  const { book } = useBooking();

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    sceneStore.progress = v;
  });

  useEffect(() => {
    sceneStore.progress = scrollYProgress.get();
    let raf = 0;
    const tick = () => {
      if (sceneStore.ready) setGo(true);
      else raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [scrollYProgress]);

  const clockMin = useTransform(
    scrollYProgress,
    [0, 0.17, 0.3, 0.45, 0.68, 1],
    [350, 420, 720, 870, 1100, 1320],
  );
  const clock = useTransform(clockMin, formatClock);
  const phase = useTransform(scrollYProgress, (p): string =>
    p < 0.2 ? "Dawn" : p < 0.56 ? "Daylight" : p < 0.76 ? "Sunset" : "Night",
  );
  const cue = useTransform(scrollYProgress, [0, 0.04], [1, 0]);
  const fadeToInk = useTransform(scrollYProgress, [0.9, 1], [0, 1]);
  const rail = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} id="top" className="relative h-[640vh]" aria-label="Villas De Paradis scroll tour">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-ink">
        <div className="absolute inset-0">
          <SceneLoader active={inView} />
        </div>

        {/* Chapter 0 — hero */}
        <Chapter progress={scrollYProgress} from={0} to={0.2} side="left" first>
          <Eyebrow className="text-brass-soft">Villas De Paradis · Abuja</Eyebrow>
          <h1 className="mt-6 font-display text-[clamp(2.7rem,6.2vw,6rem)] leading-[0.98] text-bone">
            <WordReveal
              text="You don't have to be the *President* to live in a *villa.*"
              go={go}
              delay={0.2}
            />
          </h1>
          <motion.p
            className="mt-7 max-w-md text-base leading-relaxed text-bone/90 md:text-lg"
            initial={{ opacity: 0, y: 24 }}
            animate={go ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            World-class homes in Abuja&apos;s finest districts — at{" "}
            <span className="text-brass-soft">30% below the prevailing market rate</span>, payable over 12–18 months.
          </motion.p>
          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 24 }}
            animate={go ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.35, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Button size="lg" onClick={() => book()}>
              Book a private inspection <Arrow />
            </Button>
            <Button size="lg" variant="ghost" onClick={() => scrollToId("match")}>
              Find my villa
            </Button>
          </motion.div>
        </Chapter>

        {/* Chapter 1 — built to last */}
        <Chapter progress={scrollYProgress} from={0.22} to={0.45} side="right">
          <Eyebrow className="text-brass-soft">01 — Built to last</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02] text-bone">
            Floor by floor, engineered to outlast the hype.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-bone/90 md:text-lg">
            Premium materials. Skilled architects and builders. A home you never have to
            keep paying to repair — which is why ours are selling out fast.
          </p>
          <div className="mt-8 flex gap-10">
            <div>
              <div className="font-display text-4xl text-brass">1,500+</div>
              <div className="mt-1 text-xs uppercase tracking-[0.2em] text-bone/60">Homes delivered</div>
            </div>
            <div>
              <div className="font-display text-4xl text-brass">500+</div>
              <div className="mt-1 text-xs uppercase tracking-[0.2em] text-bone/60">Units available</div>
            </div>
          </div>
        </Chapter>

        {/* Chapter 2 — pay your way */}
        <Chapter progress={scrollYProgress} from={0.48} to={0.7} side="left">
          <Eyebrow className="text-brass-soft">02 — Pay your way</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02] text-bone">
            A lower entry. A balance spread over <span className="italic text-brass">18 months.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-bone/90 md:text-lg">
            Make a reduced initial deposit, then settle the rest in comfortable instalments —
            or save more when you buy three units.
          </p>
          <div className="mt-8">
            <Button variant="ghost" size="lg" onClick={() => scrollToId("plan")}>
              Build my payment plan <Arrow />
            </Button>
          </div>
        </Chapter>

        {/* Chapter 3 — life within minutes */}
        <Chapter progress={scrollYProgress} from={0.73} to={0.97} side="center">
          <Eyebrow className="justify-center text-brass-soft">03 — Life within minutes</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4.6rem)] leading-[1.02] text-bone">
            Everything you need is <span className="italic text-brass">minutes</span> away.
          </h2>
          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {PLACES.slice()
              .sort((a, b) => a.minutes - b.minutes)
              .map((p) => (
                <span
                  key={p.id}
                  className="rounded-full border border-white/20 bg-ink/40 px-4 py-2 text-xs font-medium tracking-wide text-bone backdrop-blur-md"
                >
                  <span className="text-brass">{p.minutes} min</span> · {p.label}
                </span>
              ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Button size="lg" onClick={() => book()}>
              Reserve my inspection <Arrow />
            </Button>
          </div>
        </Chapter>

        {/* HUD */}
        <div className="pointer-events-none absolute bottom-6 left-6 hidden items-center gap-4 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-bone/85 backdrop-blur-md md:flex md:left-14 lg:left-24">
          <span className="h-px w-8 bg-bone/40" />
          <motion.span>{phase}</motion.span>
          <motion.span className="tabular-nums text-brass-soft">{clock}</motion.span>
          <span className="text-bone/40">Games Village · Abuja</span>
        </div>

        <div className="pointer-events-none absolute right-5 top-1/2 flex -translate-y-1/2 flex-col items-end gap-5 md:right-8">
          <Dot progress={scrollYProgress} at={0.08} label="Welcome" />
          <Dot progress={scrollYProgress} at={0.33} label="Built to last" />
          <Dot progress={scrollYProgress} at={0.59} label="Pay your way" />
          <Dot progress={scrollYProgress} at={0.85} label="Minutes away" />
        </div>

        <motion.div
          style={{ scaleY: rail }}
          className="pointer-events-none absolute right-0 top-0 h-full w-[2px] origin-top bg-brass/70"
        />

        <motion.div
          style={{ opacity: cue }}
          className="pointer-events-none absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 rounded-full border border-white/10 bg-black/45 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-bone/85 backdrop-blur-md"
        >
          Scroll to explore
          <span className="relative h-10 w-px overflow-hidden bg-white/20">
            <motion.span
              className="absolute inset-x-0 top-0 h-4 bg-brass"
              animate={{ y: [-16, 40] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.div>

        <motion.div style={{ opacity: fadeToInk }} className="pointer-events-none absolute inset-0 bg-ink" />
      </div>
    </section>
  );
}
