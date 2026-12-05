import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookButton, PlanButton } from "@/components/BookButton";
import { Eyebrow, Reveal, WordReveal } from "@/components/ui";
import { AMENITIES, OFFERS, OFFER_IMAGES, getOffer, offerLabel } from "@/data/vdp";
import { naira, nairaM } from "@/lib/format";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return OFFERS.map((o) => ({ slug: o.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const offer = getOffer(slug);
  if (!offer) return { title: "Offer not found — Villas De Paradis" };
  return {
    title: `${offer.title}, ${offer.district} — Villas De Paradis`,
    description: `${offer.beds}-bedroom ${offer.type.toLowerCase()} in ${offer.district}, Abuja. ${offer.perk}`,
  };
}

export default async function OfferDetailPage({ params }: Props) {
  const { slug } = await params;
  const offer = getOffer(slug);
  if (!offer) notFound();

  const related = OFFERS.filter((o) => o.id !== offer.id).slice(0, 3);
  const outright = offer.price !== null;
  const specs: [string, string][] = [
    ["Building type", offer.type],
    ["Bedrooms", String(offer.beds)],
    ["Location", `${offer.district}, Abuja`],
    ["Price", outright ? `${nairaM(offer.price!)} outright` : `${nairaM(offer.deposit ?? 0)} deposit`],
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-24 pt-40 md:pb-32 md:pt-52">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(255,255,255,0.08),transparent_55%)]" />
        <div className="relative mx-auto max-w-[1400px] px-6 md:px-14">
          <Link
            href="/offers"
            className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bone/55 transition hover:text-bone"
          >
            ← All offers
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/20 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-brass">
              {offer.district}
            </span>
            <span className="text-[11px] uppercase tracking-[0.24em] text-bone/45">
              {offer.type} · {offer.beds} bedroom{offer.beds > 1 ? "s" : ""}
            </span>
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[1] text-bone">
            <WordReveal text={`${offer.title} in *${offer.district}.*`} delay={0.1} />
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <div>
              <div className="font-display text-5xl text-brass md:text-6xl">
                {outright ? nairaM(offer.price!) : nairaM(offer.deposit ?? 0)}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.24em] text-bone/50">
                {outright ? "outright price" : "initial deposit"}
              </div>
            </div>
            <div className="h-14 w-px bg-white/15" />
            <div className="max-w-xs text-sm leading-snug text-bone/60">{offer.perk}</div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Residence",
            name: `${offer.title}, ${offer.district}`,
            description: offer.perk,
            address: {
              "@type": "PostalAddress",
              addressLocality: offer.district,
              addressRegion: "Abuja",
              addressCountry: "NG",
            },
            numberOfRooms: offer.beds,
            floorSize: { "@type": "QuantitativeValue", unitText: "bedroom" },
            offers: outright
              ? {
                  "@type": "Offer",
                  priceCurrency: "NGN",
                  price: String(offer.price),
                  availability: "https://schema.org/InStock",
                }
              : {
                  "@type": "Offer",
                  priceCurrency: "NGN",
                  price: String(offer.deposit ?? 0),
                  description: `Initial deposit, balance over ${offer.termMonths ?? 12} months`,
                  availability: "https://schema.org/InStock",
                },
          }),
        }}
      />
      <section className="bg-ink pb-8">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <div className="relative overflow-hidden rounded-[1.75rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={OFFER_IMAGES[offer.image]}
                alt={offerLabel(offer)}
                className="h-[46vh] w-full object-cover md:h-[64vh]"
              />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Specs + story */}
      <section className="bg-ink py-16 md:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <Eyebrow className="text-brass">Specification</Eyebrow>
            <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {specs.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bone/50">
                    {k}
                  </dt>
                  <dd className="font-display text-xl text-bone">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton offerId={offer.id} size="lg" label="Book this home" />
              {outright && <PlanButton offerId={offer.id} label="Payment plan" />}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Eyebrow className="text-brass">About this residence</Eyebrow>
            <div className="mt-8 space-y-5 text-base leading-[1.85] text-bone/70 md:text-lg">
              <p className="text-bone/90">
                A {offer.beds}-bedroom {offer.type.toLowerCase()} in {offer.district} — one of
                Abuja&apos;s prime residential corridors, positioned for both living well and
                holding value.
              </p>
              <p>
                {offer.perk}. As with every Villas De Paradis residence, this home is delivered at
                30% below the prevailing market rate for the district, with a structure that lets
                you take the position without straining your cash.
              </p>
              <p>
                Interiors are finished to our standard specification: full-height glazing with
                mullioned frames, stone-topped wet areas, a fitted kitchen, and the estate amenities
                — pool, gym, 24-hour power and secured access — shared by every resident.
              </p>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
                  How people buy this one
                </div>
                <p className="mt-3 text-sm leading-relaxed text-bone/65">
                  {outright
                    ? "Buy outright for the best entry price, or take a reduced deposit and spread the balance over 12 to 18 months."
                    : "Secure it with the published initial deposit, then settle the balance over 12 months on our standard plan."}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-forest py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <Eyebrow className="text-brass">Included in the estate</Eyebrow>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {AMENITIES.map((a, i) => (
              <Reveal key={a} delay={i * 0.04} y={14}>
                <span className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-bone/85">
                  {a}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-display text-3xl text-bone md:text-5xl">
              You may also <span className="italic text-brass">like</span>
            </h2>
            <Link
              href="/offers"
              className="flex items-center gap-2 text-sm font-semibold text-bone/70 transition hover:text-bone"
            >
              All offers <ArrowRight />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/offers/${r.id}`}
                className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-moss"
              >
                <div className="relative h-44 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={OFFER_IMAGES[r.image]}
                    alt={offerLabel(r)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-moss to-transparent" />
                </div>
                <div className="p-5">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brass">
                    {r.district}
                  </div>
                  <div className="mt-1.5 font-display text-xl text-bone">{r.title}</div>
                  <div className="mt-2 text-sm text-bone/55">
                    {r.price !== null ? `${nairaM(r.price)} outright` : `${naira(r.deposit ?? 0)} deposit`}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
