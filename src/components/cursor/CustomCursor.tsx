"use client";

import { useEffect, useRef } from "react";

/**
 * The signature cursor: a ring with a dot at its centre, plus a "lens"
 * circle that scales up over hovered targets.
 *
 * States (opt-in per element via data attributes, with sensible defaults):
 *
 *   data-cursor="view"      ivory lens with a label — diameter is computed
 *                           from the measured label width, so text always fits
 *   data-cursor-label="…    label text for the view lens (single line,
 *   "                       centred, never clipped)
 *   data-cursor="invert"    white lens, difference blend — inverts what's
 *                           underneath (primary buttons)
 *   data-cursor-brand=      lens takes the brand colour AND shows the brand
 *   "github|linkedin|       logo centred inside (GitHub black, LinkedIn blue,
 *    whatsapp|email"        WhatsApp green, Email white with the Gmail M)
 *   data-cursor="link"      ring swells (also the default for a/button)
 *   data-cursor="text"      ring shrinks (also the default over prose)
 *   data-cursor="hide"      cursor hides (text fields keep a real caret)
 *
 * Motion: the dot tracks nearly instantly, the ring trails on a critically
 * damped spring — both integrated with delta-time so 60/120/144 Hz displays
 * behave identically. Pressed targets tuck in slightly. The cursor only
 * activates on fine pointers ≥768px, hides cleanly when the pointer leaves
 * the window, and is never enabled under prefers-reduced-motion. If this
 * script does not run, `html[data-custom-cursor]` is never set and the
 * native cursor stays.
 */

const INTERACTIVE_SELECTOR = ["a", "button", "[role='button']", "[role='tab']", "label", "summary"].join(",");

const TEXT_SELECTOR = "p, li, blockquote, h1, h2, h3, h4, h5, h6, dd, dt";

const RING_SIZE = 32;
const DOT_SIZE = 6;

/* Lens sizing for labels: text width plus breathing room, clamped. */
const LENS_PAD = 17;
const LENS_MIN = 64;
const LENS_MAX = 96;
const BRAND_LENS = 60;

type CursorState = "default" | "text" | "link" | "view" | "invert" | "brand" | "hide";
type BrandKey = "github" | "linkedin" | "whatsapp" | "email";

const BRANDS: Record<BrandKey, { bg: string; outline: string }> = {
  github: { bg: "#0a0a0a", outline: "rgba(236, 232, 223, 0.3)" },
  linkedin: { bg: "#0a66c2", outline: "rgba(236, 232, 223, 0.28)" },
  whatsapp: { bg: "#25d366", outline: "rgba(236, 232, 223, 0.28)" },
  email: { bg: "#ffffff", outline: "rgba(11, 10, 9, 0.16)" }
};

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/* Theme-aware cursor tones — derived from the paper token so the white
   trial re-skins the cursor with no component changes. */
const paper = (percent: number) =>
  `color-mix(in srgb, var(--color-paper) ${percent}%, transparent)`;

type Blend = "normal" | "difference";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const measureRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const lens = lensRef.current;
    const label = labelRef.current;
    const measure = measureRef.current;
    if (!dot || !ring || !lens || !label || !measure) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const wideEnough = window.matchMedia("(min-width: 768px)");
    // The trailing cursor is motion; reduced-motion visitors keep the
    // native pointer instead of a snapped copy of it.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;

    /* Dot: exponential chase, tuned per second so refresh rate never
       changes the feel (1 - e^(-k·dt) is the frame-rate-safe lerp). */
    const DOT_SPEED = 34;
    /* Ring: critically damped spring (ζ ≈ 1) — soft, no overshoot. */
    const STIFFNESS = 190;
    const DAMPING = 28;

    let dotX = pointerX;
    let dotY = pointerY;
    let ringX = pointerX;
    let ringY = pointerY;
    let ringVX = 0;
    let ringVY = 0;

    let state: CursorState = "default";
    let brandKey: BrandKey | null = null;
    let stateLabel = "";
    let lensSize = 0;
    let pressed = false;
    let placed = false;
    let visible = false;
    let frame = 0;
    let lastTime = 0;

    /** Measure a label with the exact cursor typography. */
    const measureLabel = (text: string) => {
      measure.textContent = text;
      const width = measure.offsetWidth;
      measure.textContent = "";
      return Math.min(LENS_MAX, Math.max(LENS_MIN, width + LENS_PAD * 2));
    };

    const appearance = () => {
      const k = pressed ? 0.87 : 1;

      switch (state) {
        case "text":
          return {
            ring: 18 * k,
            ringBorder: paper(40),
            ringFill: "transparent",
            dot: 4 * k,
            lens: 0,
            lensBg: "transparent",
            lensOutline: "transparent",
            blend: "normal" as Blend
          };
        case "link":
          return {
            ring: 48 * k,
            ringBorder: paper(85),
            ringFill: paper(5),
            dot: 4 * k,
            lens: 0,
            lensBg: "transparent",
            lensOutline: "transparent",
            blend: "normal" as Blend
          };
        case "view":
          return {
            ring: lensSize * k,
            ringBorder: "transparent",
            ringFill: "transparent",
            dot: 0,
            lens: lensSize * k,
            lensBg: "var(--color-paper)",
            lensOutline: "transparent",
            blend: "normal" as Blend
          };
        case "invert":
          return {
            ring: 56 * k,
            ringBorder: "transparent",
            ringFill: "transparent",
            dot: 0,
            lens: 56 * k,
            lensBg: "#ffffff",
            lensOutline: "transparent",
            blend: "difference" as Blend
          };
        case "brand": {
          const size = BRAND_LENS * k;
          return {
            ring: size,
            ringBorder: "transparent",
            ringFill: "transparent",
            dot: 0,
            lens: size,
            lensBg: brandKey ? BRANDS[brandKey].bg : "#ece8df",
            lensOutline: brandKey ? BRANDS[brandKey].outline : "transparent",
            blend: "normal" as Blend
          };
        }
        case "hide":
          return {
            ring: 0,
            ringBorder: "transparent",
            ringFill: "transparent",
            dot: 0,
            lens: 0,
            lensBg: "transparent",
            lensOutline: "transparent",
            blend: "normal" as Blend
          };
        default:
          return {
            ring: RING_SIZE * k,
            ringBorder: paper(55),
            ringFill: "transparent",
            dot: DOT_SIZE * k,
            lens: 0,
            lensBg: "transparent",
            lensOutline: "transparent",
            blend: "normal" as Blend
          };
      }
    };

    /** Single source of truth — every style derives from
     *  (visible, state, brandKey, pressed), so nothing can drift. */
    const render = () => {
      const next = appearance();
      const lensActive = state === "view" || state === "invert" || state === "brand";
      const master = visible ? "1" : "0";

      ring.style.width = `${next.ring}px`;
      ring.style.height = `${next.ring}px`;
      ring.style.borderColor = next.ringBorder;
      ring.style.backgroundColor = next.ringFill;
      ring.style.opacity = master;

      dot.style.width = `${next.dot}px`;
      dot.style.height = `${next.dot}px`;
      dot.style.opacity = visible && next.dot > 0 && !lensActive ? "1" : "0";

      lens.style.width = `${next.lens}px`;
      lens.style.height = `${next.lens}px`;
      lens.style.backgroundColor = next.lensBg;
      lens.style.boxShadow = `inset 0 0 0 1px ${next.lensOutline}`;
      lens.style.mixBlendMode = next.blend;
      lens.style.opacity = visible && next.lens > 0 ? "1" : "0";
      lens.dataset.brand = state === "brand" && brandKey ? brandKey : "";

      label.textContent = state === "view" ? stateLabel : "";
    };

    const setVisible = (next: boolean) => {
      if (visible === next) return;
      visible = next;
      render();
    };

    const place = (x: number, y: number) => {
      pointerX = x;
      pointerY = y;
      // First sighting lands instantly — never sweep in from the old spot.
      if (!placed) {
        placed = true;
        dotX = x;
        dotY = y;
        ringX = x;
        ringY = y;
      }
      setVisible(true);
    };

    const readState = (target: Element | null) => {
      const explicit = target?.closest?.("[data-cursor]") as HTMLElement | null;
      brandKey = null;
      stateLabel = "";

      if (explicit) {
        const value = explicit.dataset.cursor as CursorState;
        const brand = explicit.dataset.cursorBrand as BrandKey | undefined;
        if (value === "brand" && brand && BRANDS[brand]) {
          brandKey = brand;
          state = "brand";
        } else {
          state = value;
          if (state === "view") {
            stateLabel = explicit.dataset.cursorLabel || "View";
            lensSize = measureLabel(stateLabel);
          }
        }
        render();
        return;
      }

      if (target?.closest?.(INTERACTIVE_SELECTOR)) {
        state = "link";
      } else if (target?.closest?.(TEXT_SELECTOR)) {
        state = "text";
      } else {
        state = "default";
      }
      render();
    };

    const paint = (now: number) => {
      frame = window.requestAnimationFrame(paint);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      // Clamp dt so a background-tab return can never explode the spring.
      const dt = Math.min(Math.max((now - lastTime) / 1000, 1 / 240), 1 / 30);
      lastTime = now;

      // Dot: fast exponential chase — near-instant, zero jitter.
      const dotBlend = 1 - Math.exp(-DOT_SPEED * dt);
      dotX += (pointerX - dotX) * dotBlend;
      dotY += (pointerY - dotY) * dotBlend;

      // Ring: critically damped spring — soft trail, no overshoot.
      ringVX += (STIFFNESS * (pointerX - ringX) - DAMPING * ringVX) * dt;
      ringVY += (STIFFNESS * (pointerY - ringY) - DAMPING * ringVY) * dt;
      ringX += ringVX * dt;
      ringY += ringVY * dt;

      dot.style.transform = `translate3d(${dotX.toFixed(2)}px, ${dotY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      lens.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%)`;
    };

    const isFine = (event: PointerEvent) => event.pointerType !== "touch";

    const handlePointerMove = (event: PointerEvent) => {
      if (!isFine(event)) return;
      place(event.clientX, event.clientY);
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (!isFine(event)) return;
      place(event.clientX, event.clientY);
      readState(event.target as Element | null);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!isFine(event)) return;
      place(event.clientX, event.clientY);
      pressed = true;
      render();
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (isFine(event)) place(event.clientX, event.clientY);
      pressed = false;
      render();
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const start = () => {
      document.documentElement.dataset.customCursor = "on";
      placed = false;
      render();

      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerover", handlePointerOver, { passive: true });
      window.addEventListener("pointerdown", handlePointerDown, { passive: true });
      window.addEventListener("pointerup", handlePointerUp, { passive: true });
      window.addEventListener("blur", handleLeave);
      document.addEventListener("mouseleave", handleLeave);
      document.addEventListener("mouseenter", handleEnter);

      lastTime = performance.now();
      frame = window.requestAnimationFrame(paint);
    };

    const stop = () => {
      delete document.documentElement.dataset.customCursor;
      window.cancelAnimationFrame(frame);

      visible = false;
      placed = false;
      pressed = false;
      state = "default";
      brandKey = null;

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("blur", handleLeave);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };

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

  const base =
    "pointer-events-none fixed left-0 top-0 z-[9990] hidden rounded-full md:block";

  return (
    <>
      {/* The lens — its own element so mix-blend-mode reaches the page.
          Label and brand logos are centred by the grid; the label is
          nowrap and the lens diameter is computed from the text, so
          nothing can spill. */}
      <div
        ref={lensRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          zIndex: 9988,
          display: "grid",
          placeItems: "center",
          overflow: "hidden",
          transition: `width 0.34s ${EASE}, height 0.34s ${EASE}, background-color 0.24s ease, opacity 0.2s ease`
        }}
        className={`${base} lens`}
      >
        <span
          ref={labelRef}
          className="select-none whitespace-nowrap font-mono text-[10px] font-medium uppercase leading-none tracking-[0.18em] text-void"
          style={{ marginRight: "-0.18em" }}
        />
        <BrandLogos />
      </div>

      {/* Hidden measurer — identical typography to the label */}
      <span
        ref={measureRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed left-0 top-0 hidden font-mono text-[10px] font-medium uppercase leading-none tracking-[0.18em] md:block"
      />

      {/* Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          width: RING_SIZE,
          height: RING_SIZE,
          border: "1.5px solid color-mix(in srgb, var(--color-paper) 55%, transparent)",
          transition: `width 0.32s ${EASE}, height 0.32s ${EASE}, border-color 0.24s ease, background-color 0.24s ease, opacity 0.2s ease`
        }}
        className={base}
      />

      {/* Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          width: DOT_SIZE,
          height: DOT_SIZE,
          transition: `width 0.26s ${EASE}, height 0.26s ${EASE}, opacity 0.2s ease`
        }}
        className={`${base} bg-paper`}
      />
    </>
  );
}

/** Crisp inline SVG marks, shown one at a time via [data-brand] in CSS. */
function BrandLogos() {
  return (
    <>
      <svg viewBox="0 0 16 16" className="cursor-logo cursor-logo-github" aria-hidden="true">
        <path
          fill="#ffffff"
          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
        />
      </svg>
      <svg viewBox="0 0 24 24" className="cursor-logo cursor-logo-linkedin" aria-hidden="true">
        <path
          fill="#ffffff"
          d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
        />
      </svg>
      <svg viewBox="0 0 24 24" className="cursor-logo cursor-logo-whatsapp" aria-hidden="true">
        <path
          fill="#ffffff"
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"
        />
      </svg>
      <svg viewBox="0 0 48 48" className="cursor-logo cursor-logo-email" aria-hidden="true">
        <path fill="#4caf50" d="M45,16.2l-5,2.75l-5,4.75L35,40h7c1.1,0,2-0.9,2-2V16.2z" />
        <path fill="#1e88e5" d="M3,16.2l3.614,1.71L13,23.7V40H6c-1.1,0-2-0.9-2-2V16.2z" />
        <path fill="#e53935" d="M35,11.2L24,19.45L13,11.2L12,17l1,6.7l11,8.25l11-8.25l1-6.7L35,11.2z" />
        <path fill="#c62828" d="M3,12.298V16.2l10,7.5V11.2L9.876,8.859C8.741,8.033,7.214,8.006,6.05,8.787L3,12.298z" />
        <path fill="#fbc02d" d="M45,12.298V16.2l-10,7.5V11.2l3.124-2.341c1.135-0.827,2.662-0.854,3.826-0.073L45,12.298z" />
      </svg>
    </>
  );
}
