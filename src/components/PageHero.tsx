"use client";

import { motion } from "motion/react";
import { Eyebrow, WordReveal } from "./ui";

/**
 * Shared masthead for the interior pages: black field, hairline rule, the
 * letterspaced eyebrow from the logotype and a large Playfair headline.
 */
export default function PageHero({
  eyebrow,
  title,
  lead,
  meta,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  meta?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink pb-20 pt-40 md:pb-28 md:pt-52">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(255,255,255,0.09),transparent_58%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <div className="relative mx-auto max-w-[1400px] px-6 md:px-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <Eyebrow className="text-bone/70">{eyebrow}</Eyebrow>
        </motion.div>

        <h1 className="mt-8 max-w-5xl font-display text-[clamp(2.7rem,6.4vw,6rem)] leading-[1] text-bone">
          <WordReveal text={title} delay={0.15} stagger={0.05} />
        </h1>

        {lead && (
          <motion.p
            className="mt-8 max-w-2xl text-base leading-relaxed text-bone/70 md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {lead}
          </motion.p>
        )}

        {meta && (
          <motion.div
            className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-white/10 pt-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-bone/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            {meta.split("|").map((m) => (
              <span key={m}>{m.trim()}</span>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
