"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { scrollToTop } from "@/lib/lenis";

/**
 * Back-to-top control with a circular progress ring that mirrors the
 * reader's position on the page. Appears once the first screen is behind.
 */
export function BackToTop() {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setVisible(value > 0.06);
  });

  return (
    <motion.button
      type="button"
      onClick={() => scrollToTop()}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 16,
        scale: visible ? 1 : 0.9
      }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group fixed bottom-6 right-6 z-[65] grid h-12 w-12 place-items-center rounded-full border border-line bg-ink/80 backdrop-blur-md transition-colors duration-300 hover:bg-paper sm:bottom-8 sm:right-8",
        !visible && "pointer-events-none"
      )}
      data-cursor="link"
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="color-mix(in srgb, var(--color-paper) 12%, transparent)"
          strokeWidth="1.5"
        />
        <motion.circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ pathLength: scrollYProgress }}
          className="text-ember"
        />
      </svg>
      <ArrowUp className="relative h-4 w-4 text-paper transition-colors duration-300 group-hover:text-void" />
    </motion.button>
  );
}
