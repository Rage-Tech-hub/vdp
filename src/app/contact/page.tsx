import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { BookButton } from "@/components/BookButton";
import { Eyebrow, Reveal, WordReveal } from "@/components/ui";
import { BRAND } from "@/data/vdp";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact us — Villas De Paradis",
  description:
    "Want to own your dream home? Talk to the Villas De Paradis team in Abuja — call, email, WhatsApp or send a message.",
};

const SOCIALS = [
  { short: "Fb.", label: "Facebook", href: BRAND.social.facebook },
  { short: "Tw.", label: "X", href: BRAND.social.x },
  { short: "Ins.", label: "Instagram", href: BRAND.social.instagram },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Want to own your dream *home?* Let's talk."
        lead="Reach us in any of the channels below and we will respond to you as soon as possible — usually the same working day."
        meta="Abuja, Nigeria | Mon – Sat, 9am – 6pm"
      />

      <section className="bg-ink py-16 md:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-6 md:px-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          {/* Channels */}
          <div>
            <Eyebrow className="text-brass">Reach us</Eyebrow>

            <div className="mt-9 space-y-px overflow-hidden rounded-3xl border border-white/10">
              <Channel label="Call us directly" value={BRAND.phone} href={`tel:${BRAND.phoneRaw}`} />
              <Channel label="Email us directly" value={BRAND.email} href={`mailto:${BRAND.email}`} />
              <Channel label="WhatsApp" value={BRAND.phoneRaw} href={`https://wa.me/${BRAND.whatsapp}`} />
              <Channel label="Find us" value={BRAND.address} href="https://maps.google.com/?q=Games+Village+Abuja" />
            </div>

            <div className="mt-10">
              <Eyebrow className="text-brass">Follow us</Eyebrow>
              <div className="mt-5 flex flex-wrap gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.short}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 transition hover:border-bone"
                  >
                    <span className="font-display text-xl text-bone">{s.short}</span>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-bone/45 transition group-hover:text-bone/80">
                      {s.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
                Prefer to visit?
              </div>
              <p className="mt-4 text-bone/65">
                Book a private inspection and we&apos;ll walk you through the home and the estate at
                a time that suits you.
              </p>
              <div className="mt-6">
                <BookButton size="lg" label="Book a visit" />
              </div>
            </div>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <ContactForm />
            <div className="mt-10 rounded-3xl overflow-hidden border border-white/10">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/properties/estate-streetscape.jpg"
                  alt="A Villas De Paradis residence in Abuja"
                  className="h-56 w-full object-cover md:h-72"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brass">
                    Head office
                  </div>
                  <div className="mt-1.5 font-display text-lg text-bone md:text-xl">
                    {BRAND.address}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative overflow-hidden bg-moss py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(255,255,255,0.08),transparent_55%)]" />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.05] text-bone">
            <WordReveal text="Want to be a step ahead in the Abuja *real estate market?*" />
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-bone/65">
            Subscribe to our exclusive newsletter for more info on how investing in VDP can benefit
            you.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <BookButton size="lg" label="Subscribe" />
            <Link
              href="/news"
              className="inline-flex items-center rounded-full border border-white/25 px-8 py-4 text-[15px] font-semibold transition hover:border-white/60"
            >
              Read the journal
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Channel({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="group flex flex-col gap-1.5 bg-white/[0.03] px-6 py-5 transition hover:bg-white/[0.07]"
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brass">{label}</span>
      <span className="font-display text-xl text-bone transition group-hover:text-brass-soft md:text-2xl">
        {value}
      </span>
    </a>
  );
}
