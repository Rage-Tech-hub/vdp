"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { OFFERS, OFFER_IMAGES, offerLabel, type Offer } from "@/data/vdp";
import { nairaM } from "@/lib/format";
import { BookButton, PlanButton } from "./BookButton";
import { Arrow, EASE } from "./ui";
import Link from "next/link";

function OfferTile({ offer, index }: { offer: Offer; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.05, 0.3), ease: EASE }}
      className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-moss"
    >
      <Link href={`/offers/${offer.id}`} className="relative block h-56 overflow-hidden md:h-64">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={OFFER_IMAGES[offer.image]}
          alt={offerLabel(offer)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-moss via-moss/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-ink/75 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-bone backdrop-blur-md">
          {offer.district}
        </span>
        <span className="absolute right-4 top-4 font-display text-3xl text-bone/35">
          {String(index + 1).padStart(2, "0")}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brass">
            {offer.type} · {offer.beds} bedroom{offer.beds > 1 ? "s" : ""}
          </div>
          <h2 className="mt-2 font-display text-2xl leading-tight text-bone">
            <Link href={`/offers/${offer.id}`} className="transition hover:text-brass-soft">
              {offer.title}
            </Link>
          </h2>
          <p className="mt-2 min-h-10 text-sm leading-snug text-bone/55">{offer.perk}</p>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/10 pt-4">
          <div>
            <div className="font-display text-3xl text-bone">
              {offer.price !== null ? nairaM(offer.price) : nairaM(offer.deposit ?? 0)}
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-bone/45">
              {offer.price !== null ? "outright" : "initial deposit"}
            </div>
          </div>
          <Link
            href={`/offers/${offer.id}`}
            className="flex items-center gap-2 text-sm font-semibold text-bone transition hover:text-brass"
          >
            Details <Arrow />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          <BookButton offerId={offer.id} label="Book inspection" />
          {offer.price !== null && <PlanButton offerId={offer.id} label="Plan it" />}
        </div>
      </div>
    </motion.article>
  );
}

export default function OffersIndex() {
  const districts = useMemo(() => {
    const set = new Set(OFFERS.map((o) => o.district));
    return ["All", ...Array.from(set).sort()];
  }, []);
  const [active, setActive] = useState("All");
  const list = active === "All" ? OFFERS : OFFERS.filter((o) => o.district === active);

  return (
    <section className="bg-ink py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2">
            {districts.map((d) => (
              <button
                key={d}
                onClick={() => setActive(d)}
                className={`relative rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                  active === d
                    ? "border-bone text-ink"
                    : "border-white/15 text-bone/70 hover:border-white/45 hover:text-bone"
                }`}
              >
                {active === d && (
                  <motion.span
                    layoutId="district-pill"
                    className="absolute inset-0 rounded-full bg-bone"
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                )}
                <span className={`relative ${active === d ? "text-ink" : ""}`}>{d}</span>
              </button>
            ))}
          </div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-bone/45">
            {list.length} residence{list.length === 1 ? "" : "s"}
          </div>
        </div>

        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((o, i) => (
              <OfferTile key={o.id} offer={o} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {list.length === 0 && (
          <div className="mt-16 rounded-3xl border border-white/10 p-12 text-center text-bone/55">
            Nothing listed in {active} right now — new releases are announced to our newsletter
            first.
          </div>
        )}
      </div>
    </section>
  );
}
