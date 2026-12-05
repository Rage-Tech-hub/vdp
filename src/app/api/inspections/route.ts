import { randomBytes } from "node:crypto";
import { and, count, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { inspections } from "@/db/schema";
import { OFFERS, SLOTS, SLOT_CAPACITY } from "@/data/vdp";
import { addDays, isValidDateString, lagosToday, weekday } from "@/lib/dates";

export const dynamic = "force-dynamic";

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
function makeReference() {
  const bytes = randomBytes(6);
  let out = "VDP-";
  for (const b of bytes) out += ALPHABET[b % ALPHABET.length];
  return out;
}

// Light in-memory throttle: 8 submissions / 10 minutes / IP.
const hits = new Map<string, number[]>();
function throttled(ip: string) {
  const now = Date.now();
  const windowStart = now - 10 * 60 * 1000;
  const list = (hits.get(ip) ?? []).filter((t) => t > windowStart);
  list.push(now);
  hits.set(ip, list);
  return list.length > 8;
}

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (throttled(ip)) {
    return Response.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400 });

  // Honeypot: real people never fill this in.
  if (str(body.website, 50)) return Response.json({ ok: true, reference: "VDP-OK" });

  const fullName = str(body.fullName, 120);
  const phone = str(body.phone, 32);
  const email = str(body.email, 160);
  const message = str(body.message, 1200);
  const planSummary = str(body.planSummary, 600);
  const offerRaw = str(body.offerId, 64);
  const intent = body.intent === "invest" ? "invest" : "live";
  const mode =
    body.mode === "video" ? "video" : body.mode === "callback" ? "callback" : "in_person";

  if (fullName.length < 2) {
    return Response.json({ error: "Please tell us your name." }, { status: 400 });
  }
  const digits = phone.replace(/\D/g, "");
  if (!/^[+\d\s()-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    return Response.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "That email address looks off." }, { status: 400 });
  }
  const offerId = OFFERS.some((o) => o.id === offerRaw) ? offerRaw : null;

  let visitDate: string | null = null;
  let slot: string | null = null;
  if (mode !== "callback") {
    const d = str(body.visitDate, 10);
    const s = str(body.slot, 8);
    const min = addDays(lagosToday(), 1);
    const max = addDays(lagosToday(), 30);
    if (!isValidDateString(d) || d < min || d > max || weekday(d) === 0) {
      return Response.json({ error: "Please choose a valid inspection date." }, { status: 400 });
    }
    if (!SLOTS.some((x) => x.id === s)) {
      return Response.json({ error: "Please choose a time slot." }, { status: 400 });
    }
    visitDate = d;
    slot = s;
  }

  try {
    for (let attempt = 0; attempt < 4; attempt++) {
      const reference = makeReference();
      try {
        const result = await db.transaction(async (tx) => {
          if (visitDate && slot) {
            // Serialize concurrent bookings for the same slot.
            await tx.execute(
              sql`select pg_advisory_xact_lock(hashtext(${`${visitDate}|${slot}`}))`,
            );
            const [{ n }] = await tx
              .select({ n: count() })
              .from(inspections)
              .where(and(eq(inspections.visitDate, visitDate), eq(inspections.slot, slot)));
            if (Number(n) >= SLOT_CAPACITY) return { full: true as const };
          }
          await tx.insert(inspections).values({
            reference,
            fullName,
            phone,
            email: email || null,
            offerId,
            intent,
            mode,
            visitDate,
            slot,
            message: message || null,
            planSummary: planSummary || null,
          });
          return { full: false as const };
        });

        if (result.full) {
          return Response.json(
            { error: "That slot has just been taken. Please pick another time." },
            { status: 409 },
          );
        }
        return Response.json({ ok: true, reference, visitDate, slot, mode });
      } catch (err) {
        const code = (err as { code?: string; cause?: { code?: string } }).code ??
          (err as { cause?: { code?: string } }).cause?.code;
        if (code === "23505") continue; // reference collision — retry
        throw err;
      }
    }
    throw new Error("reference generation exhausted");
  } catch (err) {
    console.error("inspection insert failed", err);
    return Response.json(
      { error: "We couldn't save your request. Please call us on +234 700 123 9004." },
      { status: 500 },
    );
  }
}
