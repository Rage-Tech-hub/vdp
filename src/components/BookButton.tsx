"use client";

import { useBooking } from "./BookingContext";
import { Arrow, Button } from "./ui";

/** Primary conversion control — usable from any server-rendered page. */
export function BookButton({
  offerId,
  note,
  label = "Book a private inspection",
  variant = "brass",
  size = "md",
}: {
  offerId?: string;
  note?: string;
  label?: string;
  variant?: "brass" | "ghost" | "light" | "dark";
  size?: "md" | "lg";
}) {
  const { book } = useBooking();
  return (
    <Button
      variant={variant}
      size={size}
      onClick={() => book({ offerId: offerId ?? null, note: note ?? "" })}
    >
      {label} <Arrow />
    </Button>
  );
}

/** Secondary control that jumps straight into the payment-plan studio. */
export function PlanButton({ offerId, label = "Build a payment plan" }: { offerId: string; label?: string }) {
  const { openPlan } = useBooking();
  return (
    <Button variant="ghost" onClick={() => openPlan(offerId)}>
      {label} <Arrow />
    </Button>
  );
}
