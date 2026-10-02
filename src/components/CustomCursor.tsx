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
 * Must match the `md:` class on the elements below. Below this width the
 * cursor elements are `display: none`, so hiding the native pointer here
 * would leave the visitor with no pointer at all.
 */
const VISIBLE_MEDIA_QUERY = "(min-width: 768px)";

const HOVER_SCALE = 2;
const PRESS_SCALE = 0.82;
const HOVER_PRESS_SCALE = 1.7;

/**
 * A circular pointer that stands in for the system cursor: a small filled
 * dot that tracks the pointer almost exactly, and a slower ring that trails
 * it and swells over interactive elements.
 *
 * The native pointer is hidden via a `data-custom-cursor` flag on <html>,
 * set from here rather than in the markup — so nothing disappears if this
 * script fails to run — and only while this cursor is actually on screen
 * (fine pointer *and* a wide enough viewport). Both conditions are watched,
 * so narrowing a desktop window hands the native pointer back.
 *
 * Position is written straight to the DOM inside one rAF loop, so tracking
 * never causes a React render.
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
    const dotEase = prefersReducedMotion ? 1 : 0.32;
    const ringEase = prefersReducedMotion ? 1 : 0.16;
    const scaleEase = prefersReducedMotion ? 1 : 0.2;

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
    let scale = 1;
    let targetScale = 1;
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

    const applyScale = () => {
      if (hovered) {
        targetScale = pressed ? HOVER_PRESS_SCALE : HOVER_SCALE;
      } else {
        targetScale = pressed ? PRESS_SCALE : 1;
      }
    };

    const paint = () => {
      dotX += (pointerX - dotX) * dotEase;
      dotY += (pointerY - dotY) * dotEase;
      ringX += (pointerX - ringX) * ringEase;
      ringY += (pointerY - ringY) * ringEase;
      scale += (targetScale - scale) * scaleEase;

      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;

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
      applyScale();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      place(event.clientX, event.clientY);
      pressed = true;
      applyScale();
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType === "mouse") place(event.clientX, event.clientY);
      pressed = false;
      applyScale();
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const start = () => {
      if (running) return;
      running = true;

      document.documentElement.dataset.customCursor = "true";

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
      scale = 1;
      targetScale = 1;

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("blur", handleLeave);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };

    /* Only take over the pointer where a real one is being used on a wide
       enough viewport — i.e. exactly when the cursor elements can be seen. */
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
      {/* Trailing ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ opacity: 0, willChange: "transform" }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-9 w-9 rounded-full border border-white mix-blend-difference md:block"
      />
      {/* Precise dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{ opacity: 0, willChange: "transform" }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-1.5 w-1.5 rounded-full bg-white mix-blend-difference md:block"
      />
    </>
  );
}
