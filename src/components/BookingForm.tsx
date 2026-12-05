"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BRAND,
  OFFERS,
  SLOTS,
  SLOT_CAPACITY,
  getOffer,
  offerLabel,
  type SlotId,
} from "@/data/vdp";
import { describeDate, inspectionDays } from "@/lib/dates";
import { useHydrated } from "@/lib/hooks";
import { useBooking, type Intent, type VisitMode } from "./BookingContext";
import { Arrow, Button, EASE, Eyebrow, Reveal, WhatsAppIcon, WordReveal } from "./ui";

type Availability = Record<string, Record<string, number>>;
type Ticket = {
  reference: string;
  mode: VisitMode;
  date: string | null;
  slot: SlotId | null;
  offerId: string | null;
  name: string;
};

const MODES: { id: VisitMode; label: string; sub: string }[] = [
  { id: "in_person", label: "Visit in person", sub: "Tour the home & estate" },
  { id: "video", label: "Video tour", sub: "Live walkthrough, anywhere" },
  { id: "callback", label: "Call me back", sub: "Just have us ring you" },
];

const field =
  "w-full rounded-2xl border border-ink/15 bg-white px-4 py-3.5 text-[15px] text-ink outline-none transition placeholder:text-ink/35 focus:border-pine focus:ring-4 focus:ring-pine/10";
const label = "mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/55";

function buildIcs(t: Ticket) {
  if (!t.date || !t.slot) return "";
  const [h, m] = t.slot.split(":").map(Number);
  const pad = (n: number) => String(n).padStart(2, "0");
  const d = t.date.replaceAll("-", "");
  const start = `${d}T${pad(h)}${pad(m)}00`;
  const end = `${d}T${pad(h + 1)}${pad(m)}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const offer = getOffer(t.offerId);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Villas De Paradis//Inspection//EN",
    "BEGIN:VEVENT",
    `UID:${t.reference}@vdp.ng`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Africa/Lagos:${start}`,
    `DTEND;TZID=Africa/Lagos:${end}`,
    `SUMMARY:Villas De Paradis ${t.mode === "video" ? "video tour" : "inspection"} (${t.reference})`,
    `LOCATION:${t.mode === "video" ? "Video call" : BRAND.address}`,
    `DESCRIPTION:${offer ? offerLabel(offer) + ". " : ""}Questions? Call ${BRAND.phone}.`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export default function BookingForm() {
  const { prefill } = useBooking();
  const [mode, setMode] = useState<VisitMode>("in_person");
  const [offerId, setOfferId] = useState("");
  const [intent, setIntent] = useState<Intent>("live");
  const [pickedDate, setPickedDate] = useState<string | null>(null);
  const [slot, setSlot] = useState<SlotId | "">("");
  const [avail, setAvail] = useState<Availability>({});
  const [form, setForm] = useState({ fullName: "", phone: "", email: "", message: "", website: "" });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const [error, setError] = useState("");
  const [ticket, setTicket] = useState<Ticket | null>(null);

  const loadSlots = useCallback(async () => {
    try {
      const res = await fetch("/api/slots", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { availability: Availability };
      setAvail(data.availability);
    } catch {
      /* availability is a nicety; booking still works */
    }
  }, []);

  // Bookable days are date-dependent, so they are derived only after hydration
  // (computing them on the server would render a different list than the client).
  const hydrated = useHydrated();
  const days = useMemo(() => (hydrated ? inspectionDays(14) : []), [hydrated]);
  // Falls back to the first bookable day until the visitor picks one.
  const date = pickedDate ?? days[0] ?? "";

  useEffect(() => {
    // Availability is a nicety: load it after paint so the first render is
    // never blocked, and so no state is set synchronously in the effect.
    const id = requestAnimationFrame(() => void loadSlots());
    return () => cancelAnimationFrame(id);
  }, [loadSlots]);

  // Pre-fill from anywhere on the page (offer cards, matchmaker, payment studio…).
  // React's endorsed "adjust state when a prop changes" pattern: applying it
  // during render avoids the cascading render of a setState-in-effect.
  const [appliedNonce, setAppliedNonce] = useState(0);
  // Apply any prefill the provider hands us — from an offer card, the
  // matchmaker, the plan studio, or a trigger on another page.
  if (prefill.nonce !== appliedNonce) {
    setAppliedNonce(prefill.nonce);
    if (prefill.offerId !== null) setOfferId(prefill.offerId);
    if (prefill.intent) setIntent(prefill.intent);
    if (prefill.mode) setMode(prefill.mode);
    if (prefill.note) setForm((f) => ({ ...f, message: prefill.note }));
    setTicket(null);
    setError("");
  }

  const slotsLeftThisWeek = useMemo(() => {
    let total = 0;
    for (const d of days.slice(0, 6)) {
      for (const s of SLOTS) total += avail[d]?.[s.id] ?? SLOT_CAPACITY;
    }
    return days.length ? total : null;
  }, [days, avail]);

  const needsSlot = mode !== "callback";
  const offer = getOffer(offerId);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.fullName.trim().length < 2) return setError("Please tell us your name.");
    if (form.phone.replace(/\D/g, "").length < 7) return setError("Please enter a phone number we can reach (WhatsApp preferred).");
    if (needsSlot && (!date || !slot)) return setError("Choose a date and a time slot.");
    if (!consent) return setError("Please tick the box so we can contact you.");

    setStatus("sending");
    try {
      const res = await fetch("/api/inspections", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...form,
          offerId,
          intent,
          mode,
          visitDate: needsSlot ? date : null,
          slot: needsSlot ? slot : null,
          planSummary: prefill.note.startsWith("Plan:") ? prefill.note : "",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; reference?: string };
      if (!res.ok || !data.reference) {
        setError(data.error ?? "Something went wrong. Please try again.");
        if (res.status === 409) {
          setSlot("");
          loadSlots();
        }
        return;
      }
      setTicket({
        reference: data.reference,
        mode,
        date: needsSlot ? date : null,
        slot: needsSlot ? (slot as SlotId) : null,
        offerId: offerId || null,
        name: form.fullName.trim().split(" ")[0],
      });
      loadSlots();
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setStatus("idle");
    }
  }

  function downloadIcs(t: Ticket) {
    const blob = new Blob([buildIcs(t)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vdp-inspection-${t.reference}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section id="book" className="relative overflow-hidden bg-bone py-24 text-ink md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 md:px-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow className="text-pine">Book your private inspection</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2.8rem,6vw,5.8rem)] leading-[0.95] text-ink">
            <WordReveal text="Your *villa* awaits." accentClassName="italic text-pine" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/65">
              Interested in visiting? Pick a time and our team will confirm shortly. No pressure, no
              obligation — just the keys to a better decision.
            </p>

            {slotsLeftThisWeek !== null && (
              <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-pine/20 bg-white px-5 py-3 text-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-vdp-pulse absolute inset-0 rounded-full bg-ember" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-ember" />
                </span>
                <span>
                  <strong>{slotsLeftThisWeek}</strong> inspection slots left in the next 6 days
                </span>
              </div>
            )}

            <ol className="mt-10 space-y-6">
              {[
                ["Choose your time", "Pick a day and slot that suits you — in person or on video."],
                ["We confirm", "A quick call or WhatsApp from our team to lock it in."],
                ["See it. Own it.", "Walk the home, meet the estate, and get your payment plan in writing."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-pine/30 font-display text-lg text-pine">
                    {i + 1}
                  </span>
                  <div>
                    <div className="font-semibold">{t}</div>
                    <div className="text-sm text-ink/60">{d}</div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 space-y-2 border-t border-ink/10 pt-8 text-sm text-ink/70">
              <a href={`tel:${BRAND.phoneRaw}`} className="block font-semibold text-ink hover:text-pine">
                {BRAND.phone}
              </a>
              <a href={`mailto:${BRAND.email}`} className="block hover:text-pine">
                {BRAND.email}
              </a>
              <div>{BRAND.address}</div>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {ticket ? (
              <motion.div
                key="ticket"
                initial={{ opacity: 0, y: 40, rotateX: 12 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
                style={{ transformPerspective: 1200 }}
                className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-bone shadow-[0_50px_120px_-40px_rgba(6,16,12,0.8)] md:p-12"
              >
                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brass/25 blur-3xl" />
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.3 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-brass text-ink"
                  >
                    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.6 }} />
                    </svg>
                  </motion.div>
                  <h3 className="mt-6 font-display text-4xl md:text-5xl">
                    {ticket.mode === "callback" ? "We'll call you" : "You're booked"}, {ticket.name}.
                  </h3>
                  <p className="mt-3 max-w-md text-bone/65">
                    {ticket.mode === "callback"
                      ? "A member of our team will call you back shortly."
                      : "We'll confirm by call or WhatsApp shortly. Keep your reference handy."}
                  </p>

                  <div className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-3">
                    {[
                      ["Reference", ticket.reference],
                      ticket.date && ticket.slot
                        ? ["When", `${describeDate(ticket.date).long} · ${SLOTS.find((s) => s.id === ticket.slot)?.label}`]
                        : ["When", "We'll call you"],
                      ["Home", getOffer(ticket.offerId) ? offerLabel(getOffer(ticket.offerId)!) : "Any — advise me"],
                    ].map(([k, v]) => (
                      <div key={k} className="bg-ink p-5">
                        <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brass">{k}</div>
                        <div className="mt-2 font-display text-xl leading-snug">{v}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
                        `Hello Villas De Paradis, I just booked ${ticket.reference}${
                          ticket.date && ticket.slot ? ` for ${describeDate(ticket.date).long} at ${SLOTS.find((s) => s.id === ticket.slot)?.label}` : ""
                        }. Please confirm.`,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                    >
                      <WhatsAppIcon className="h-5 w-5" /> Confirm on WhatsApp
                    </a>
                    {ticket.date && ticket.slot && (
                      <Button variant="ghost" onClick={() => downloadIcs(ticket)}>
                        Add to calendar
                      </Button>
                    )}
                    <Button variant="ghost" onClick={() => { setTicket(null); setSlot(""); setConsent(false); }}>
                      Book another
                    </Button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, ease: EASE }}
                className="relative rounded-[2rem] border border-ink/10 bg-white/70 p-6 shadow-[0_40px_100px_-50px_rgba(6,16,12,0.5)] backdrop-blur md:p-10"
                noValidate
              >
                {/* mode */}
                <div className="grid gap-2 sm:grid-cols-3">
                  {MODES.map((m) => (
                    <button
                      type="button"
                      key={m.id}
                      onClick={() => setMode(m.id)}
                      className={`relative rounded-2xl border px-4 py-4 text-left transition-colors ${
                        mode === m.id ? "border-ink text-bone" : "border-ink/15 hover:border-ink/40"
                      }`}
                    >
                      {mode === m.id && (
                        <motion.span layoutId="mode-bg" className="absolute inset-0 rounded-2xl bg-ink" transition={{ duration: 0.5, ease: EASE }} />
                      )}
                      <span className="relative block text-sm font-semibold">{m.label}</span>
                      <span className={`relative block text-xs ${mode === m.id ? "text-bone/60" : "text-ink/50"}`}>{m.sub}</span>
                    </button>
                  ))}
                </div>

                {/* date + slot */}
                <AnimatePresence initial={false}>
                  {needsSlot && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pt-8">
                        <span className={label}>Pick a day</span>
                        <div className="hide-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
                          {days.map((d) => {
                            const info = describeDate(d);
                            const full = SLOTS.every((s) => (avail[d]?.[s.id] ?? SLOT_CAPACITY) === 0);
                            return (
                              <button
                                type="button"
                                key={d}
                                disabled={full}
                                onClick={() => {
                                  setPickedDate(d);
                                  setSlot("");
                                }}
                                className={`flex w-[68px] shrink-0 flex-col items-center rounded-2xl border py-3 transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-35 ${
                                  date === d ? "border-pine bg-pine text-bone" : "border-ink/15 hover:border-ink/40"
                                }`}
                              >
                                <span className="text-[10px] font-semibold uppercase tracking-widest opacity-60">{info.weekday}</span>
                                <span className="font-display text-2xl leading-none">{info.day}</span>
                                <span className="text-[10px] uppercase tracking-widest opacity-60">{info.month}</span>
                              </button>
                            );
                          })}
                        </div>

                        <span className={`${label} mt-5`}>Choose a time</span>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {SLOTS.map((s) => {
                            const left = avail[date]?.[s.id] ?? SLOT_CAPACITY;
                            const disabled = left === 0;
                            return (
                              <button
                                type="button"
                                key={s.id}
                                disabled={disabled}
                                onClick={() => setSlot(s.id)}
                                className={`rounded-2xl border px-3 py-3.5 text-left transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${
                                  slot === s.id ? "border-pine bg-pine text-bone" : "border-ink/15 hover:border-ink/40"
                                }`}
                              >
                                <span className="block font-display text-xl leading-none">{s.label}</span>
                                <span className={`mt-1.5 block text-[11px] ${slot === s.id ? "text-bone/70" : "text-ink/50"}`}>
                                  {disabled ? "Fully booked" : left === 1 ? "Last slot!" : `${left} left · ${s.note}`}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* home + intent */}
                <div className="mt-8 grid gap-5 md:grid-cols-[1.4fr_1fr]">
                  <div>
                    <label htmlFor="offer" className={label}>Which home?</label>
                    <select id="offer" value={offerId} onChange={(e) => setOfferId(e.target.value)} className={field}>
                      <option value="">Not sure yet — advise me</option>
                      {OFFERS.map((o) => (
                        <option key={o.id} value={o.id}>
                          {offerLabel(o)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <span className={label}>I want to…</span>
                    <div className="flex rounded-2xl border border-ink/15 p-1">
                      {(
                        [
                          ["live", "Live in it"],
                          ["invest", "Invest"],
                        ] as const
                      ).map(([v, l]) => (
                        <button
                          type="button"
                          key={v}
                          onClick={() => setIntent(v)}
                          className={`relative flex-1 rounded-xl py-2.5 text-sm font-semibold transition-colors ${intent === v ? "text-bone" : "text-ink/60"}`}
                        >
                          {intent === v && (
                            <motion.span layoutId="intent-bg" className="absolute inset-0 rounded-xl bg-pine" transition={{ duration: 0.5, ease: EASE }} />
                          )}
                          <span className="relative">{l}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* contact */}
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className={label}>Full name</label>
                    <input id="fullName" autoComplete="name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Amara Okafor" className={field} />
                  </div>
                  <div>
                    <label htmlFor="phone" className={label}>Phone / WhatsApp</label>
                    <input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+234 801 234 5678" className={field} />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="email" className={label}>Email <span className="normal-case tracking-normal text-ink/35">(optional)</span></label>
                    <input id="email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className={field} />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="message" className={label}>Anything we should know? <span className="normal-case tracking-normal text-ink/35">(optional)</span></label>
                    <textarea id="message" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Budget, preferred payment plan, questions…" className={`${field} resize-none`} />
                  </div>
                  {/* honeypot */}
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    className="absolute -left-[9999px] h-0 w-0 opacity-0"
                    name="website"
                  />
                </div>

                <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-ink/65">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-black"
                  />
                  <span>
                    I agree to be contacted by Villas De Paradis about this request and
                    accept the{" "}
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-ink/30 underline-offset-2 hover:decoration-ink"
                    >
                      privacy policy
                    </a>
                    .
                  </span>
                </label>

                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="alert"
                      className="mt-5 rounded-2xl bg-ember/10 px-4 py-3 text-sm font-medium text-ember"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-ink/50">
                    {offer ? `${offerLabel(offer)}` : "Free · no obligation"}
                  </div>
                  <Button type="submit" variant="dark" size="lg" disabled={status === "sending"}>
                    {status === "sending"
                      ? "Reserving…"
                      : mode === "callback"
                        ? "Request my call back"
                        : "Reserve my inspection"}
                    <Arrow />
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
