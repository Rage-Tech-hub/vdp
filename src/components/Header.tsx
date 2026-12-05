"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { BRAND } from "@/data/vdp";
import { useBooking } from "./BookingContext";
import { scrollToId, scrollToTop } from "./SmoothScroll";
import { Arrow, Button } from "./ui";

const NAV: { label: string; href: string }[] = [
  { label: "Offers", href: "/offers" },
  { label: "Find my villa", href: "/#match" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export function Logo({ className = "", inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={`flex items-center gap-4 ${className}`}>
      <img
        src="/brand/logo-white.png"
        alt="Villas De Paradis"
        width={1625}
        height={402}
        className="h-7 w-auto md:h-8"
        style={inverted ? { filter: "invert(1)" } : undefined}
      />
    </span>
  );
}

export default function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { book } = useBooking();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(latest > 60);
    setHidden(latest > prev && latest > 320 && !open);
  });

  const go = (href: string) => {
    setOpen(false);
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      window.setTimeout(() => {
        if (window.location.pathname === "/") scrollToId(id);
        else window.location.href = href;
      }, open ? 350 : 0);
    }
    else {
      // page links: navigate after the sheet has closed
      window.setTimeout(() => { window.location.href = href; }, open ? 380 : 0);
    }
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className={`mx-auto mt-3 flex max-w-[1500px] items-center justify-between rounded-full px-5 py-3 text-bone transition-all duration-700 md:mx-6 md:px-7 ${
            solid
              ? "border border-white/10 bg-ink/65 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
              : "border border-transparent"
          }`}
        >
          <button
            onClick={() => {
              if (window.location.pathname !== "/") window.location.href = "/";
              else scrollToTop();
            }}
            aria-label="Villas De Paradis — back to top"
            className="text-left"
          >
            <Logo />
          </button>
          <span className="hidden border-l border-current/25 pl-4 text-[9px] font-semibold uppercase leading-[1.5] tracking-[0.28em] opacity-55 md:block">
            Abuja
            <br />
            Nigeria
          </span>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.label}
                href={n.href}
                className="group relative text-[13px] font-medium tracking-wide text-bone/80 transition-colors hover:text-bone"
              >
                {n.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-bone transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="hidden text-[13px] font-medium text-bone/70 transition-colors hover:text-bone xl:block"
            >
              {BRAND.phone}
            </a>
            <Button onClick={() => book()} className="hidden sm:inline-flex">
              Book inspection <Arrow />
            </Button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={open}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/15 lg:hidden"
            >
              <span className={`absolute h-px w-5 bg-bone transition-all duration-500 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
              <span className={`absolute h-px w-5 bg-bone transition-all duration-500 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "circle(0% at 90% 5%)" }}
            animate={{ clipPath: "circle(150% at 90% 5%)" }}
            exit={{ clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-col gap-2">
              {NAV.map((n, i) => (
                <motion.button
                  key={n.label}
                  onClick={() => go(n.href)}
                  className="border-b border-white/10 py-4 text-left font-display text-4xl text-bone"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="mr-4 text-xs font-sans tracking-widest text-brass">0{i + 1}</span>
                  {n.label}
                </motion.button>
              ))}
            </nav>
            <div className="flex flex-col gap-4">
              <Button size="lg" onClick={() => { setOpen(false); window.setTimeout(() => book(), 350); }}>
                Book a private inspection <Arrow />
              </Button>
              <a href={`tel:${BRAND.phoneRaw}`} className="text-center text-sm text-bone/60">
                {BRAND.phone} · {BRAND.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
