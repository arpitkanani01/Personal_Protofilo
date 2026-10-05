"use client";

import { useEffect, useRef } from "react";

/**
 * 4px reading-progress bar: accent fill (--progress-color) over a faint
 * track, fixed above the navbar.
 *
 * Architecture per spec: one passive scroll listener only flags a pending
 * frame; a single rAF callback does the only DOM write. Progress is
 * computed fresh every frame from documentElement —
 *   scrollTop / (scrollHeight - clientHeight), clamped 0..1 —
 * so late layout shifts (web fonts, images, reveals) can never skew it and
 * it lands on exactly 100% at the bottom. Transform-only (scaleX + a
 * translateZ compositing hint), no transition on the transform.
 */
export function ScrollProgress() {
  const fillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fill = fillRef.current;
    if (!fill) return;

    let raf = 0;
    let pending = false;

    const frame = () => {
      raf = 0;
      if (!pending) return;
      pending = false;

      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? Math.min(Math.max(doc.scrollTop / max, 0), 1) : 0;
      fill.style.transform = `scaleX(${progress}) translateZ(0)`;
    };

    const schedule = () => {
      pending = true;
      if (!raf) raf = window.requestAnimationFrame(frame);
    };

    schedule(); /* paint the resting 0% state on mount */

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    /* Fonts settling can change the page height — repaint once they land. */
    if (document.fonts?.ready) document.fonts.ready.then(schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[4px] bg-[rgba(127,127,127,0.18)]"
    >
      <div
        ref={fillRef}
        className="h-full w-full origin-left [will-change:transform]"
        style={{
          transform: "scaleX(0) translateZ(0)",
          backgroundColor: "var(--progress-color)"
        }}
      />
    </div>
  );
}
