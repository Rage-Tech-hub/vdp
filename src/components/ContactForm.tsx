"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BRAND } from "@/data/vdp";
import { Arrow, Button, EASE, WhatsAppIcon } from "./ui";

const field =
  "w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3.5 text-[15px] text-bone outline-none transition placeholder:text-bone/35 focus:border-bone/60 focus:ring-4 focus:ring-white/10";
const label = "mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-bone/55";

export default function ContactForm() {
  const [form, setForm] = useState({ email: "", subject: "", message: "", website: "" });
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return setError("Please enter a valid email address.");
    }
    if (form.subject.trim().length < 3) return setError("Please add a short subject.");
    if (form.message.trim().length < 10) return setError("Please tell us a little more.");
    setState("sending");
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        setState("idle");
        return;
      }
      setState("done");
    } catch {
      setError("Network error. Please email us directly instead.");
      setState("idle");
    }
  }

  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 md:p-9">
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="py-10 text-center"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-bone text-ink">
              <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </div>
            <h3 className="mt-6 font-display text-3xl text-bone">Message received.</h3>
            <p className="mx-auto mt-3 max-w-sm text-bone/65">
              We reply to every enquiry — usually the same working day. If it&apos;s urgent, call us
              or send a WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="inline-flex items-center rounded-full bg-bone px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
              >
                {BRAND.phone}
              </a>
              <a
                href={`https://wa.me/${BRAND.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold transition hover:border-white/60"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <button
              onClick={() => {
                setForm({ email: "", subject: "", message: "", website: "" });
                setState("idle");
              }}
              className="mt-6 text-xs uppercase tracking-[0.24em] text-bone/45 transition hover:text-bone"
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={submit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            noValidate
          >
            <Eyebrowish />
            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="c-email" className={label}>
                  Email address
                </label>
                <input
                  id="c-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="c-subject" className={label}>
                  Subject
                </label>
                <input
                  id="c-subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Payment plan question, inspection request…"
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="c-message" className={label}>
                  Your message
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us what you're looking for and we'll come back to you."
                  className={`${field} resize-none`}
                />
              </div>
              <input
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                name="website"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
            </div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="alert"
                  className="mt-5 rounded-2xl bg-ember/15 px-4 py-3 text-sm font-medium text-ember"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <span className="max-w-[16rem] text-xs leading-snug text-bone/45">
                We use your details only to reply. No lists, no sharing.
              </span>
              <Button type="submit" size="lg" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : "Send message"} <Arrow />
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Eyebrowish() {
  return (
    <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-brass">
      <span className="h-px w-8 bg-current opacity-60" />
      Let&apos;s meet you
    </div>
  );
}
