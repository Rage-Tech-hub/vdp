import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { BookButton } from "@/components/BookButton";
import { Counter, Eyebrow, Reveal, WordReveal } from "@/components/ui";
import { AMENITIES, REASONS, TESTIMONIALS } from "@/data/vdp";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About us — Villas De Paradis",
  description:
    "The incomparable masters of villas. Over 2,500 world-class homes delivered in Abuja at 30% below the prevailing market rate.",
};

const STATS = [
  { to: 4, suffix: "+", label: "Prime locations", note: "Across Abuja" },
  { to: 100, suffix: "+", label: "Happy customers", note: "Owners & investors" },
  { to: 130, suffix: "", prefix: "$", label: "Revenue generated", note: "Millions, USD" },
  { to: 1500, suffix: "+", label: "Homes built", note: "And counting" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title="The incomparable masters of *villas.*"
        lead="...your firsthand experience of exquisite luxury. Luxury, quality, and affordability — delivered by a team that decided accessibility mattered more than margin."
        meta="Established in Abuja | 2,500+ homes delivered | 30% below market"
      />

      {/* Long-form story */}
      <section className="bg-ink py-20 md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow className="text-brass">Our story</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.6rem)] leading-[1.05] text-bone">
              Why 90% of Abuja&apos;s wealthiest can&apos;t say no to us
            </h2>
          </div>
          <Reveal>
            <div className="space-y-6 text-base leading-[1.85] text-bone/70 md:text-lg">
              <p className="text-bone/90">
                A few years ago, we decided to make our processes more efficient.
              </p>
              <p>
                It is no secret that Abuja is home to some of the wealthiest people in Nigeria — and,
                like you, what they all have in common is the need for the best at a steal, without
                stress. So we decided to focus on accessibility and affordability rather than just
                profit. Our financial and technical team went to work and designed a creative way to
                give you great quality homes at costs that make sense to your pocket.
              </p>
              <p>
                Today we have delivered over 2,500 enviable, world-class edifices at a price 30%
                less than the prevalent market price — making it possible for a thousand-plus
                investors to conveniently own high-quality homes in Abuja&apos;s prime locations.
                Customers who keyed in early have made huge returns, and they keep coming back to
                buy more.
              </p>
              <p className="text-bone/90">This time, we want to double that profit for you.</p>
              <div className="flex flex-wrap gap-3 pt-4">
                <BookButton label="Schedule a visit" size="lg" />
                <Link
                  href="/offers"
                  className="inline-flex items-center rounded-full border border-white/25 px-8 py-4 text-[15px] font-semibold transition hover:border-white/60"
                >
                  View offers
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pull quote */}
      <section className="relative overflow-hidden bg-moss py-24 md:py-36">
        <div className="mx-auto max-w-4xl px-6 text-center md:px-14">
          <Reveal>
            <blockquote className="pull-quote text-[clamp(1.6rem,3.4vw,3rem)] leading-[1.25] text-bone">
              &ldquo;Moving to Abuja was a tough decision. Finding a home in a good location was
              tougher. But the moment we stepped into our Villas home, we felt at peace and knew we
              had made the right decision.&rdquo;
            </blockquote>
            <div className="mt-8 text-[11px] font-semibold uppercase tracking-[0.3em] text-bone/50">
              A Villas homeowner
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reasons */}
      <section className="bg-ink py-24 md:py-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <div className="max-w-3xl">
            <Eyebrow className="text-brass">Why choose us</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[1.02] text-bone">
              <WordReveal text="Homes that are *strategically* located, honestly priced." />
            </h2>
            <p className="mt-6 max-w-xl text-bone/65">
              Easy access to shopping centres, restaurants, recreational facilities, some of the
              best schools in the city — and a breezy commute to work.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06} y={24} className="bg-ink p-8 md:p-10">
                <div className="font-display text-5xl text-bone">{r.stat}</div>
                <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
                  {r.statLabel}
                </div>
                <h3 className="mt-5 font-display text-2xl text-bone">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/60">{r.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-forest py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <Eyebrow className="text-brass">By the numbers</Eyebrow>
          <div className="mt-12 grid grid-cols-2 gap-10 md:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} y={24}>
                <div className="font-display text-6xl leading-none text-bone md:text-7xl">
                  <Counter to={s.to} prefix={s.prefix ?? ""} suffix={s.suffix} />
                </div>
                <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
                  {s.label}
                </div>
                <div className="mt-2 text-sm text-bone/50">{s.note}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities strip */}
      <section className="bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <Eyebrow className="text-brass">In every estate</Eyebrow>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {AMENITIES.map((a, i) => (
              <Reveal key={a} delay={i * 0.04} y={14}>
                <span className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-bone/80">
                  {a}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-moss py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <Eyebrow className="text-brass">In their words</Eyebrow>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.07} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                <blockquote className="pull-quote text-xl leading-relaxed text-bone md:text-2xl">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brass font-display text-lg text-ink">
                    {t.name.replace(/[^A-Za-z ]/g, "").split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </span>
                  <div>
                    <div className="font-semibold text-bone">{t.name}</div>
                    <div className="text-xs text-bone/50">{t.role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-ink py-28 text-center md:py-40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(255,255,255,0.1),transparent_60%)]" />
        <div className="relative mx-auto max-w-3xl px-6">
          <h2 className="font-display text-[clamp(2.2rem,5vw,4.6rem)] leading-[1.02] text-bone">
            <WordReveal text="Take the first step towards owning your *dream home.*" />
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-bone/65">
            A remarkable collection of affordable luxury homes in Abuja&apos;s most coveted
            locations — designed to blend opulence, comfort and affordability.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <BookButton size="lg" label="Request a call back" />
            <Link
              href="/offers"
              className="inline-flex items-center rounded-full border border-white/25 px-8 py-4 text-[15px] font-semibold transition hover:border-white/60"
            >
              See all offers
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
