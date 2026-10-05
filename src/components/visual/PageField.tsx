"use client";

import { useEffect, useRef } from "react";

const SPACING = 44;
const REACH = 220;

/**
 * The page field: a quiet lattice of dots with two soft ember blooms.
 * The canvas layer wakes near the pointer — dots brighten, tint towards
 * the accent, and lean away — while everything further out stays still.
 *
 * A static CSS lattice underneath is the floor: if JavaScript never runs,
 * or the visitor is on a touch device or prefers reduced motion, that
 * static layer is all they get. No loops, no battery spend.
 *
 * Eligibility (fine pointer, ≥768px, no reduced-motion preference) is
 * re-checked whenever any of those media queries flip — rotating a
 * device or changing the OS pointer setting correctly stops or starts
 * the canvas instead of leaving it in a stale state.
 */
export function PageField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const staticRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const staticLayer = staticRef.current;
    if (!canvas || !staticLayer) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineQuery = window.matchMedia("(pointer: fine)");
    const wideQuery = window.matchMedia("(min-width: 768px)");

    // Field colours come from the theme tokens, so the white trial
    // re-skins the canvas without touching this file.
    const readToken = (name: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    const parseHex = (hex: string): [number, number, number] => {
      const m = hex.replace("#", "");
      return [
        parseInt(m.slice(0, 2), 16),
        parseInt(m.slice(2, 4), 16),
        parseInt(m.slice(4, 6), 16)
      ];
    };
    const paper = parseHex(readToken("--color-paper") || "#ece8df");
    const ember = parseHex(readToken("--color-ember") || "#ff5c29");

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let width = 0;
    let height = 0;

    // Base lattice, rasterised once per resize and blitted each frame.
    const base = document.createElement("canvas");
    const baseCtx = base.getContext("2d");

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      base.width = canvas.width;
      base.height = canvas.height;
      if (baseCtx) {
        baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        baseCtx.clearRect(0, 0, width, height);
        baseCtx.fillStyle = `rgba(${paper[0]}, ${paper[1]}, ${paper[2]}, 0.07)`;
        for (let x = SPACING / 2; x < width; x += SPACING) {
          for (let y = SPACING / 2; y < height; y += SPACING) {
            baseCtx.fillRect(x - 0.5, y - 0.5, 1, 1);
          }
        }
      }
    };

    let pointerX = 0;
    let pointerY = 0;
    let fieldX = 0;
    let fieldY = 0;
    let seen = false;
    let frame = 0;
    let active = false;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!seen) {
        seen = true;
        fieldX = pointerX;
        fieldY = pointerY;
      }
    };

    const paint = () => {
      frame = window.requestAnimationFrame(paint);
      if (document.hidden || !baseCtx) return;

      fieldX += (pointerX - fieldX) * 0.12;
      fieldY += (pointerY - fieldY) * 0.12;

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(base, 0, 0, width, height);

      const startX = Math.max(0, Math.floor((fieldX - REACH) / SPACING) * SPACING);
      const endX = Math.min(width, fieldX + REACH);
      const startY = Math.max(0, Math.floor((fieldY - REACH) / SPACING) * SPACING);
      const endY = Math.min(height, fieldY + REACH);

      for (let x = startX; x <= endX; x += SPACING) {
        for (let y = startY; y <= endY; y += SPACING) {
          const dx = x - fieldX;
          const dy = y - fieldY;
          const distance = Math.hypot(dx, dy);
          if (distance > REACH) continue;

          const fall = 1 - distance / REACH;
          const eased = fall * fall;
          const push = eased * 7;
          const px = x + (distance > 0 ? (dx / distance) * push : 0);
          const py = y + (distance > 0 ? (dy / distance) * push : 0);

          // The base tone blends towards ember as the pointer nears.
          const r = Math.round(paper[0] + (ember[0] - paper[0]) * eased);
          const g = Math.round(paper[1] + (ember[1] - paper[1]) * eased);
          const b = Math.round(paper[2] + (ember[2] - paper[2]) * eased);
          const alpha = 0.07 + eased * 0.5;
          const size = 1 + eased * 1.4;

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const startLoop = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(paint);
    };

    const activate = () => {
      if (active) return;
      active = true;
      resize();
      if (!seen) {
        pointerX = width / 2;
        pointerY = height * 0.35;
        fieldX = pointerX;
        fieldY = pointerY;
      }
      window.addEventListener("pointermove", handleMove, { passive: true });
      // Canvas layer takes over from the static CSS lattice.
      canvas.style.opacity = "1";
      staticLayer.style.opacity = "0";
      startLoop();
    };

    const deactivate = () => {
      if (!active) return;
      active = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handleMove);
      // The static CSS lattice is the floor again.
      canvas.style.opacity = "0";
      staticLayer.style.opacity = "1";
    };

    const handleVisibility = () => {
      if (document.hidden) window.cancelAnimationFrame(frame);
      else if (active) startLoop();
    };

    let resizeFrame = 0;
    const handleResize = () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(resize);
    };

    const sync = () => {
      if (!reducedQuery.matches && fineQuery.matches && wideQuery.matches) {
        activate();
      } else {
        deactivate();
      }
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);
    reducedQuery.addEventListener("change", sync);
    fineQuery.addEventListener("change", sync);
    wideQuery.addEventListener("change", sync);
    sync();

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedQuery.removeEventListener("change", sync);
      fineQuery.removeEventListener("change", sync);
      wideQuery.removeEventListener("change", sync);
      deactivate();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      {/* Soft colour blooms — barely there, warmth instead of colour noise */}
      <div className="absolute inset-0 bg-[radial-gradient(42rem_30rem_at_88%_-12%,rgba(255,92,41,0.075),transparent_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(36rem_26rem_at_0%_108%,rgba(255,92,41,0.05),transparent_58%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(50rem_36rem_at_50%_-20%,rgba(236,232,223,0.05),transparent_64%)]" />

      {/* Faint square grid — pure background layer, fading toward the edges */}
      <div className="bg-grid-faint absolute inset-0 [mask-image:radial-gradient(130%_100%_at_50%_38%,#000_45%,transparent_100%)]" />

      {/* Static floor: visible until (and unless) the canvas wakes up */}
      <div ref={staticRef} className="bg-dots-void absolute inset-0 transition-opacity duration-500" />

      <canvas ref={canvasRef} className="absolute inset-0 opacity-0 transition-opacity duration-500" />
    </div>
  );
}
