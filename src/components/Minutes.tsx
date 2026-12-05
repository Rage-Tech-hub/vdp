"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PLACES } from "@/data/vdp";
import { EASE, Eyebrow, Reveal, WordReveal } from "./ui";

const CENTER = 300;
const radius = (min: number) => 36 + min * 28.5;

function rangeStyle(value: number): CSSProperties {
  return {
    ["--range-pct" as string]: `${(value / 10) * 100}%`,
    ["--range-fill" as string]: "#FFFFFF",
    ["--range-track" as string]: "rgba(255,255,255,0.16)",
    ["--range-thumb" as string]: "#F7FAFC",
  };
}

export default function Minutes() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const [reach, setReach] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!inView || touched) return;
    const t = window.setTimeout(() => setReach(5), 900);
    return () => window.clearTimeout(t);
  }, [inView, touched]);

  const within = PLACES.filter((p) => p.minutes <= reach).sort((a, b) => a.minutes - b.minutes);

  return (
    <section id="minutes" className="relative overflow-hidden bg-ink py-24 md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pine/30 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-16 px-6 md:px-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow className="text-brass">The reach-o-meter</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.8rem)] leading-[1] text-bone">
            <WordReveal text="How far is *everything* from your front door?" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-bone/60">
              A neighbourhood of conviviality, with the essentials a few minutes away. Drag the dial to see
              what falls inside your radius — measured from our flagship Games Village estate.
            </p>
          </Reveal>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
            <div className="flex items-end justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-bone/50">Drive time</span>
              <span className="font-display text-5xl text-brass">
                {reach}
                <span className="ml-1 text-xl text-bone/50">min</span>
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={10}
              step={1}
              value={reach}
              onChange={(e) => {
                setTouched(true);
                setReach(Number(e.target.value));
              }}
              className="vdp-range mt-3"
              style={rangeStyle(reach)}
              aria-label="Minutes from the estate"
            />
            <div className="mt-4 min-h-[88px]">
              {within.length === 0 ? (
                <p className="text-sm text-bone/50">Slide the dial to see what&apos;s within reach.</p>
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {within.map((p) => (
                    <motion.li
                      key={p.id}
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="rounded-full border border-brass/40 bg-brass/10 px-4 py-2 text-sm text-bone"
                    >
                      <span className="mr-2 text-brass">{p.glyph}</span>
                      {p.label}
                      <span className="ml-2 text-xs text-bone/50">{p.minutes} min</span>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
            <div className="mt-2 text-xs text-bone/40">
              {within.length} of {PLACES.length} landmarks inside your radius
            </div>
          </div>
        </div>

        {/* Radar */}
        <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[640px]">
          <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden>
            {[3, 5, 7, 9].map((m, i) => (
              <motion.circle
                key={m}
                cx={CENTER}
                cy={CENTER}
                r={radius(m)}
                fill="none"
                stroke="rgba(248,244,234,0.12)"
                strokeDasharray="2 7"
                strokeWidth="1.4"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.15 + i * 0.12, duration: 1.2, ease: EASE }}
                style={{ transformOrigin: "300px 300px" }}
              />
            ))}
            <motion.circle
              cx={CENTER}
              cy={CENTER}
              fill="rgba(255,255,255,0.07)"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              initial={{ r: 0 }}
              animate={{ r: reach === 0 ? 0 : radius(reach) }}
              transition={{ duration: 0.9, ease: EASE }}
            />
          </svg>

          {/* sweep */}
          <motion.div
            className="absolute inset-[3%] rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, rgba(255,255,255,0) 0deg, rgba(255,255,255,0) 290deg, rgba(255,255,255,0.18) 360deg)",
              maskImage: "radial-gradient(circle, black 60%, transparent 100%)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />

          {/* minute labels */}
          {[3, 5, 7, 9].map((m) => (
            <span
              key={m}
              className="absolute -translate-x-1/2 text-[10px] font-semibold uppercase tracking-widest text-bone/35"
              style={{ left: "50%", top: `${((CENTER - radius(m)) / 600) * 100 - 2.4}%` }}
            >
              {m} min
            </span>
          ))}

          {/* places */}
          {PLACES.map((p, i) => {
            const rad = (p.angle * Math.PI) / 180;
            const x = CENTER + radius(p.minutes) * Math.cos(rad);
            const y = CENTER + radius(p.minutes) * Math.sin(rad);
            const on = p.minutes <= reach;
            return (
              <motion.div
                key={p.id}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
                style={{ left: `${(x / 600) * 100}%`, top: `${(y / 600) * 100}%` }}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.12, type: "spring", stiffness: 200, damping: 14 }}
              >
                <span
                  className={`relative flex h-9 w-9 items-center justify-center rounded-full border text-sm transition-all duration-500 md:h-11 md:w-11 ${
                    on ? "scale-110 border-brass bg-brass text-ink" : "border-white/25 bg-ink/80 text-bone/60"
                  }`}
                >
                  {on && <span className="animate-vdp-pulse absolute inset-0 rounded-full border border-brass" />}
                  {p.glyph}
                </span>
                <span
                  className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide transition-colors duration-500 md:text-xs ${
                    on ? "bg-ink/80 text-bone" : "text-bone/40"
                  }`}
                >
                  {p.label}
                </span>
              </motion.div>
            );
          })}

          {/* the villa */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="animate-vdp-pulse absolute inset-0 rounded-full bg-brass/60" />
            <span className="relative flex h-16 w-16 flex-col items-center justify-center gap-0.5 overflow-hidden rounded-full bg-bone text-ink shadow-[0_0_60px_rgba(255,255,255,0.35)]">
              {/* Official V monogram, cropped out of the full lockup */}
              <span className="block h-9 w-[22px] overflow-hidden">
                <img
                  src="/brand/logo-white.png"
                  alt=""
                  width={1625}
                  height={402}
                  className="h-9 w-auto max-w-none"
                  style={{ filter: "invert(1)" }}
                />
              </span>
              <span className="text-[7px] font-bold uppercase tracking-widest">You</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
