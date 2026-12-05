"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { scrollToId } from "./SmoothScroll";

export type Intent = "live" | "invest";
export type VisitMode = "in_person" | "video" | "callback";

export type BookingPrefill = {
  offerId: string | null;
  intent: Intent | null;
  mode: VisitMode | null;
  note: string;
  /** Changes on every `book()` call so the form can react to repeat clicks */
  nonce: number;
};

type BookOptions = {
  offerId?: string | null;
  intent?: Intent;
  mode?: VisitMode;
  note?: string;
};

type PlanTarget = { offerId: string | null; nonce: number };

const Ctx = createContext<{
  prefill: BookingPrefill;
  book: (opts?: BookOptions) => void;
  planTarget: PlanTarget;
  openPlan: (offerId: string) => void;
}>({
  prefill: { offerId: null, intent: null, mode: null, note: "", nonce: 0 },
  book: () => {},
  planTarget: { offerId: null, nonce: 0 },
  openPlan: () => {},
});

/**
 * The booking form and the payment-plan studio live on the home page, but
 * their triggers sit on every page. When a trigger fires somewhere the target
 * section doesn't exist, the visitor's choices are carried to the home page
 * via sessionStorage and they are navigated across.
 */
function carryAcross(key: string, payload: unknown, target: "/#book" | "/#plan") {
  try {
    sessionStorage.setItem(key, JSON.stringify(payload));
  } catch {
    /* storage unavailable — still navigate */
  }
  window.location.href = target;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [prefill, setPrefill] = useState<BookingPrefill>({
    offerId: null,
    intent: null,
    mode: null,
    note: "",
    nonce: 0,
  });
  const [planTarget, setPlanTarget] = useState<PlanTarget>({
    offerId: null,
    nonce: 0,
  });

  // A trigger on another page may have carried choices across before the
  // visitor landed here (see `carryAcross`). Restore them once, after mount,
  // so the booking form and plan studio receive them through context.
  useEffect(() => {
    // Deferred a frame: a mount-time read of sessionStorage is a one-off, and
    // deferring keeps it out of the render/hydration pass.
    const id = requestAnimationFrame(() => {
      try {
        const raw = sessionStorage.getItem("vdp-prefill");
        if (raw) {
          sessionStorage.removeItem("vdp-prefill");
          const saved = JSON.parse(raw) as {
            offerId?: string | null;
            intent?: Intent | null;
            mode?: VisitMode | null;
            note?: string | null;
          };
          setPrefill({
            offerId: saved.offerId ?? null,
            intent: saved.intent ?? null,
            mode: saved.mode ?? null,
            note: saved.note ?? "",
            nonce: 1,
          });
        }
        const plan = sessionStorage.getItem("vdp-plan");
        if (plan) {
          sessionStorage.removeItem("vdp-plan");
          setPlanTarget({ offerId: plan, nonce: 1 });
        }
      } catch {
        /* ignore a malformed hand-off */
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const openPlan = useCallback((offerId: string) => {
    const next: PlanTarget = { offerId, nonce: planTarget.nonce + 1 };
    setPlanTarget(next);

    if (typeof document !== "undefined" && !document.getElementById("plan")) {
      carryAcross("vdp-plan", offerId, "/#plan");
      return;
    }
    scrollToId("plan");
  }, [planTarget]);

  const book = useCallback((opts: BookOptions = {}) => {
    const next: BookingPrefill = {
      offerId: opts.offerId === undefined ? prefill.offerId : opts.offerId,
      intent: opts.intent ?? prefill.intent,
      mode: opts.mode ?? null,
      note: opts.note ?? prefill.note,
      nonce: prefill.nonce + 1,
    };
    setPrefill(next);

    if (typeof document !== "undefined" && !document.getElementById("book")) {
      carryAcross(
        "vdp-prefill",
        {
          offerId: next.offerId,
          intent: next.intent,
          mode: next.mode,
          note: next.note,
        },
        "/#book",
      );
      return;
    }
    scrollToId("book");
  }, [prefill]);

  const value = useMemo(
    () => ({ prefill, book, planTarget, openPlan }),
    [prefill, book, planTarget, openPlan],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useBooking = () => useContext(Ctx);
