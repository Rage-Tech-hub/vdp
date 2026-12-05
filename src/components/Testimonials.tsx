"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { TESTIMONIALS } from "@/data/vdp";
import { EASE, Eyebrow, WordReveal } from "./ui";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % TESTIMONIALS.length), 7500);
    return () => window.clearTimeout(t);
  }, [i, paused]);

  const t = TESTIMONIALS[i];

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-moss py-24 md:py-40"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute -left-10 top-0 select-none font-display text-[28rem] leading-none text-brass/[0.06]">
        &ldquo;
      </div>
      <div className="relative mx-auto max-w-[1100px] px-6 md:px-14">
        <Eyebrow className="text-brass">What our clients are saying</Eyebrow>

        <div className="mt-10 min-h-[320px] md:min-h-[360px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) setI((v) => (v + 1) % TESTIMONIALS.length);
                if (info.offset.x > 60) setI((v) => (v - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
              }}
              className="cursor-grab active:cursor-grabbing"
            >
              <blockquote className="pull-quote text-[clamp(1.9rem,4.4vw,3.8rem)] leading-[1.15] text-bone">
                <WordReveal key={i} text={`“${t.quote}”`} go stagger={0.03} />
              </blockquote>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8, ease: EASE }}
                className="mt-10 flex items-center gap-4"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brass font-display text-xl text-ink">
                  {t.name
                    .replace(/[^A-Za-z ]/g, "")
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <div>
                  <div className="text-lg font-semibold text-bone">{t.name}</div>
                  <div className="text-sm text-bone/50">{t.role}, Villas De Paradis</div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center gap-3">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              className="group relative h-1 w-14 overflow-hidden rounded-full bg-white/15"
            >
              <motion.span
                key={idx === i ? `active-${i}` : `idle-${idx}`}
                className="absolute inset-y-0 left-0 bg-brass"
                initial={{ width: idx < i ? "100%" : "0%" }}
                animate={{ width: idx <= i ? "100%" : "0%" }}
                transition={{ duration: idx === i ? 7.5 : 0.4, ease: idx === i ? "linear" : EASE }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
