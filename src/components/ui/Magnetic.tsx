"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion } from "motion/react";

/**
 * Wraps a small interactive element and lets it lean a few pixels towards
 * the pointer — enough to feel alive, never enough to move the target
 * away from the click.
 */
export function Magnetic({
  children,
  strength = 0.22,
  className
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMove = (event: React.PointerEvent) => {
    const node = ref.current;
    // No lean for reduced-motion visitors or touch pointers.
    if (!node || reduced || event.pointerType === "touch") return;
    const rect = node.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-10, Math.min(10, dx * strength)));
    y.set(Math.max(-8, Math.min(8, dy * strength)));
  };

  const reset = () => {
    if (reduced) return;
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ x, y }}
      transition={{ type: "spring", stiffness: 180, damping: 16, mass: 0.4 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
