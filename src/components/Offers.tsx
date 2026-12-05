"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { OFFERS, OFFER_IMAGES, offerLabel, type Offer } from "@/data/vdp";
import { nairaM } from "@/lib/format";
import { useBooking } from "./BookingContext";
import { Arrow, Button, Eyebrow } from "./ui";

function OfferCard({ offer, index }: { offer: Offer; index: number }) {
  const { book, openPlan } = useBooking();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const ix = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18 });
  const six = useSpring(ix, { stiffness: 120, damping: 20 });

  return (
    <motion.article
      ref={ref}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * 9);
        rx.set(-py * 9);
        ix.set(-px * 22);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
        ix.set(0);
      }}
      className="group relative flex w-[80vw] shrink-0 flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-moss sm:w-[54vw] md:w-[34vw] lg:w-[27vw] lg:max-w-[460px]"
    >
      <div className="relative h-[30vh] min-h-[200px] overflow-hidden md:h-[34vh]">
        <motion.div style={{ x: six }} className="absolute -inset-x-6 inset-y-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={OFFER_IMAGES[offer.image]}
            alt={`${offerLabel(offer)} — illustrative`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-110"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-moss via-transparent to-ink/30" />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-ink/70 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-brass-soft backdrop-blur-md">
            {offer.district}
          </span>
          {offer.bulkPrice && (
            <span className="rounded-full bg-brass px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
              Buy 3 · save
            </span>
          )}
        </div>
        <div className="absolute right-4 top-4 font-display text-3xl text-bone/30">
          {String(index + 1).padStart(2, "0")}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="font-display text-2xl leading-tight text-bone md:text-[1.7rem]">{offer.title}</h3>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-bone/60">
            <span>{offer.beds} bedrooms</span>
            <span>{offer.type}</span>
            <span>{offer.district}, Abuja</span>
          </div>
        </div>

        <div className="mt-auto">
          {offer.price !== null ? (
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl text-brass">{nairaM(offer.price)}</span>
              <span className="text-xs uppercase tracking-[0.2em] text-bone/50">outright</span>
            </div>
          ) : (
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl text-brass">{nairaM(offer.deposit ?? 0)}</span>
              <span className="text-xs uppercase tracking-[0.2em] text-bone/50">initial deposit</span>
            </div>
          )}
          <p className="mt-2 min-h-10 text-[13px] leading-snug text-bone/55">{offer.perk}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button onClick={() => book({ offerId: offer.id })}>
            Book inspection <Arrow />
          </Button>
          {offer.price !== null && (
            <Button variant="ghost" onClick={() => openPlan(offer.id)}>
              Plan it
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Offers() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [vh, setVh] = useState(800);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      setDist(Math.max(0, track.scrollWidth - window.innerWidth));
      setVh(window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const counter = useTransform(scrollYProgress, (v): string => {
    const i = Math.min(OFFERS.length, Math.floor(v * OFFERS.length * 0.98) + 1);
    return String(i).padStart(2, "0");
  });

  return (
    <section
      ref={sectionRef}
      id="offers"
      className="relative bg-forest"
      style={{ height: dist > 0 ? dist + vh : "320vh" }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <motion.div ref={trackRef} style={{ x }} className="flex w-max items-stretch gap-5 px-6 md:gap-7 md:px-14 lg:px-24">
          <div className="flex w-[80vw] shrink-0 flex-col justify-center pr-4 sm:w-[54vw] md:w-[32vw]">
            <Eyebrow className="text-brass">Exclusive offers</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2.6rem,5.2vw,5rem)] leading-[0.98] text-bone">
              Homes worth <span className="italic text-brass">arriving</span> for.
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-bone/65">
              Nine residences across Katampe, Dakibyu, Durumi, Gudu, Mbora and Games Village —
              each priced 30% under the market. Keep scrolling.
            </p>
            <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-bone/50">
              Scroll
              <span className="h-px w-16 bg-brass" />
              <Arrow className="text-brass" />
            </div>
            <p className="mt-10 max-w-xs text-[11px] leading-relaxed text-bone/35">
              Imagery is illustrative. Prices as published and subject to availability — confirm on inspection.
            </p>
          </div>
          {OFFERS.map((o, i) => (
            <OfferCard key={o.id} offer={o} index={i} />
          ))}
          <div className="w-[12vw] shrink-0" />
        </motion.div>

        <div className="absolute inset-x-6 bottom-8 flex items-center gap-5 md:inset-x-14 lg:inset-x-24">
          <motion.span className="font-display text-2xl tabular-nums text-bone">{counter}</motion.span>
          <span className="relative h-px flex-1 bg-white/15">
            <motion.span style={{ scaleX: bar }} className="absolute inset-0 origin-left bg-brass" />
          </span>
          <span className="font-display text-2xl tabular-nums text-bone/40">{String(OFFERS.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
