"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { BRAND } from "@/data/vdp";
import { useBooking } from "./BookingContext";
import { Arrow, Button, WhatsAppIcon } from "./ui";

/** Always-reachable conversion paths: WhatsApp + a sticky booking pill. */
export default function FloatingActions() {
  const { book } = useBooking();
  const [pastHero, setPastHero] = useState(false);
  const [bookInView, setBookInView] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 1.2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const el = document.getElementById("book");
    let io: IntersectionObserver | null = null;
    if (el) {
      io = new IntersectionObserver(([entry]) => setBookInView(entry.isIntersecting), {
        threshold: 0.15,
      });
      io.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const showPill = pastHero && !bookInView;

  return (
    <aside aria-label="Quick contact">
      <AnimatePresence>
        {showPill && (
          <motion.div
            className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 md:hidden"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Button size="lg" onClick={() => book()}>
              Book inspection <Arrow />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
          "Hello Villas De Paradis, I'd like to know more about your homes in Abuja.",
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_40px_-8px_rgba(37,211,102,0.7)]"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2.6, type: "spring", stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.1 }}
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366]/50 animate-vdp-pulse" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </motion.a>
    </aside>
  );
}
