"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Fragment,
  useEffect,
  useRef,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Fade-up on enter. */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked word-by-word headline reveal. Wrap words in *asterisks* to render
 * them as italic brass accents.
 */
export function WordReveal({
  text,
  className,
  accentClassName = "italic text-brass",
  delay = 0,
  stagger = 0.055,
  go,
}: {
  text: string;
  className?: string;
  accentClassName?: string;
  delay?: number;
  stagger?: number;
  /** Force-trigger instead of waiting for the viewport */
  go?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const show = go ?? inView;
  const words = text.split(" ");
  // A generic <span> cannot carry aria-label, so expose the plain sentence to
  // assistive tech separately and hide the animated words from the tree.
  const plain = text.replaceAll("*", "");
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
      {words.map((raw, i) => {
        const accent = raw.startsWith("*") && raw.endsWith("*") && raw.length > 2;
        const w = accent ? raw.slice(1, -1) : raw;
        return (
          <Fragment key={i}>
            <span
              aria-hidden
              className="inline-block overflow-hidden pb-[0.14em] align-bottom"
              style={{ marginBottom: "-0.14em" }}
            >
              <motion.span
                className={`inline-block ${accent ? accentClassName : ""}`}
                initial={{ y: "115%" }}
                animate={{ y: show ? "0%" : "115%" }}
                transition={{ duration: 1.05, delay: delay + i * stagger, ease: EASE }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
      </span>
    </span>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] ${className}`}
    >
      <span className="h-px w-8 bg-current opacity-60" />
      {children}
    </div>
  );
}

/** Pulls its children gently towards the pointer. */
export function Magnetic({
  children,
  strength = 0.28,
  className = "inline-block",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.3 });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "brass" | "ghost" | "light" | "dark";
  size?: "md" | "lg";
};

const VARIANTS: Record<NonNullable<ButtonProps["variant"]>, string> = {
  brass:
    "bg-brass text-ink hover:bg-brass-soft shadow-[0_10px_40px_-10px_rgba(255,255,255,0.7)]",
  ghost:
    "border border-white/25 text-bone hover:border-white/60 hover:bg-white/5 backdrop-blur-sm",
  light: "bg-bone text-ink hover:bg-white",
  dark: "bg-ink text-bone hover:bg-pine",
};

export function Button({
  variant = "brass",
  size = "md",
  className = "",
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={`group relative inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-wide transition-all duration-500 ease-out-expo disabled:cursor-not-allowed disabled:opacity-50 ${
        size === "lg" ? "px-8 py-4 text-[15px]" : "px-6 py-3 text-sm"
      } ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Tweens between numeric values. */
export function AnimatedNumber({
  value,
  format,
  className,
}: {
  value: number;
  format: (n: number) => string;
  className?: string;
}) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => format(v));
  useEffect(() => {
    const controls = animate(mv, value, { duration: 0.8, ease: EASE });
    return () => controls.stop();
  }, [value, mv]);
  return <motion.span className={className}>{text}</motion.span>;
}

/** Counts up once when scrolled into view. */
export function Counter({
  to,
  prefix = "",
  suffix = "",
  className,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const mv = useMotionValue(0);
  const text = useTransform(
    mv,
    (v) =>
      `${prefix}${Math.round(v)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${suffix}`,
  );
  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, { duration: 2.4, ease: EASE });
    return () => controls.stop();
  }, [inView, to, mv]);
  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}

export function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.04-1.6A9.94 9.94 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.14-1.13l-.3-.18-2.99.95.97-2.9-.2-.31a8.13 8.13 0 1 1 6.66 3.57Zm4.46-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06a6.6 6.6 0 0 1-1.95-1.2 7.3 7.3 0 0 1-1.35-1.68c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.4-.55-.41h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.1 3.64.57.25 1.02.4 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}
