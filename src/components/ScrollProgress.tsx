"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * Thin ember progress line pinned to the very top of the viewport.
 * Fills left to right, 0% at the hero, 100% at the footer.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-ember"
    />
  );
}
