"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { AMENITIES } from "@/data/vdp";
import { useBooking } from "./BookingContext";
import { Arrow, Button, Eyebrow, WordReveal } from "./ui";

export default function Amenities() {
  const ref = useRef<HTMLElement>(null);
  const { book } = useBooking();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.25, 1.1, 1.2]);
  const radius = useTransform(scrollYProgress, [0, 0.3], ["4rem", "0rem"]);

  return (
    <section ref={ref} className="relative bg-ink">
      <motion.div
        style={{ borderRadius: radius }}
        className="relative mx-auto h-[88vh] min-h-[560px] w-full overflow-hidden"
      >
        <motion.div style={{ y, scale }} className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/properties/estate-streetscape-2.jpg"
            alt="Resort-style amenities at a Villas De Paradis estate"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />

        <div className="absolute inset-x-0 top-0 mx-auto flex h-full max-w-[1400px] flex-col justify-center px-6 md:px-14">
          <Eyebrow className="text-brass-soft">Top-notch amenities</Eyebrow>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.6rem,6vw,5.8rem)] leading-[0.98] text-bone">
            <WordReveal text="Resort living, *every single day.*" />
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-bone/75 md:text-lg">
            Unrestricted access to world-class amenities, so a contemporary lifestyle is simply how you wake up.
          </p>
          <div className="mt-8">
            <Button size="lg" variant="light" onClick={() => book({ note: "I'd like to see the estate amenities." })}>
              See it in person <Arrow />
            </Button>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 overflow-hidden border-t border-white/10 bg-ink/60 py-5 backdrop-blur-md">
          <div className="animate-marquee flex w-max gap-4">
            {[...AMENITIES, ...AMENITIES, ...AMENITIES, ...AMENITIES].map((a, i) => (
              <span
                key={i}
                className="flex items-center gap-4 whitespace-nowrap font-display text-2xl text-bone/90 md:text-3xl"
              >
                {a}
                <span className="text-brass">✦</span>
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
