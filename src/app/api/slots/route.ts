import { and, count, inArray, isNotNull } from "drizzle-orm";
import { db } from "@/db";
import { inspections } from "@/db/schema";
import { SLOTS, SLOT_CAPACITY } from "@/data/vdp";
import { inspectionDays } from "@/lib/dates";

export const dynamic = "force-dynamic";

/** Remaining inspection capacity for the next two weeks of bookable days. */
export async function GET() {
  const days = inspectionDays(14);
  const availability: Record<string, Record<string, number>> = {};
  for (const d of days) {
    availability[d] = Object.fromEntries(SLOTS.map((s) => [s.id, SLOT_CAPACITY]));
  }

  try {
    const rows = await db
      .select({
        date: inspections.visitDate,
        slot: inspections.slot,
        n: count(),
      })
      .from(inspections)
      .where(and(inArray(inspections.visitDate, days), isNotNull(inspections.slot)))
      .groupBy(inspections.visitDate, inspections.slot);

    for (const r of rows) {
      if (!r.date || !r.slot || !availability[r.date]) continue;
      availability[r.date][r.slot] = Math.max(0, SLOT_CAPACITY - Number(r.n));
    }
  } catch (err) {
    console.error("slots query failed", err);
  }

  return Response.json({ days, capacity: SLOT_CAPACITY, availability });
}
