"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * The footer wordmark: an outlined, hollow "ARPIT KANANI" with three filled
 * twins sitting exactly on top of it. On fine pointers a circular mask
 * tracks the cursor — and because each twin chases the cursor with its own
 * stiffness, the two slower echoes trail behind the sharp front lens,
 * dragging a fading ink tail as you sweep ("comet"). At rest all three
 * converge and it reads as the same calm lens the site has always had.
 *
 * Touch devices get a soft wave instead: when the footer scrolls into view
 * the fill sweeps across the name once — the echoes turn the wave itself
 * into a comet — then everything drains away. prefers-reduced-motion keeps
 * the name statically outlined. All four text layers are identical markup
 * in the same box, so they align pixel-for-pixel at every size and zoom
 * level; the masks never affect layout.
 */

/* Per-layer comet geometry, front (sharpest) last:
   r   — lens radius in px
   kx  — position chase stiffness (lower = lags further behind)
   kr  — radius ease stiffness (echoes drain a touch slower than they rise) */
const FILL_LAYERS = [
  { r: 30, kx: 5, kr: 7, className: "opacity-30" },
  { r: 42, kx: 9, kr: 9, className: "opacity-55" },
  { r: 55, kx: 20, kr: 11, className: "" }
] as const;
const MAIN_RADIUS = FILL_LAYERS[FILL_LAYERS.length - 1].r;
const WAVE_RADIUS = 130; /* px — the travelling circle on touch */

/* Space Grotesk 700 — brand accent face. Its caps are uniform height, so
   the name renders as a single text run with no per-letter correction. */
const SHARED_TEXT_CLASSES =
  "wordmark-type mx-auto -mb-[0.16em] w-full select-none whitespace-nowrap text-center font-brand font-bold text-[13.5vw] leading-[0.9] tracking-[0.02em]";

function Wordmark() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const fillRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || reduced) return;

    const layers = FILL_LAYERS.map((cfg, i) => {
      const el = fillRefs.current[i];
      return el
        ? { ...cfg, el, x: 0, y: 0, curR: 0, tx: 0, ty: 0, tr: 0 }
        : null;
    }).filter((s): s is NonNullable<typeof s> => s !== null);
    if (layers.length !== FILL_LAYERS.length) return;

    let raf = 0;
    let last = 0;

    const paint = (s: (typeof layers)[number]) => {
      s.el.style.setProperty("--fx", `${s.x.toFixed(1)}px`);
      s.el.style.setProperty("--fy", `${s.y.toFixed(1)}px`);
      s.el.style.setProperty("--fr", `${Math.max(s.curR, 0).toFixed(1)}px`);
    };

    const settled = (s: (typeof layers)[number]) =>
      Math.abs(s.tr - s.curR) < 0.2 &&
      (s.tr === 0 ||
        (Math.abs(s.tx - s.x) < 0.2 && Math.abs(s.ty - s.y) < 0.2));

    const loop = (now: number) => {
      const dt = Math.min(Math.max((now - last) / 1000, 1 / 240), 1 / 30);
      last = now;
      let done = true;
      for (const s of layers) {
        s.x += (s.tx - s.x) * (1 - Math.exp(-s.kx * dt));
        s.y += (s.ty - s.y) * (1 - Math.exp(-s.kx * dt));
        s.curR += (s.tr - s.curR) * (1 - Math.exp(-s.kr * dt));
        paint(s);
        if (!settled(s)) done = false;
      }
      if (done) {
        for (const s of layers) {
          s.x = s.tx;
          s.y = s.ty;
          s.curR = s.tr;
          paint(s);
        }
        raf = 0;
        return; // loop parks itself once the comet is fully in or out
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
      const tgt = { x: 0, y: 0 };
      const toLocal = (event: PointerEvent) => {
        const rect = layers[0].el.getBoundingClientRect();
        tgt.x = event.clientX - rect.left;
        tgt.y = event.clientY - rect.top;
      };
      const enter = (event: PointerEvent) => {
        toLocal(event);
        for (const s of layers) {
          s.tx = tgt.x;
          s.ty = tgt.y;
          s.tr = s.r;
        }
        wake();
      };
      const move = (event: PointerEvent) => {
        toLocal(event);
        for (const s of layers) {
          s.tx = tgt.x;
          s.ty = tgt.y;
        }
        wake();
      };
      const leave = () => {
        for (const s of layers) s.tr = 0;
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

    // Touch: one soft comet of fill sweeping across the name on reveal.
    // Every layer chases the same moving target, so the echoes fall behind
    // the front lens by their own stiffness — the wave trails like the
    // desktop comet — then the whole thing drains away.
    let played = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || played) return;
          played = true;

          const width = layers[0].el.clientWidth || 1;
          const start = performance.now();
          const duration = 1900;
          wake();

          const wave = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased =
              t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            const x = -WAVE_RADIUS + (width + WAVE_RADIUS * 2) * eased;
            for (const s of layers) {
              s.tx = x;
              s.tr = WAVE_RADIUS * (s.r / MAIN_RADIUS);
            }
            if (t >= 1) {
              for (const s of layers) s.tr = 0; // drains away after the pass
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
      {/* Both visual layers are decorative; give screen readers the name. */}
      <p className="sr-only">Arpit Kanani</p>
      {/* Outlined original — the one in normal flow */}
      <p aria-hidden="true" className={`wordmark-outline ${SHARED_TEXT_CLASSES}`}>
        ARPIT KANANI
      </p>
      {/* Filled twins — boxes matched to the outline layer (top-left
          anchored, natural height), revealed only through their own
          cursor-chasing mask. Slowest echo first, sharp lens last. */}
      {FILL_LAYERS.map((layer, i) => (
        <p
          key={layer.r}
          ref={(el) => {
            fillRefs.current[i] = el;
          }}
          aria-hidden="true"
          className={`wordmark-fill absolute left-0 top-0 w-full text-paper ${layer.className} ${SHARED_TEXT_CLASSES}`}
        >
          ARPIT KANANI
        </p>
      ))}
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
