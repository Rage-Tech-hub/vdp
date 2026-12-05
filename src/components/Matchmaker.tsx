"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { OFFERS, OFFER_IMAGES, offerLabel, type Offer } from "@/data/vdp";
import { nairaM } from "@/lib/format";
import { useBooking, type Intent } from "./BookingContext";
import { Arrow, Button, Eyebrow, EASE, Reveal, WordReveal } from "./ui";

type Answers = { intent: string; beds: string; budget: string; pay: string };

const QUESTIONS: {
  id: keyof Answers;
  title: string;
  options: { v: string; label: string; sub: string }[];
}[] = [
  {
    id: "intent",
    title: "What's the plan for your villa?",
    options: [
      { v: "live", label: "Live in it", sub: "A home for my family" },
      { v: "invest", label: "Invest & earn", sub: "Rental income or resale" },
    ],
  },
  {
    id: "beds",
    title: "How much space do you need?",
    options: [
      { v: "2", label: "2 bedrooms", sub: "Smart & compact" },
      { v: "3", label: "3 bedrooms", sub: "Room to grow" },
      { v: "4", label: "4 bedrooms", sub: "Full family living" },
      { v: "any", label: "Surprise me", sub: "Show me the best fit" },
    ],
  },
  {
    id: "budget",
    title: "What's your comfortable ceiling?",
    options: [
      { v: "50", label: "Up to ₦50M", sub: "Sharp entry price" },
      { v: "65", label: "Up to ₦65M", sub: "The sweet spot" },
      { v: "95", label: "Up to ₦95M", sub: "Premium living" },
      { v: "max", label: "No ceiling", sub: "Show me everything" },
    ],
  },
  {
    id: "pay",
    title: "How would you like to pay?",
    options: [
      { v: "outright", label: "Outright", sub: "Best entry price" },
      { v: "spread", label: "Spread it", sub: "Lower deposit, 12–18 months" },
    ],
  },
];

type Match = { offer: Offer; score: number; reasons: string[] };

function matchOffers(a: Answers): Match[] {
  return OFFERS.map((o) => {
    let s = 0;
    const max = 35 + 30 + 20 + 15;
    const reasons: string[] = [];

    // bedrooms
    if (a.beds === "any") s += 28;
    else {
      const want = Number(a.beds);
      if (want === o.beds) {
        s += 35;
        reasons.push(`${o.beds} bedrooms, as you asked`);
      } else if (Math.abs(want - o.beds) === 1) s += 12;
    }

    // budget
    const ceiling = a.budget === "max" ? Infinity : Number(a.budget) * 1_000_000;
    if (o.price === null) {
      s += a.pay === "spread" ? 24 : 8;
      if (a.pay === "spread") reasons.push("Deposit-led plan, balance over 12 months");
    } else if (o.price <= ceiling) {
      s += 30;
      reasons.push(a.budget === "max" ? "Within any budget" : `Within your ${nairaM(ceiling)} ceiling`);
    } else if (o.price <= ceiling * 1.1) s += 12;

    // payment
    if (a.pay === "spread") s += o.price === null ? 20 : 16;
    else s += o.price !== null ? 20 : 6;

    // intent
    if (a.intent === "live") {
      s += o.type === "Maisonette" ? 15 : 9;
      if (o.type === "Maisonette") reasons.push("Private maisonette living");
    } else {
      s += o.bulkPrice ? 15 : o.type === "Apartment" ? 11 : 7;
      if (o.bulkPrice) reasons.push("Buy-3 bulk pricing for investors");
    }

    return { offer: o, score: Math.round((s / max) * 100), reasons: reasons.slice(0, 3) };
  })
    .sort((x, y) => y.score - x.score)
    .slice(0, 3);
}

export default function Matchmaker() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const { book } = useBooking();
  const done = step >= QUESTIONS.length;
  const results = useMemo(() => (done ? matchOffers(answers as Answers) : []), [done, answers]);

  const pick = (id: keyof Answers, v: string) => {
    setAnswers((a) => ({ ...a, [id]: v }));
    setStep((s) => s + 1);
  };

  return (
    <section id="match" className="relative bg-bone py-24 text-ink md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 md:px-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow className="text-pine">Villa Matchmaker</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[1] text-ink">
            <WordReveal text="Not sure where to start? Find your *villa* in four taps." accentClassName="italic text-pine" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/65">
              Answer four quick questions and we&apos;ll rank every available home by how well it fits
              your life — then lock in an inspection for your favourite.
            </p>
          </Reveal>
          <div className="mt-8 flex items-center gap-2">
            {QUESTIONS.map((_, i) => (
              <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
                <motion.span
                  className="block h-full bg-pine"
                  initial={false}
                  animate={{ width: i < step ? "100%" : "0%" }}
                  transition={{ duration: 0.6, ease: EASE }}
                />
              </span>
            ))}
          </div>
        </div>

        <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] bg-ink p-6 text-bone shadow-[0_40px_100px_-30px_rgba(6,16,12,0.6)] md:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brass/20 blur-3xl" />
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={`q${step}`}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="relative"
              >
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.28em] text-brass">
                  <span>
                    Question 0{step + 1} / 0{QUESTIONS.length}
                  </span>
                  {step > 0 && (
                    <button onClick={() => setStep((s) => s - 1)} className="text-bone/50 transition hover:text-bone">
                      ← Back
                    </button>
                  )}
                </div>
                <h3 className="mt-6 font-display text-3xl leading-tight md:text-5xl">{QUESTIONS[step].title}</h3>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {QUESTIONS[step].options.map((o, i) => {
                    const selected = answers[QUESTIONS[step].id] === o.v;
                    return (
                      <motion.button
                        key={o.v}
                        onClick={() => pick(QUESTIONS[step].id, o.v)}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: EASE }}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.98 }}
                        className={`group rounded-2xl border p-6 text-left transition-colors ${
                          selected
                            ? "border-brass bg-brass/10"
                            : "border-white/10 bg-white/[0.03] hover:border-brass/60 hover:bg-white/[0.06]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold">{o.label}</span>
                          <Arrow className="text-brass opacity-0 transition-opacity group-hover:opacity-100" />
                        </div>
                        <div className="mt-1.5 text-sm text-bone/55">{o.sub}</div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.28em] text-brass">
                  <span>Your top matches</span>
                  <button
                    onClick={() => {
                      setStep(0);
                      setAnswers({});
                    }}
                    className="text-bone/50 transition hover:text-bone"
                  >
                    ↺ Retake
                  </button>
                </div>
                <div className="mt-6 flex flex-col gap-4">
                  {results.map((m, i) => (
                    <motion.div
                      key={m.offer.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.12, duration: 0.8, ease: EASE }}
                      className={`overflow-hidden rounded-2xl border ${
                        i === 0 ? "border-brass/60 bg-brass/[0.07]" : "border-white/10 bg-white/[0.03]"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row">
                        <div className="relative h-40 shrink-0 sm:h-auto sm:w-48">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={OFFER_IMAGES[m.offer.image]}
                            alt={offerLabel(m.offer)}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                          {i === 0 && (
                            <span className="absolute left-3 top-3 rounded-full bg-brass px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-ink">
                              Best match
                            </span>
                          )}
                        </div>
                        <div className="flex flex-1 flex-col gap-4 p-5">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">
                                {m.offer.district}
                              </div>
                              <div className="mt-1 font-display text-2xl">{m.offer.title}</div>
                              <div className="mt-1 text-sm text-bone/60">
                                {m.offer.price !== null
                                  ? `${nairaM(m.offer.price)} outright`
                                  : `Deposit ${nairaM(m.offer.deposit ?? 0)} · balance over ${m.offer.termMonths} months`}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-display text-4xl text-brass">{m.score}%</div>
                              <div className="text-[10px] uppercase tracking-widest text-bone/50">match</div>
                            </div>
                          </div>
                          <div className="h-1 overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              className="h-full bg-brass"
                              initial={{ width: 0 }}
                              animate={{ width: `${m.score}%` }}
                              transition={{ delay: 0.4 + i * 0.12, duration: 1.2, ease: EASE }}
                            />
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {m.reasons.map((r) => (
                              <span key={r} className="rounded-full bg-white/[0.07] px-3 py-1 text-xs text-bone/70">
                                {r}
                              </span>
                            ))}
                          </div>
                          <div>
                            <Button
                              onClick={() =>
                                book({
                                  offerId: m.offer.id,
                                  intent: (answers.intent as Intent) ?? "live",
                                  note: `Matched by the Villa Matchmaker (${m.score}% for ${offerLabel(m.offer)}).`,
                                })
                              }
                            >
                              Book an inspection <Arrow />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
