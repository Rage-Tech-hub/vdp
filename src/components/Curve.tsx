"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { useBooking } from "./BookingContext";
import { Arrow, Button, Eyebrow, WordReveal } from "./ui";

const PATH = "M 20 340 C 250 335, 380 320, 520 250 S 800 60, 980 30";

function Pin({
  progress,
  at,
  left,
  top,
  align,
  title,
  body,
}: {
  progress: MotionValue<number>;
  at: number;
  left: string;
  top: string;
  align: "left" | "right";
  title: string;
  body: string;
}) {
  // Input ranges become WAAPI keyframe offsets: keep them in [0, 1] and rising.
  const lo = Math.max(0.001, at - 0.06);
  const opacity = useTransform(progress, [lo, at], [0, 1]);
  const y = useTransform(progress, [lo, at], [16, 0]);
  const scale = useTransform(progress, [lo, at], [0, 1]);
  return (
    <div className="absolute" style={{ left, top }}>
      <motion.span
        style={{ scale }}
        className="absolute -left-2.5 -top-2.5 block h-5 w-5 rounded-full border-2 border-brass bg-ink shadow-[0_0_30px_rgba(255,255,255,0.8)]"
      />
      <motion.div
        style={{ opacity, y }}
        className={`absolute w-44 md:w-60 ${
          align === "left" ? "left-5 top-3 md:left-7" : "right-5 top-3 text-right md:right-7"
        }`}
      >
        <div className="font-display text-lg text-bone md:text-2xl">{title}</div>
        <div className="mt-1 text-[11px] leading-snug text-bone/55 md:text-sm">{body}</div>
      </motion.div>
    </div>
  );
}

export default function Curve() {
  const ref = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const { book } = useBooking();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const draw = useTransform(scrollYProgress, [0.05, 0.85], [0, 1]);
  const dotX = useMotionValue(20);
  const dotY = useMotionValue(340);
  const ctaOpacity = useTransform(scrollYProgress, [0.82, 0.95], [0, 1]);

  useMotionValueEvent(draw, "change", (v) => {
    const p = pathRef.current;
    if (!p) return;
    const pt = p.getPointAtLength(p.getTotalLength() * v);
    dotX.set(pt.x);
    dotY.set(pt.y);
  });

  return (
    <section ref={ref} className="relative h-[260vh] bg-ink">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(255,255,255,0.12),transparent_55%)]" />
        <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow className="text-brass">The early-buyer curve</Eyebrow>
              <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.1rem,4.6vw,4.4rem)] leading-[1] text-bone">
                <WordReveal text="Buy before it becomes the *talk of the town.*" />
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-bone/55 md:text-base">
              Our customers are known for one clever move: they buy early, save a lot on capital, and
              watch the neighbourhood catch up.
            </p>
          </div>

          <div className="relative mt-8 aspect-[1000/400] w-full md:mt-12">
            <svg viewBox="0 0 1000 400" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
              <defs>
                <linearGradient id="curve-grad" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#E6E6E6" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
              </defs>
              {[80, 160, 240, 320].map((y) => (
                <line key={y} x1="0" x2="1000" y1={y} y2={y} stroke="rgba(248,244,234,0.07)" strokeDasharray="3 8" />
              ))}
              <path d={PATH} fill="none" stroke="rgba(248,244,234,0.1)" strokeWidth="2" />
              <motion.path
                ref={pathRef}
                d={PATH}
                fill="none"
                stroke="url(#curve-grad)"
                strokeWidth="4"
                strokeLinecap="round"
                style={{ pathLength: draw }}
              />
              <motion.circle cx="0" cy="0" r="9" fill="#F7FAFC" style={{ x: dotX, y: dotY }} />
              <motion.circle
                cx="0"
                cy="0"
                r="22"
                fill="rgba(255,255,255,0.25)"
                style={{ x: dotX, y: dotY }}
              />
            </svg>

            <Pin
              progress={draw}
              at={0.04}
              left="2%"
              top="85%"
              align="left"
              title="Today"
              body="Low entry price — 30% under market. Reduced deposit, balance over 12–18 months."
            />
            <Pin
              progress={draw}
              at={0.52}
              left="52%"
              top="62.5%"
              align="left"
              title="The area gets noticed"
              body="Roads, retail and word-of-mouth arrive. Early buyers already hold the keys."
            />
            <Pin
              progress={draw}
              at={0.97}
              left="98%"
              top="7.5%"
              align="right"
              title="Talk of the town"
              body="Everyone wants in — at prices you didn't have to pay."
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 md:mt-8">
            <p className="text-[11px] text-bone/35">Illustrative concept — not a price forecast or guarantee.</p>
            <motion.div style={{ opacity: ctaOpacity }}>
              <Button
                size="lg"
                onClick={() => book({ mode: "callback", note: "Please call me back about buying early." })}
              >
                Request a call back <Arrow />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
