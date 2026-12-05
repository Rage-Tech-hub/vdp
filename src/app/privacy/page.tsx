import type { Metadata } from "next";
import { BRAND } from "@/data/vdp";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy — Villas De Paradis",
  description:
    "How Villas De Paradis collects, uses and protects the information you share when booking an inspection or subscribing to our newsletter.",
  robots: { index: true, follow: true },
};

const SECTIONS: [string, string][] = [
  [
    "What we collect",
    "When you book an inspection we ask for your name, phone number and, optionally, your email address and a note about what you are looking for. When you subscribe to the newsletter we store only your email address. We also store the offer, payment plan and inspection slot you selected, so our team can prepare for your visit.",
  ],
  [
    "Why we collect it",
    "Solely to respond to your enquiry: to confirm your inspection, to call or WhatsApp you about the homes you asked about, and to send you the newsletter if you asked for it. We do not sell your data, and we do not share it with third parties for their own marketing.",
  ],
  [
    "How long we keep it",
    "Inspection requests are kept for as long as they are commercially useful, then deleted. Newsletter subscriptions are kept until you unsubscribe.",
  ],
  [
    "Security",
    "Requests are transmitted over HTTPS and stored in an access-controlled database. We apply rate limiting and spam checks to protect the booking form, but no method of transmission over the internet is completely secure.",
  ],
  [
    "Your choices",
    `You can ask us to correct or delete your information at any time by emailing ${BRAND.email} or calling ${BRAND.phone}. You can unsubscribe from the newsletter using the link in any email, or simply ask us directly.`,
  ],
  [
    "Cookies",
    "This site does not use advertising or tracking cookies. An administrative cookie is set only when our team signs in to the private lead desk.",
  ],
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-ink px-6 py-20 text-bone md:py-28">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm text-bone/60 transition hover:text-brass">
          ← Back to home
        </Link>
        <h1 className="mt-8 font-display text-4xl leading-tight md:text-6xl">
          Privacy <span className="italic text-brass">policy</span>
        </h1>
        <p className="mt-5 text-bone/70">
          Short version: we collect only what we need to answer you, we never sell
          it, and you can ask us to delete it whenever you like.
        </p>
        <p className="mt-3 text-xs text-bone/55">
          Last updated: December 2026 · Applies to vdp.ng
        </p>

        <div className="mt-12 space-y-10">
          {SECTIONS.map(([title, body], i) => (
            <section key={title}>
              <h2 className="flex items-baseline gap-3 font-display text-2xl">
                <span className="text-sm text-brass">{String(i + 1).padStart(2, "0")}</span>
                {title}
              </h2>
              <p className="mt-3 leading-relaxed text-bone/75">{body}</p>
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-brass">
            Reach us
          </div>
          <ul className="mt-4 space-y-1.5 text-bone/75">
            <li>{BRAND.phone}</li>
            <li>
              <a href={`mailto:${BRAND.email}`} className="hover:text-brass">
                {BRAND.email}
              </a>
            </li>
            <li>{BRAND.address}</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
