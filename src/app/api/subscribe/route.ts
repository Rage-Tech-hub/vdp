import { db } from "@/db";
import { subscribers } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { email?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase().slice(0, 160) : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  try {
    await db.insert(subscribers).values({ email }).onConflictDoNothing();
    return Response.json({ ok: true });
  } catch (err) {
    console.error("subscribe failed", err);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
