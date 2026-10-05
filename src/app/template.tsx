"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { getLenis } from "@/lib/lenis";

/**
 * Renders once per navigation (Next.js remounts templates on route change).
 * Two moves: a void curtain wipes up off the new page, and the content
 * rises gently into place. Reduced motion gets a plain quick fade.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    // Every route starts at the top, under the incoming curtain. When
    // Lenis owns the scroll position its jump is authoritative; calling
    // window.scrollTo as well lets the two smooth-scrollers fight.
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, []);

  if (reduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
        style={{ transformOrigin: "top" }}
        className="pointer-events-none fixed inset-0 z-[95] bg-void"
      >
        <span className="absolute inset-x-0 bottom-0 h-px bg-ember" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      >
        {children}
      </motion.div>
    </>
  );
}
