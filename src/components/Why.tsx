"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { REASONS } from "@/data/vdp";
import { useBooking } from "./BookingContext";
import { Arrow, Button, Eyebrow, Reveal, WordReveal } from "./ui";

function StackCard({
  reason,
  i,
  n,
  progress,
}: {
  reason: (typeof REASONS)[number];
  i: number;
  n: number;
  progress: MotionValue<number>;
}) {
  const target = 1 - (n - 1 - i) * 0.035;
  const scale = useTransform(progress, [i / n, 1], [1, target]);
  const dim = useTransform(progress, [i / n, Math.min(1, (i + 1.4) / n)], [0, 0.55]);

  return (
    <motion.div
      style={{ scale, top: `calc(7rem + ${i * 1.1}rem)` }}
      className="sticky mb-6 origin-top"
    >
      <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-pine via-moss to-forest p-7 md:min-h-[400px] md:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brass/10 blur-3xl" />
        <div className="relative flex items-start justify-between">
          <span className="font-display text-xl text-brass">0{i + 1}</span>
          <div className="text-right">
            <div className="font-display text-6xl leading-none text-bone md:text-8xl">{reason.stat}</div>
            <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-bone/50">
              {reason.statLabel}
            </div>
          </div>
        </div>
        <div className="relative">
          <h3 className="font-display text-3xl text-bone md:text-5xl">{reason.title}</h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-bone/65">{reason.body}</p>
        </div>
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink" />
      </div>
    </motion.div>
  );
}

export default function Why() {
  const ref = useRef<HTMLDivElement>(null);
  const { book } = useBooking();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section className="relative bg-forest py-24 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow className="text-brass">Why Villas De Paradis</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.8rem)] leading-[1] text-bone">
            <WordReveal text="Our work shapes your sense of *place.*" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-bone/60">
              We strive to enhance your sense of place, identity and relationship to others and the
              physical spaces you inhabit — then price it so more people can actually live there.
            </p>
            <div className="mt-8">
              <Button size="lg" onClick={() => book()}>
                Take your chance now <Arrow />
              </Button>
            </div>
          </Reveal>
        </div>

        <div ref={ref} className="relative pb-[8vh]">
          {REASONS.map((r, i) => (
            <StackCard key={r.title} reason={r} i={i} n={REASONS.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
