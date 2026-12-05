/** ₦52.99M style short price. */
export function nairaM(n: number): string {
  const m = n / 1_000_000;
  const s = m >= 100 ? m.toFixed(0) : m.toFixed(2).replace(/\.?0+$/, "");
  return `₦${s}M`;
}

/** ₦1,234,567 style full price (locale-independent, hydration safe). */
export function naira(n: number): string {
  const rounded = Math.round(n);
  return `₦${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}
