"use client";

import { motion } from "motion/react";
import { useEffect, useState, type CSSProperties } from "react";
import {
  MARKET_DISCOUNT,
  PRICED_OFFERS,
  offerLabel,
} from "@/data/vdp";
import { naira, nairaM } from "@/lib/format";
import { useBooking } from "./BookingContext";
import { AnimatedNumber, Arrow, Button, Eyebrow, EASE, Reveal, WordReveal } from "./ui";

const R = 84;
const C = 2 * Math.PI * R;

function rangeStyle(value: number, min: number, max: number): CSSProperties {
  return {
    ["--range-pct" as string]: `${((value - min) / (max - min)) * 100}%`,
    ["--range-fill" as string]: "#000000",
    ["--range-track" as string]: "rgba(6,16,12,0.14)",
    ["--range-thumb" as string]: "#F7FAFC",
  };
}

export default function PlanStudio() {
  const { book, planTarget } = useBooking();
  const [offerId, setOfferId] = useState(PRICED_OFFERS[0].id);
  const [bulk, setBulk] = useState(false);
  const [pct, setPct] = useState(40);
  const [months, setMonths] = useState(12);
  const [mode, setMode] = useState<"live" | "invest">("live");
  const [yieldPct, setYieldPct] = useState(7);

  // When an offer card asks the studio to open a specific home, apply it during
  // render rather than in an effect, so no cascading render is triggered.
  const [appliedNonce, setAppliedNonce] = useState(0);
  // Apply a plan target handed over from another page or an offer card.
  if (planTarget.nonce !== appliedNonce) {
    setAppliedNonce(planTarget.nonce);
    if (planTarget.offerId && PRICED_OFFERS.some((o) => o.id === planTarget.offerId)) {
      setOfferId(planTarget.offerId);
      setBulk(false);
    }
  }

  const offer = PRICED_OFFERS.find((o) => o.id === offerId) ?? PRICED_OFFERS[0];
  const base = offer.price ?? 0;
  const unit = bulk && offer.bulkPrice ? offer.bulkPrice : base;
  const deposit = (unit * pct) / 100;
  const balance = unit - deposit;
  const monthly = balance / months;
  const market = base / (1 - MARKET_DISCOUNT);
  const saving = market - unit;
  const monthlyRent = (unit * (yieldPct / 100)) / 12;
  const coverage = Math.min(999, Math.round((monthlyRent / monthly) * 100));
  const annualRent = unit * (yieldPct / 100);

  const note = `Plan: ${offerLabel(offer)}${bulk && offer.bulkPrice ? " (buy-3 price)" : ""} — ${pct}% deposit (${naira(deposit)}), then ${naira(monthly)}/month over ${months} months.`;

  return (
    <section id="plan" className="relative bg-sand py-24 text-ink md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <div className="max-w-3xl">
          <Eyebrow className="text-pine">Payment plan studio</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,5.2vw,5rem)] leading-[1] text-ink">
            <WordReveal text="Design the way you *pay.* We'll build the plan around it." accentClassName="italic text-pine" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/65">
              A lower entry price, a reduced initial deposit and a balance spread over 12–18 months.
              Move the sliders — see exactly what you&apos;d pay, and what you&apos;d save.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          {/* Controls */}
          <Reveal className="rounded-[2rem] border border-ink/10 bg-bone p-6 md:p-9">
            <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ink/50">1 · Choose a home</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {PRICED_OFFERS.map((o) => (
                <button
                  key={o.id}
                  onClick={() => {
                    setOfferId(o.id);
                    if (!o.bulkPrice) setBulk(false);
                  }}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    o.id === offerId
                      ? "border-ink bg-ink text-bone"
                      : "border-ink/15 text-ink/70 hover:border-ink/50"
                  }`}
                >
                  {o.beds}-bed · {o.district}
                  <span className="ml-1.5 opacity-60">{o.type === "Maisonette" ? "M" : "A"}</span>
                </button>
              ))}
            </div>

            {offer.bulkPrice && (
              <button
                onClick={() => setBulk((b) => !b)}
                className={`mt-4 flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                  bulk ? "border-pine bg-pine text-bone" : "border-ink/15 hover:border-ink/40"
                }`}
              >
                <span>
                  <span className="block text-sm font-semibold">Buying 3 units?</span>
                  <span className={`block text-xs ${bulk ? "text-bone/70" : "text-ink/55"}`}>
                    {nairaM(offer.bulkPrice)} each instead of {nairaM(base)}
                  </span>
                </span>
                <span className={`relative h-6 w-11 rounded-full transition-colors ${bulk ? "bg-brass" : "bg-ink/15"}`}>
                  <motion.span
                    className="absolute top-1 h-4 w-4 rounded-full bg-bone"
                    animate={{ left: bulk ? 24 : 4 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </span>
              </button>
            )}

            <div className="mt-9 text-[11px] font-semibold uppercase tracking-[0.25em] text-ink/50">2 · Initial deposit</div>
            <div className="mt-2 flex items-end justify-between">
              <AnimatedNumber value={pct} format={(n) => `${Math.round(n)}%`} className="font-display text-5xl" />
              <span className="pb-2 text-sm text-ink/55">{naira(deposit)}</span>
            </div>
            <input
              type="range"
              min={20}
              max={80}
              step={5}
              value={pct}
              onChange={(e) => setPct(Number(e.target.value))}
              className="vdp-range"
              style={rangeStyle(pct, 20, 80)}
              aria-label="Initial deposit percentage"
            />

            <div className="mt-7 text-[11px] font-semibold uppercase tracking-[0.25em] text-ink/50">3 · Spread the balance</div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[6, 12, 18].map((m) => (
                <button
                  key={m}
                  onClick={() => setMonths(m)}
                  className={`relative rounded-2xl border py-4 text-center transition-colors ${
                    months === m ? "border-ink text-bone" : "border-ink/15 text-ink/70 hover:border-ink/40"
                  }`}
                >
                  {months === m && (
                    <motion.span layoutId="months-pill" className="absolute inset-0 rounded-2xl bg-ink" transition={{ duration: 0.5, ease: EASE }} />
                  )}
                  <span className="relative block font-display text-3xl">{m}</span>
                  <span className="relative block text-[11px] uppercase tracking-widest opacity-60">months</span>
                </button>
              ))}
            </div>

            <div className="mt-9 flex rounded-full border border-ink/15 p-1">
              {(
                [
                  ["live", "I'll live in it"],
                  ["invest", "I'm investing"],
                ] as const
              ).map(([v, label]) => (
                <button
                  key={v}
                  onClick={() => setMode(v)}
                  className={`relative flex-1 rounded-full py-2.5 text-sm font-semibold transition-colors ${
                    mode === v ? "text-bone" : "text-ink/60"
                  }`}
                >
                  {mode === v && (
                    <motion.span layoutId="mode-pill" className="absolute inset-0 rounded-full bg-pine" transition={{ duration: 0.5, ease: EASE }} />
                  )}
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>

            {mode === "invest" && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
                <div className="mt-6 flex items-end justify-between">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ink/50">Assumed annual rental yield</div>
                  <span className="font-display text-3xl">{yieldPct}%</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={12}
                  step={0.5}
                  value={yieldPct}
                  onChange={(e) => setYieldPct(Number(e.target.value))}
                  className="vdp-range"
                  style={rangeStyle(yieldPct, 3, 12)}
                  aria-label="Assumed rental yield"
                />
              </motion.div>
            )}
          </Reveal>

          {/* Ticket */}
          <Reveal delay={0.1} className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-bone shadow-[0_50px_120px_-40px_rgba(6,16,12,0.8)] md:p-9">
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brass/20 blur-3xl" />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-brass">Your plan</div>
                <div className="mt-2 font-display text-3xl">{offer.title}</div>
                <div className="text-sm text-bone/55">{offer.district}, Abuja</div>
              </div>
              <div className="text-right">
                <div className="text-[11px] uppercase tracking-[0.2em] text-bone/45">{bulk && offer.bulkPrice ? "Buy-3 price" : "Price"}</div>
                <AnimatedNumber value={unit} format={naira} className="font-display text-2xl text-brass" />
              </div>
            </div>

            <div className="relative mt-6 grid items-center gap-6 sm:grid-cols-[auto_1fr]">
              <div className="relative mx-auto h-56 w-56">
                <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
                  <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="14" />
                  <motion.circle
                    cx="100"
                    cy="100"
                    r={R}
                    fill="none"
                    stroke="#E6E6E6"
                    strokeOpacity="0.55"
                    strokeWidth="14"
                    initial={false}
                    animate={{ strokeDasharray: `${C * (1 - pct / 100)} ${C}`, strokeDashoffset: -C * (pct / 100) }}
                    transition={{ duration: 0.9, ease: EASE }}
                  />
                  <motion.circle
                    cx="100"
                    cy="100"
                    r={R}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="14"
                    initial={false}
                    animate={{ strokeDasharray: `${C * (pct / 100)} ${C}` }}
                    transition={{ duration: 0.9, ease: EASE }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-bone/50">Monthly</div>
                  <AnimatedNumber value={monthly} format={naira} className="mt-1 font-display text-[1.65rem] leading-none" />
                  <div className="mt-1.5 text-[11px] text-bone/50">for {months} months</div>
                </div>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="flex items-center gap-2 text-bone/60">
                    <span className="h-2 w-2 rounded-full bg-brass" /> Initial deposit
                  </dt>
                  <dd className="font-semibold">
                    <AnimatedNumber value={deposit} format={naira} />
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="flex items-center gap-2 text-bone/60">
                    <span className="h-2 w-2 rounded-full bg-brass-soft/60" /> Balance
                  </dt>
                  <dd className="font-semibold">
                    <AnimatedNumber value={balance} format={naira} />
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-bone/60">Est. market price</dt>
                  <dd className="text-bone/50 line-through decoration-brass/60">{naira(market)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-semibold text-brass">You keep</dt>
                  <dd className="font-display text-2xl text-brass">
                    <AnimatedNumber value={saving} format={naira} />
                  </dd>
                </div>
              </dl>
            </div>

            {/* timeline */}
            <div className="relative mt-7">
              <div className="mb-2 flex justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-bone/45">
                <span>Day one</span>
                <span>Month {months} · keys & title</span>
              </div>
              <div className="flex h-9 gap-1">
                <motion.div
                  layout
                  className="flex items-center justify-center rounded-l-xl bg-brass text-[10px] font-bold uppercase tracking-widest text-ink"
                  style={{ flexBasis: `${pct}%` }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  Deposit
                </motion.div>
                <div className="flex flex-1 gap-1">
                  {Array.from({ length: months }, (_, i) => (
                    <motion.span
                      key={i}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: i * 0.025, duration: 0.5, ease: EASE }}
                      className={`h-full flex-1 origin-bottom bg-brass-soft/40 ${i === months - 1 ? "rounded-r-xl" : ""}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {mode === "invest" && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center"
              >
                <div>
                  <div className="font-display text-2xl text-brass">{nairaM(annualRent)}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-bone/50">Rent / year</div>
                </div>
                <div>
                  <div className="font-display text-2xl text-brass">{coverage}%</div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-bone/50">Covers instalment</div>
                </div>
                <div>
                  <div className="font-display text-2xl text-brass">{(100 / yieldPct).toFixed(1)}y</div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-bone/50">Rent payback</div>
                </div>
                <p className="col-span-3 text-[11px] leading-snug text-bone/40">
                  Illustrative only, based on your assumed yield. Not a guarantee — real rents and resale values vary.
                </p>
              </motion.div>
            )}

            <div className="relative mt-7 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-[16rem] text-xs leading-snug text-bone/45">
                Indicative figures. Final terms are confirmed in writing at inspection.
              </p>
              <Button size="lg" onClick={() => book({ offerId: offer.id, intent: mode, note })}>
                Lock this plan <Arrow />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
