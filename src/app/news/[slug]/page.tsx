import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookButton } from "@/components/BookButton";
import { Eyebrow, Reveal } from "@/components/ui";
import { ARTICLES, getArticle } from "@/data/journal";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found — Villas De Paradis" };
  return { title: `${article.title} — Villas De Paradis Journal`, description: article.standfirst };
}

function formatDate(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const others = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.standfirst,
            datePublished: article.date,
            dateModified: article.date,
            articleSection: article.category,
            publisher: { "@type": "Organization", name: "Villas De Paradis", url: "https://vdp.ng" },
            mainEntityOfPage: `https://vdp.ng/news/${article.slug}`,
          }),
        }}
      />

      <article className="bg-ink pb-8 pt-40 md:pt-52">
        <header className="mx-auto max-w-3xl px-6 md:px-8">
          <Link
            href="/news"
            className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bone/55 transition hover:text-bone"
          >
            ← Journal
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-brass">
            <span>{article.category}</span>
            <span className="h-px w-8 bg-white/25" />
            <span className="text-bone/45">{formatDate(article.date)}</span>
            <span className="text-bone/45">{article.readMinutes} min read</span>
          </div>
          <h1 className="mt-7 font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.06] text-bone">
            {article.title}
          </h1>
          <p className="mt-7 border-l-2 border-brass pl-6 text-lg leading-relaxed text-bone/70">
            {article.standfirst}
          </p>
        </header>

        <div className="mx-auto mt-14 max-w-[1400px] px-6 md:px-14">
          <div className="relative overflow-hidden rounded-[1.75rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/properties/interior-minimal.jpg"
              alt="A Villas De Paradis residence"
              className="h-[38vh] w-full object-cover md:h-[56vh]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-16 md:px-8 md:py-20">
          {article.body.map((para, i) => (
            <Reveal key={i} delay={i * 0.05} y={18}>
              <p
                className={`leading-[1.9] text-bone/75 md:text-lg ${
                  i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-brass" : "mt-7"
                }`}
              >
                {para}
              </p>
            </Reveal>
          ))}

          <div className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <Eyebrow className="text-brass">Ready when you are</Eyebrow>
            <h2 className="mt-5 font-display text-3xl text-bone md:text-4xl">
              See the homes this article is about.
            </h2>
            <div className="mt-7 flex flex-wrap gap-3">
              <BookButton size="lg" />
              <Link
                href="/offers"
                className="inline-flex items-center rounded-full border border-white/25 px-8 py-4 text-[15px] font-semibold transition hover:border-white/60"
              >
                Browse offers
              </Link>
            </div>
          </div>
        </div>
      </article>

      <section className="bg-forest py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <Eyebrow className="text-brass">Keep reading</Eyebrow>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((a) => (
              <Link
                key={a.slug}
                href={`/news/${a.slug}`}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-brass/50"
              >
                <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brass">
                  {a.category}
                </div>
                <div className="mt-4 font-display text-2xl leading-snug text-bone transition group-hover:text-brass-soft">
                  {a.title}
                </div>
                <div className="mt-4 text-sm text-bone/55">{a.readMinutes} min read</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
