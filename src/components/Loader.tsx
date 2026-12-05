"use client";

import { AnimatePresence, animate, motion } from "motion/react";
import { useEffect, useState } from "react";
import { sceneStore } from "@/lib/scene-store";

/** Curtain intro. Lifting it also kicks off the 3D villa's rise from the ground. */
export default function Loader() {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const controls = animate(0, 100, {
      duration: 1.7,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        window.setTimeout(() => {
          sceneStore.ready = true;
          sceneStore.readyAt = performance.now();
          document.documentElement.style.overflow = "";
          setVisible(false);
        }, 220);
      },
    });
    return () => {
      controls.stop();
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-6 py-8 md:px-12 md:py-12"
          exit={{ y: "-100%" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.3em] text-bone/60">
            <span>Abuja · Nigeria</span>
            <span>Est. Luxury Living</span>
          </div>

          <div className="flex flex-col items-start gap-6">
            <motion.img
              src="/brand/logo-white.png"
              alt="Villas De Paradis"
              width={1625}
              height={402}
              className="h-16 w-auto md:h-24"
              initial={{ opacity: 0, filter: "blur(14px)", y: 18 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div className="flex items-end justify-between">
            <p className="max-w-xs text-sm text-bone/50">
              The incomparable masters of villas. Preparing your private tour…
            </p>
            <div className="font-display text-7xl tabular-nums leading-none text-bone/90 md:text-9xl">
              {count}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-px bg-white/10">
            <div
              className="h-full bg-brass"
              style={{ width: `${count}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
