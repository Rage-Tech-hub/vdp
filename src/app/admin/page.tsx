import { createHash, timingSafeEqual } from "node:crypto";
import { count, desc, eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { inspections, subscribers } from "@/db/schema";
import { getOffer, offerLabel, SLOTS } from "@/data/vdp";

export const dynamic = "force-dynamic";
export const metadata = { title: "Lead desk — Villas De Paradis", robots: { index: false } };

const COOKIE = "vdp_admin";
const sessionToken = () =>
  createHash("sha256")
    .update(`vdp-admin:${process.env.ADMIN_PASSWORD ?? ""}`)
    .digest("hex");

async function isAuthed() {
  if (!process.env.ADMIN_PASSWORD) return false;
  const value = (await cookies()).get(COOKIE)?.value ?? "";
  const a = Buffer.from(value);
  const b = Buffer.from(sessionToken());
  return a.length === b.length && timingSafeEqual(a, b);
}

async function login(formData: FormData) {
  "use server";
  const pw = String(formData.get("password") ?? "");
  const expected = process.env.ADMIN_PASSWORD;
  if (expected) {
    const a = createHash("sha256").update(pw).digest();
    const b = createHash("sha256").update(expected).digest();
    if (timingSafeEqual(a, b)) {
      (await cookies()).set(COOKIE, sessionToken(), {
        httpOnly: true,
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 8,
      });
    }
  }
  redirect("/admin");
}

async function logout() {
  "use server";
  (await cookies()).delete(COOKIE);
  redirect("/admin");
}

async function markContacted(formData: FormData) {
  "use server";
  if (!(await isAuthed())) redirect("/admin");
  const id = Number(formData.get("id"));
  if (Number.isInteger(id)) {
    await db.update(inspections).set({ status: "contacted" }).where(eq(inspections.id, id));
  }
  redirect("/admin");
}

export default async function AdminPage() {
  if (!(await isAuthed())) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ink px-6 text-bone">
        <form action={login} className="w-full max-w-sm rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <div className="font-display text-3xl">Lead desk</div>
          <p className="mt-2 text-sm text-bone/55">
            {process.env.ADMIN_PASSWORD
              ? "Enter the admin password to view inspection requests."
              : "Set the ADMIN_PASSWORD environment variable to enable this page."}
          </p>
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            disabled={!process.env.ADMIN_PASSWORD}
            className="mt-6 w-full rounded-full border border-white/15 bg-transparent px-5 py-3 outline-none focus:border-brass"
          />
          <button
            disabled={!process.env.ADMIN_PASSWORD}
            className="mt-4 w-full rounded-full bg-brass py-3 font-semibold text-ink disabled:opacity-40"
          >
            Enter
          </button>
        </form>
      </main>
    );
  }

  const [rows, [{ n: subs }], [{ n: total }]] = await Promise.all([
    db.select().from(inspections).orderBy(desc(inspections.createdAt)).limit(200),
    db.select({ n: count() }).from(subscribers),
    db.select({ n: count() }).from(inspections),
  ]);
  const fresh = rows.filter((r) => r.status === "new").length;

  return (
    <main className="min-h-screen bg-ink px-6 py-10 text-bone md:px-12">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brass">Villas De Paradis</div>
            <h1 className="mt-2 font-display text-5xl">Lead desk</h1>
          </div>
          <form action={logout}>
            <button className="rounded-full border border-white/20 px-5 py-2 text-sm hover:border-white/50">Sign out</button>
          </form>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            ["Total requests", total],
            ["Awaiting contact", fresh],
            ["Newsletter subscribers", subs],
          ].map(([k, v]) => (
            <div key={String(k)} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="font-display text-5xl text-brass">{v}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-bone/50">{k}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-white/[0.04] text-[11px] uppercase tracking-[0.2em] text-bone/50">
              <tr>
                {["Ref", "Name", "Phone", "Home", "Type", "When", "Intent", "Status", ""].map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {rows.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-4 py-10 text-center text-bone/40">
                    No requests yet. They will appear here the moment someone books.
                  </td>
                </tr>
              )}
              {rows.map((r) => {
                const offer = getOffer(r.offerId);
                const slot = SLOTS.find((s) => s.id === r.slot);
                return (
                  <tr key={r.id} className="align-top hover:bg-white/[0.02]">
                    <td className="px-4 py-3 font-mono text-xs text-brass">{r.reference}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold">{r.fullName}</div>
                      {r.email && <div className="text-xs text-bone/50">{r.email}</div>}
                      {r.message && <div className="mt-1 max-w-xs text-xs text-bone/45">{r.message}</div>}
                    </td>
                    <td className="px-4 py-3">
                      <a href={`tel:${r.phone}`} className="hover:text-brass">{r.phone}</a>
                    </td>
                    <td className="px-4 py-3">{offer ? offerLabel(offer) : "—"}</td>
                    <td className="px-4 py-3 capitalize">{r.mode.replace("_", " ")}</td>
                    <td className="px-4 py-3">{r.visitDate ? `${r.visitDate} · ${slot?.label ?? r.slot}` : "Call back"}</td>
                    <td className="px-4 py-3 capitalize">{r.intent}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-3 py-1 text-xs ${r.status === "new" ? "bg-brass/20 text-brass-soft" : "bg-white/10 text-bone/60"}`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {r.status === "new" && (
                        <form action={markContacted}>
                          <input type="hidden" name="id" value={r.id} />
                          <button className="text-xs text-bone/60 underline-offset-4 hover:text-brass hover:underline">
                            Mark contacted
                          </button>
                        </form>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
