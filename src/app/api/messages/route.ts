import { db } from "@/db";
import { messages } from "@/db/schema";

export const dynamic = "force-dynamic";

const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => t > now - 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  if (list.length > 8) {
    return Response.json({ error: "Too many messages. Please try again shortly." }, { status: 429 });
  }

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400 });

  // Honeypot
  if (typeof body.website === "string" && body.website) return Response.json({ ok: true });

  const email = typeof body.email === "string" ? body.email.trim().slice(0, 160) : "";
  const subject = typeof body.subject === "string" ? body.subject.trim().slice(0, 200) : "";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (subject.length < 3) {
    return Response.json({ error: "Please add a short subject." }, { status: 400 });
  }
  if (message.length < 10) {
    return Response.json({ error: "Please tell us a little more (10 characters or more)." }, { status: 400 });
  }

  try {
    await db.insert(messages).values({ email, subject, message });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("message insert failed", err);
    return Response.json(
      { error: "We couldn't send that. Please email enquiries@vdp.ng instead." },
      { status: 500 },
    );
  }
}
