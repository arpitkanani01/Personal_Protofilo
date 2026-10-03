"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Line-masked headline reveal: each line rises out of its own overflow
 * mask with a small stagger. Lines are plain block spans, so long
 * headlines stay fully controllable at every breakpoint.
 */
export function AnimatedLines({
  lines,
  className,
  delay = 0,
  as: Tag = "span"
}: {
  lines: React.ReactNode[];
  className?: string;
  delay?: number;
  /** Rendered element for semantics — h1, h2, p… */
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}) {
  const reduced = useReducedMotion();

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="block will-change-transform"
            initial={{ y: reduced ? "0%" : "112%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: reduced ? 0.2 : 1,
              ease: EASE,
              delay: reduced ? 0 : delay + index * 0.09
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
