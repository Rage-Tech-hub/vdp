import { OFFERS } from "@/data/vdp";

export default function NotFound() {
  const suggestions = [
    { href: "#offers", label: "Browse exclusive offers" },
    { href: "#match", label: "Find my villa" },
    { href: "#book", label: "Book a private inspection" },
  ];

  return (
    <main className="flex min-h-screen flex-col justify-center bg-ink px-6 py-24 text-bone">
      <div className="mx-auto max-w-xl">
        <div className="font-display text-7xl text-brass">404</div>
        <h1 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
          This page has moved out.
        </h1>
        <p className="mt-4 text-bone/70">
          The page you were looking for isn&apos;t here. Our homes, however, are —
          in Katampe, Dakibyu, Durumi, Gudu, Mbora and Games Village.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {suggestions.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="rounded-full border border-white/20 px-5 py-2.5 text-sm transition hover:border-brass hover:text-brass"
            >
              {s.label}
            </a>
          ))}
        </div>
        <dl className="mt-10 grid gap-4 border-t border-white/10 pt-8 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-brass">Call</dt>
            <dd className="mt-1">+234 700 123 9004</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-brass">Email</dt>
            <dd className="mt-1">enquiries@vdp.ng</dd>
          </div>
        </dl>
        <p className="mt-8 text-xs text-bone/50">
          {OFFERS.length} residences currently listed.
        </p>
      </div>
    </main>
  );
}
