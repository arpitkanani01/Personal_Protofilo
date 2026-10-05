"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity
} from "motion/react";

/** Wrap a value into [min, max) so the loop is seamless. */
function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

/**
 * The stack marquee. Drifts left at a base speed; scrolling accelerates it
 * and can send it backwards; moving the pointer across it adds a surge.
 * Everything springs, so the reaction feels weighted rather than twitchy.
 */
export function Marquee({
  items,
  baseVelocity = 0.55
}: {
  items: string[];
  baseVelocity?: number;
}) {
  const reduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 60,
    stiffness: 380
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.6], {
    clamp: false
  });
  const skewX = useTransform(smoothVelocity, [-1800, 1800], [-5, 5]);
  const directionRef = useRef(1);
  const boostRef = useRef(1);
  const targetBoostRef = useRef(1);
  const lastMoveRef = useRef(0);
  const lastClientXRef = useRef(0);

  // Pointer surge: fast horizontal sweeps briefly multiply the speed.
  const handlePointerMove = (event: React.PointerEvent) => {
    if (event.pointerType === "touch") return;
    const now = performance.now();
    if (now - lastMoveRef.current > 40) {
      const dx = Math.abs(event.clientX - lastClientXRef.current);
      targetBoostRef.current = Math.min(3.2, 1 + dx * 0.045);
      lastClientXRef.current = event.clientX;
      lastMoveRef.current = now;
    }
  };

  useAnimationFrame((_, delta) => {
    // Ease the boost back to idle whenever the pointer rests.
    const idle = performance.now() - lastMoveRef.current > 160;
    if (idle) targetBoostRef.current = 1;
    boostRef.current += (targetBoostRef.current - boostRef.current) * 0.06;

    const factor = velocityFactor.get();
    if (factor < 0) directionRef.current = -1;
    else if (factor > 0) directionRef.current = 1;

    let moveBy = directionRef.current * baseVelocity * (delta / 1000);
    moveBy += moveBy * factor;
    moveBy *= boostRef.current;

    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`);

  if (reduced) {
    return (
      <div className="mask-fade-x overflow-hidden border-y border-line py-6" aria-hidden="true">
        <div className="flex w-max items-center">
          {items.map((item) => (
            <Item key={item} label={item} />
          ))}
          {/* Doubled so a short stack still spans wide screens. */}
          {items.map((item, index) => (
            <Item key={`echo-${item}-${index}`} label={item} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="mask-fade-x relative overflow-hidden border-y border-line py-6 sm:py-7"
      onPointerMove={handlePointerMove}
      aria-hidden="true"
    >
      <motion.div style={{ x, skewX }} className="flex w-max items-center will-change-transform">
        {items.map((item, index) => (
          <Item key={`${item}-${index}`} label={item} />
        ))}
        {items.map((item, index) => (
          <Item key={`echo-${item}-${index}`} label={item} />
        ))}
      </motion.div>
    </div>
  );
}

function Item({ label }: { label: string }) {
  return (
    <span className="flex items-center whitespace-nowrap">
      <span className="px-5 font-display text-2xl text-paper/85 sm:px-7 sm:text-4xl">
        {label}
      </span>
      <svg width="10" height="10" viewBox="0 0 10 10" className="shrink-0 text-ember" aria-hidden="true">
        <rect x="1.6" y="1.6" width="6.8" height="6.8" fill="currentColor" transform="rotate(45 5 5)" />
      </svg>
    </span>
  );
}
