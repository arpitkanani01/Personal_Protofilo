"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/**
 * Count-up number for the metrics. Starts when it enters the viewport,
 * runs once. Reduced motion visitors see the final number immediately.
 */
export function Counter({
  value,
  suffix = "",
  className
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? String(value) : "0");

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(String(Math.round(latest)))
    });
    return () => controls.stop();
  }, [inView, reduced, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {/* The animated digits are decoration; crawlers, screen readers and
          no-JS visitors always get the real figure. */}
      <span aria-hidden="true">
        {display}
        <span className="text-ember">{suffix}</span>
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
}
