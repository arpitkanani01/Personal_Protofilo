"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * The footer wordmark: an outlined, hollow "ARPIT KANANI" with a filled
 * twin sitting exactly on top of it. On fine pointers the twin is revealed
 * through a circular mask that tracks the cursor — letters turn solid only
 * inside the lens and shrink back on leave — while the cursor itself just
 * uses its existing `data-cursor="link"` swell, so there is one cursor
 * system, not two.
 *
 * Touch devices get a soft wave instead: when the footer scrolls into
 * view the filled circle sweeps across the name once and drains away.
 * prefers-reduced-motion keeps the name statically outlined. The two text
 * layers are identical markup in the same box, so they align pixel-for-
 * pixel at every size and zoom level; the mask never affects layout.
 */

const FILL_RADIUS = 55; /* px — the lens of filled letters around the cursor */
const WAVE_RADIUS = 130; /* px — the travelling circle on touch */

const SHARED_TEXT_CLASSES =
  "wordmark-type mx-auto -mb-[0.16em] w-full select-none whitespace-nowrap text-center font-display text-[13.5vw] leading-[0.9] tracking-[0.02em]";

/*
  Optical correction for Instrument Serif's built-in overshoot, measured at
  400px on the self-hosted face: cap height 0.7188em, A/T tops overshoot to
  0.7344em, N/R feet dip 0.0156em below the baseline, I/K/P run exactly
  cap-to-baseline. Every glyph is 0.7344em tall — the correction places
  each one exactly between the two guide lines:
    - N/R shift down 0.0156em (feet meet the baseline, tops meet the line),
    - I/K/P scale 1.0217 from the baseline (tops rise to the line, feet
      stay put — a 2% stroke-weight change, invisible),
    - A/T are the reference and need nothing.
  The transform origin 87.78% is the baseline inside a 0.9em line box:
  (0.9 − (0.99 + 0.31)) / 2 + 0.99 = 0.79em → 0.79 / 0.9 = 87.78%.
  If the font file ever changes, re-measure these three numbers.
*/
const LETTER_TRANSFORMS: Record<string, string> = {
  N: "translateY(0.0156em)",
  R: "translateY(0.0156em)",
  I: "scaleY(1.0217)",
  K: "scaleY(1.0217)",
  P: "scaleY(1.0217)"
};

const LETTER_ORIGIN = "50% 87.78%";

function WordmarkLetters() {
  return (
    <>
      {"ARPIT KANANI".split("").map((ch, index) =>
        ch === " " ? (
          <span key={index} className="inline-block" aria-hidden="true">
            {"\u00A0"}
          </span>
        ) : (
          <span
            key={index}
            className="inline-block"
            style={{
              transform: LETTER_TRANSFORMS[ch],
              transformOrigin: LETTER_ORIGIN
            }}
          >
            {ch}
          </span>
        )
      )}
    </>
  );
}

function Wordmark() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLParagraphElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const fill = fillRef.current;
    if (!wrap || !fill || reduced) return;

    let raf = 0;
    let last = 0;
    let curX = 0;
    let curY = 0;
    let curR = 0;
    let tgtX = 0;
    let tgtY = 0;
    let tgtR = 0;

    const paint = () => {
      fill.style.setProperty("--fx", `${curX.toFixed(1)}px`);
      fill.style.setProperty("--fy", `${curY.toFixed(1)}px`);
      fill.style.setProperty("--fr", `${Math.max(curR, 0).toFixed(1)}px`);
    };

    const settled = () =>
      Math.abs(tgtR - curR) < 0.2 &&
      (tgtR === 0 ||
        (Math.abs(tgtX - curX) < 0.2 && Math.abs(tgtY - curY) < 0.2));

    const loop = (now: number) => {
      const dt = Math.min(Math.max((now - last) / 1000, 1 / 240), 1 / 30);
      last = now;
      curX += (tgtX - curX) * (1 - Math.exp(-20 * dt));
      curY += (tgtY - curY) * (1 - Math.exp(-20 * dt));
      curR += (tgtR - curR) * (1 - Math.exp(-11 * dt));
      paint();

      if (settled()) {
        curX = tgtX;
        curY = tgtY;
        curR = tgtR;
        paint();
        raf = 0;
        return; // loop parks itself once the lens is fully in or out
      }
      raf = window.requestAnimationFrame(loop);
    };

    const wake = () => {
      if (!raf) {
        last = performance.now();
        raf = window.requestAnimationFrame(loop);
      }
    };

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const toLocal = (event: PointerEvent) => {
        const rect = fill.getBoundingClientRect();
        tgtX = event.clientX - rect.left;
        tgtY = event.clientY - rect.top;
      };
      const enter = (event: PointerEvent) => {
        toLocal(event);
        tgtR = FILL_RADIUS;
        wake();
      };
      const move = (event: PointerEvent) => {
        toLocal(event);
        wake();
      };
      const leave = () => {
        tgtR = 0;
        wake();
      };

      wrap.addEventListener("pointerenter", enter);
      wrap.addEventListener("pointermove", move, { passive: true });
      wrap.addEventListener("pointerleave", leave);

      return () => {
        wrap.removeEventListener("pointerenter", enter);
        wrap.removeEventListener("pointermove", move);
        wrap.removeEventListener("pointerleave", leave);
        if (raf) window.cancelAnimationFrame(raf);
      };
    }

    // Touch: one soft wave of fill sweeping across the name on reveal.
    let played = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || played) return;
          played = true;

          const width = fill.clientWidth || 1;
          const start = performance.now();
          const duration = 1900;
          wake();

          const wave = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased =
              t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            tgtX = -WAVE_RADIUS + (width + WAVE_RADIUS * 2) * eased;
            tgtR = WAVE_RADIUS;
            if (t >= 1) {
              tgtR = 0; // drains away after the pass
              return;
            }
            window.requestAnimationFrame(wave);
          };
          window.requestAnimationFrame(wave);
        });
      },
      { threshold: 0.4 }
    );
    io.observe(wrap);

    return () => {
      io.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <div ref={wrapRef} data-cursor="link" className="relative">
      {/* Outlined original — the one in normal flow */}
      <p aria-hidden="true" className={`wordmark-outline ${SHARED_TEXT_CLASSES}`}>
        <WordmarkLetters />
      </p>
      {/* Filled twin — box matched to the outline layer (top-left anchored,
          natural height), revealed only through the cursor-following mask */}
      <p
        ref={fillRef}
        aria-hidden="true"
        className={`wordmark-fill absolute left-0 top-0 w-full text-paper ${SHARED_TEXT_CLASSES}`}
      >
        <WordmarkLetters />
      </p>
    </div>
  );
}

/**
 * Entrance wrapper with a zero-margin viewport: the shared Reveal uses a
 * -60px margin, and this name is only ~47px tall on phones — it pokes so
 * little into the viewport at max scroll that it never qualified as
 * "in view" and stayed invisible. Any intersection counts here.
 */
export function FooterWordmark() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <Wordmark />
    </motion.div>
  );
}
