"use client";

import { useEffect, useRef } from "react";

/**
 * Anything the ring should swell over. Kept in one place so the whole site
 * gives the same "this is interactive" signal.
 */
const INTERACTIVE_SELECTOR = [
  "a",
  "button",
  "input",
  "textarea",
  "select",
  "label",
  "summary",
  "[role='button']",
  "[role='option']",
  "[role='tab']",
  "[role='listbox']",
  "[data-cursor='hover']"
].join(",");

/**
 * Must match the `md:` class on the elements below — below this width the
 * cursor elements are `display: none`, so hiding the native pointer here
 * would leave the visitor with no pointer at all.
 */
const VISIBLE_MEDIA_QUERY = "(min-width: 768px)";

/* Resting and hover sizes, in whole pixels. */
const RING_SIZE = 34;
const RING_HOVER = 54;
const RING_PRESS = 28;

const DOT_SIZE = 6;
const DOT_HOVER = 4;
const DOT_PRESS = 8;

/**
 * A two-tone pointer that stands in for the system cursor: an ink ring with a
 * thin light outline, and a solid ink dot at its centre.
 *
 * Deliberately does **not** use `mix-blend-mode`: a difference blend repaints
 * whatever sits underneath, which made button colours appear to change inside
 * the cursor. The two-tone treatment stays legible on light and dark surfaces
 * without touching a single pixel of the page.
 *
 * Size is animated through width/height rather than `transform: scale()`, so
 * the circle is re-rasterised at each size instead of a scaled hairline
 * breaking up into ragged edges.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const wideEnough = window.matchMedia(VISIBLE_MEDIA_QUERY);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // A factor of 1 means "no easing": the cursor still works, it just stops
    // being animated for people who asked for less motion.
    const dotEase = prefersReducedMotion ? 1 : 0.34;
    const ringEase = prefersReducedMotion ? 1 : 0.18;

    const startX = window.innerWidth / 2;
    const startY = window.innerHeight / 2;

    let pointerX = startX;
    let pointerY = startY;
    let dotX = startX;
    let dotY = startY;
    let ringX = startX;
    let ringY = startY;

    let hovered = false;
    let pressed = false;
    let visible = false;
    let placed = false;
    let frame = 0;
    let running = false;

    const setVisible = (next: boolean) => {
      if (visible === next) return;
      visible = next;
      const opacity = next ? "1" : "0";
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
    };

    /**
     * Move the pointer position. The first sighting is applied instantly so
     * the cursor can never sweep in from wherever it happened to start, and
     * so it stays correct even in an environment that reports position
     * changes without firing `pointermove`.
     */
    const place = (x: number, y: number) => {
      pointerX = x;
      pointerY = y;

      if (!placed) {
        placed = true;
        dotX = x;
        dotY = y;
        ringX = x;
        ringY = y;
      }

      setVisible(true);
    };

    const applySize = () => {
      const ringSize = hovered
        ? pressed
          ? RING_PRESS + 4
          : RING_HOVER
        : pressed
          ? RING_PRESS
          : RING_SIZE;

      const dotSize = hovered
        ? pressed
          ? DOT_PRESS - 2
          : DOT_HOVER
        : pressed
          ? DOT_PRESS
          : DOT_SIZE;

      ring.style.width = `${ringSize}px`;
      ring.style.height = `${ringSize}px`;
      ring.style.borderColor = hovered
        ? "var(--color-accent)"
        : "var(--color-ink)";
      ring.style.backgroundColor = hovered
        ? "rgba(79, 70, 229, 0.08)"
        : "transparent";

      dot.style.width = `${dotSize}px`;
      dot.style.height = `${dotSize}px`;
    };

    const paint = () => {
      dotX += (pointerX - dotX) * dotEase;
      dotY += (pointerY - dotY) * dotEase;
      ringX += (pointerX - ringX) * ringEase;
      ringY += (pointerY - ringY) * ringEase;

      // Rounded to whole pixels so the ring's edge never lands mid-pixel.
      dot.style.transform = `translate3d(${Math.round(dotX)}px, ${Math.round(dotY)}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${Math.round(ringX)}px, ${Math.round(ringY)}px, 0) translate(-50%, -50%)`;

      frame = window.requestAnimationFrame(paint);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      place(event.clientX, event.clientY);
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      place(event.clientX, event.clientY);

      const target = event.target as Element | null;
      hovered = Boolean(target?.closest?.(INTERACTIVE_SELECTOR));
      applySize();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      place(event.clientX, event.clientY);
      pressed = true;
      applySize();
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType === "mouse") place(event.clientX, event.clientY);
      pressed = false;
      applySize();
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const start = () => {
      if (running) return;
      running = true;

      document.documentElement.dataset.customCursor = "true";
      applySize();

      window.addEventListener("pointermove", handlePointerMove, {
        passive: true
      });
      window.addEventListener("pointerover", handlePointerOver, {
        passive: true
      });
      window.addEventListener("pointerdown", handlePointerDown, {
        passive: true
      });
      window.addEventListener("pointerup", handlePointerUp, { passive: true });
      window.addEventListener("blur", handleLeave);
      document.addEventListener("mouseleave", handleLeave);
      document.addEventListener("mouseenter", handleEnter);

      frame = window.requestAnimationFrame(paint);
    };

    const stop = () => {
      if (!running) return;
      running = false;

      window.cancelAnimationFrame(frame);
      delete document.documentElement.dataset.customCursor;

      setVisible(false);
      hovered = false;
      pressed = false;
      placed = false;

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("blur", handleLeave);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };

    /* Only take over the pointer where a real one is used on a wide enough
       viewport — i.e. exactly when the cursor elements can be seen. */
    const sync = () => {
      if (finePointer.matches && wideEnough.matches) start();
      else stop();
    };

    sync();
    finePointer.addEventListener("change", sync);
    wideEnough.addEventListener("change", sync);

    return () => {
      finePointer.removeEventListener("change", sync);
      wideEnough.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <>
      {/* Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          width: RING_SIZE,
          height: RING_SIZE,
          borderColor: "var(--color-ink)",
          transition:
            "width 0.22s cubic-bezier(0.22,1,0.36,1), height 0.22s cubic-bezier(0.22,1,0.36,1), border-color 0.22s ease, background-color 0.22s ease, opacity 0.2s ease"
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden rounded-full border-[1.5px] shadow-[0_0_0_1px_rgba(255,255,255,0.7)] md:block"
      />
      {/* Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          width: DOT_SIZE,
          height: DOT_SIZE,
          transition:
            "width 0.22s cubic-bezier(0.22,1,0.36,1), height 0.22s cubic-bezier(0.22,1,0.36,1), opacity 0.2s ease"
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden rounded-full bg-ink shadow-[0_0_0_1px_rgba(255,255,255,0.75)] md:block"
      />
    </>
  );
}
