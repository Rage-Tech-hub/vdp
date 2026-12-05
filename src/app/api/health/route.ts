import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

/**
 * Bounded retry so a database that is still coming up (or a brief cold-start
 * hiccup) does not report an unhealthy app. Gives up after ~1.6s, well inside
 * any request timeout.
 */
async function pingDatabase() {
  for (let attempt = 0; attempt < 4; attempt++) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, 400));
    try {
      await db.execute(sql`select 1`);
      return true;
    } catch {
      /* retry */
    }
  }
  return false;
}

export async function GET() {
  const ok = await pingDatabase();
  if (!ok) return Response.json({ ok: false }, { status: 500 });
  return Response.json({ ok: true });
}
