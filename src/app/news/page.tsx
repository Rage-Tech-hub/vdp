import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { BookButton } from "@/components/BookButton";
import { Eyebrow, Reveal, WordReveal } from "@/components/ui";
import { ARTICLES } from "@/data/journal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Journal — Villas De Paradis",
  description:
    "Market notes, investment thinking and guides to buying well in Abuja — from the Villas De Paradis team.",
};

function formatDate(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${days[d.getUTCDay()]}, ${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export default function NewsPage() {
  const featured = ARTICLES[0];
  const rest = ARTICLES.slice(1);

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes on buying *well* in Abuja."
        lead="Market thinking, investment reasoning and practical guides — written for people who intend to hold, not to flip."
        meta={`${ARTICLES.length} articles | Market · Investment · Guides · Living`}
      />

      {/* Featured */}
      <section className="bg-ink pb-8 pt-16 md:pt-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <Link
            href={`/news/${featured.slug}`}
            className="group grid gap-8 rounded-[1.75rem] border border-white/10 bg-moss p-6 md:grid-cols-[1.1fr_1fr] md:gap-12 md:p-10"
          >
            <div className="relative overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/properties/interior-living.jpg"
                alt="Interior of a Villas De Paradis residence"
                className="h-64 w-full object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-105 md:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-moss/70 to-transparent" />
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-brass">
                <span>{featured.category}</span>
                <span className="h-px w-8 bg-white/25" />
                <span className="text-bone/45">{formatDate(featured.date)}</span>
                <span className="text-bone/45">{featured.readMinutes} min read</span>
              </div>
              <h2 className="mt-6 font-display text-3xl leading-[1.08] text-bone md:text-5xl">
                {featured.title}
              </h2>
              <p className="mt-5 max-w-lg text-bone/65">{featured.standfirst}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-bone transition group-hover:text-brass">
                Read the article
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Index */}
      <section className="bg-ink py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <Eyebrow className="text-brass">Latest</Eyebrow>
          <div className="mt-10 border-t border-white/10">
            {rest.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.06} y={20}>
                <Link
                  href={`/news/${a.slug}`}
                  className="group grid items-baseline gap-4 border-b border-white/10 py-8 transition-colors hover:bg-white/[0.03] md:grid-cols-[70px_1.6fr_1fr_auto] md:gap-8 md:py-10"
                >
                  <span className="font-display text-2xl text-bone/30 transition-colors group-hover:text-brass">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-display text-2xl leading-snug text-bone transition-colors group-hover:text-brass-soft md:text-3xl">
                      {a.title}
                    </span>
                    <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.24em] text-brass">
                      {a.category}
                    </span>
                  </span>
                  <span className="text-sm leading-relaxed text-bone/55">{a.standfirst}</span>
                  <span className="whitespace-nowrap text-[11px] uppercase tracking-[0.2em] text-bone/45">
                    {formatDate(a.date)}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Investor quote + CTA */}
      <section className="bg-moss py-24 md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal>
            <Eyebrow className="text-brass">From an owner</Eyebrow>
            <blockquote className="pull-quote mt-8 text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.3] text-bone">
              &ldquo;I&apos;ve always known about the high appreciation rates of homes in Abuja, but
              I never expected over 30% returns in just 2 years. That&apos;s my current takeout on
              my Villas home.&rdquo;
            </blockquote>
            <div className="mt-7 text-[11px] font-semibold uppercase tracking-[0.3em] text-bone/50">
              Villas De Paradis investor
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="font-display text-3xl leading-tight text-bone md:text-4xl">
              Enter at a low point, exit at a high point.
            </h3>
            <p className="mt-5 text-bone/65">
              We offer a rare opportunity to enter the market early and enjoy exceptional returns.
              Our clientele of discerning investors are already reaping the rewards.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton size="lg" label="Request a call back" />
              <Link
                href="/offers"
                className="inline-flex items-center rounded-full border border-white/25 px-8 py-4 text-[15px] font-semibold transition hover:border-white/60"
              >
                View offers
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-center md:py-28">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-display text-3xl text-bone md:text-5xl">
            Get these in your <span className="italic text-brass">inbox</span> first.
          </h2>
          <p className="mt-5 text-bone/60">
            New releases and market notes go to our newsletter before they go anywhere else.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <BookButton size="lg" label="Join the list" />
            <WordReveal text="No noise. Unsubscribe anytime." delay={0.3} />
          </div>
        </div>
      </section>
    </>
  );
}
