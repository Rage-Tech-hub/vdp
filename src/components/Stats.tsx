"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Counter, Reveal } from "./ui";

const STATS = [
  { to: 1500, suffix: "+", label: "Homes delivered", note: "Across Abuja's prime districts" },
  { to: 500, suffix: "+", label: "Units available", note: "Apartments & maisonettes" },
  { to: 30, suffix: "%", label: "Below market", note: "Versus the prevailing rate" },
  { to: 18, suffix: " mo", label: "To pay your balance", note: "Flexible, customisable plans" },
];

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["6%", "-42%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-40%", "4%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink pb-24 pt-20 md:pb-36 md:pt-32">
      <div className="pointer-events-none select-none">
        <motion.div
          style={{ x }}
          className="whitespace-nowrap font-display text-[clamp(4.5rem,13vw,12rem)] leading-[0.95] text-transparent [-webkit-text-stroke:1px_rgba(248,244,234,0.22)]"
        >
          Own it. Live it. <span className="italic text-brass [-webkit-text-stroke:0]">Earn from it.</span> Own it. Live it.
        </motion.div>
        <motion.div
          style={{ x: x2 }}
          className="mt-2 whitespace-nowrap font-display text-[clamp(4.5rem,13vw,12rem)] leading-[0.95] text-bone/90"
        >
          Abuja&apos;s <span className="italic">best-kept</span> secret. Abuja&apos;s best-kept secret.
        </motion.div>
      </div>

      <div className="mx-auto mt-20 max-w-[1400px] px-6 md:mt-28 md:px-14">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} y={24} className="bg-ink p-7 md:p-10">
              <div className="font-display text-5xl text-bone md:text-7xl">
                <Counter to={s.to} suffix={s.suffix} />
              </div>
              <div className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-brass">{s.label}</div>
              <div className="mt-2 text-sm text-bone/50">{s.note}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
