"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { BRAND } from "@/data/vdp";
import { scrollToTop } from "./SmoothScroll";
import { Arrow, Button, EASE, Eyebrow } from "./ui";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["35%", "0%"]);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setState("error");
        setMsg(data.error ?? "Something went wrong.");
        return;
      }
      setState("done");
      setEmail("");
    } catch {
      setState("error");
      setMsg("Network error. Please try again.");
    }
  }

  return (
    <footer ref={ref} className="relative overflow-hidden bg-ink pt-24 text-bone md:pt-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <img
          src="/brand/logo-white.png"
          alt="Villas De Paradis"
          width={1625}
          height={402}
          className="mb-14 h-10 w-auto opacity-90 md:h-14"
        />
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Eyebrow className="text-brass">Stay a step ahead</Eyebrow>
            <h3 className="mt-5 max-w-xl font-display text-4xl leading-[1.05] md:text-6xl">
              Want to be a step ahead in the Abuja real estate market?
            </h3>
            <p className="mt-5 max-w-md text-bone/55">
              Subscribe to our exclusive newsletter for new offers and insight on how investing in VDP can benefit you.
            </p>
            <form onSubmit={subscribe} className="mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                aria-label="Email address"
                className="flex-1 rounded-full border border-white/15 bg-white/[0.04] px-6 py-4 text-[15px] text-bone outline-none transition placeholder:text-bone/35 focus:border-brass"
              />
              <Button type="submit" size="lg" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : "Subscribe"} <Arrow />
              </Button>
            </form>
            <div className="mt-3 h-5 text-sm" role="status">
              {state === "done" && (
                <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ ease: EASE }} className="text-brass-soft">
                  You&apos;re on the list. Welcome to the inner circle.
                </motion.span>
              )}
              {state === "error" && <span className="text-ember">{msg}</span>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-brass">Explore</div>
              <ul className="mt-5 space-y-3 text-bone/70">
                {[
                  ["Offers", "/offers"],
                  ["About us", "/about"],
                  ["Journal", "/news"],
                  ["Contact", "/contact"],
                  ["Payment plan studio", "/#plan"],
                  ["Book inspection", "/#book"],
                ].map(([l, href]) => (
                  <li key={href}>
                    <a href={href} className="transition hover:text-bone">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-brass">Reach us</div>
              <ul className="mt-5 space-y-3 text-bone/70">
                <li>
                  <a href={`tel:${BRAND.phoneRaw}`} className="transition hover:text-bone">
                    {BRAND.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${BRAND.email}`} className="transition hover:text-bone">
                    {BRAND.email}
                  </a>
                </li>
                <li className="leading-relaxed">{BRAND.address}</li>
                <li className="flex gap-4 pt-2">
                  <a href={BRAND.social.facebook} target="_blank" rel="noreferrer" className="transition hover:text-brass">Facebook</a>
                  <a href={BRAND.social.x} target="_blank" rel="noreferrer" className="transition hover:text-brass">X</a>
                  <a href={BRAND.social.instagram} target="_blank" rel="noreferrer" className="transition hover:text-brass">Instagram</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

            <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 text-xs text-bone/60 md:flex-row md:items-center">
          <span>© 2026 Villas De Paradis. {BRAND.tagline}.</span>
          <span>
            Imagery is illustrative. Prices subject to availability.{" "}
            <a href="/privacy" className="underline underline-offset-2 hover:text-brass">
              Privacy
            </a>
          </span>
          <button onClick={() => scrollToTop()} className="uppercase tracking-[0.25em] transition hover:text-brass">
            Back to top ↑
          </button>
        </div>
      </div>

      <motion.div
        style={{ y }}
        className="pointer-events-none select-none whitespace-nowrap px-4 text-center font-display text-[clamp(2.8rem,10.4vw,13rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgba(248,244,234,0.14)]"
        aria-hidden
      >
        Villas De <span className="italic text-brass/45 [-webkit-text-stroke:0]">Paradis</span>
      </motion.div>
    </footer>
  );
}
