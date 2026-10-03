import { hashString, mulberry32 } from "@/lib/utils";
import { cn } from "@/lib/utils";

/**
 * Generated artwork for projects — no stock imagery anywhere on the site.
 * Each project's slug seeds a small PRNG, which picks one of four pattern
 * families (arcs, halftone, waves, rings) and its exact geometry. Same
 * slug in, same picture out, forever. Pure SVG, so it is crisp at any
 * size and costs nothing to load.
 *
 * Every stroke and fill draws with currentColor, so the artwork re-skins
 * with the theme (Warm Ink ↔ white trial) without touching this file.
 */
export function AbstractVisual({
  seed,
  className
}: {
  seed: string;
  className?: string;
}) {
  const art = build(seed);

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn("text-paper", className)}
    >
      {art}
    </svg>
  );
}

const EMBER = "text-ember";

function build(seed: string) {
  const rng = mulberry32(hashString(seed));
  const variant = Math.floor(rng() * 4);

  if (variant === 0) return arcs(rng);
  if (variant === 1) return halftone(rng);
  if (variant === 2) return waves(rng);
  return rings(rng);
}

/* Concentric dashed arcs radiating from an off-canvas point. */
function arcs(rng: () => number) {
  const cx = 60 + rng() * 280;
  const cy = 40 + rng() * 220;
  const count = 7 + Math.floor(rng() * 3);
  const emberIndex = Math.floor(rng() * count);

  return Array.from({ length: count }, (_, i) => {
    const r = 26 + i * (20 + rng() * 10);
    const dash = rng() > 0.4 ? `${20 + rng() * 90} ${14 + rng() * 30}` : undefined;
    const isEmber = i === emberIndex;
    return (
      <circle
        key={i}
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeOpacity={isEmber ? 0.85 : 0.16}
        strokeWidth={isEmber ? 1.6 : 1}
        strokeDasharray={dash}
        transform={`rotate(${rng() * 360} ${cx} ${cy})`}
        className={isEmber ? EMBER : undefined}
      />
    );
  });
}

/* A halftone field modulated by a sine landscape. */
function halftone(rng: () => number) {
  const phaseA = rng() * Math.PI * 2;
  const phaseB = rng() * Math.PI * 2;
  const freqA = 0.05 + rng() * 0.05;
  const freqB = 0.05 + rng() * 0.05;
  const dots: React.ReactElement[] = [];

  for (let x = 14; x < 400; x += 19) {
    for (let y = 12; y < 300; y += 19) {
      const n =
        Math.sin(x * freqA + phaseA) * Math.cos(y * freqB + phaseB) * 0.5 + 0.5;
      const r = 0.4 + n * 3.4;
      const ember = n > 0.82;
      dots.push(
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={r}
          fill="currentColor"
          fillOpacity={ember ? 0.9 : 0.12}
          className={ember ? EMBER : undefined}
        />
      );
    }
  }
  return dots;
}

/* A field of drifting horizontal current lines. */
function waves(rng: () => number) {
  const rows = 11 + Math.floor(rng() * 4);
  const emberRow = Math.floor(rng() * rows);
  const amplitude = 8 + rng() * 16;
  const frequency = 0.012 + rng() * 0.02;
  const phase = rng() * Math.PI * 2;

  return Array.from({ length: rows }, (_, row) => {
    const y = 18 + row * (264 / rows);
    let path = `M 0 ${y.toFixed(1)}`;
    for (let x = 40; x <= 400; x += 40) {
      const dy = Math.sin(x * frequency * 40 * 0.08 + phase + row * 0.35) * amplitude;
      path += ` Q ${x - 20} ${(y + dy).toFixed(1)} ${x} ${y.toFixed(1)}`;
    }
    const isEmber = row === emberRow;
    return (
      <path
        key={row}
        d={path}
        fill="none"
        stroke="currentColor"
        strokeOpacity={isEmber ? 0.85 : 0.16}
        strokeWidth={isEmber ? 1.6 : 1}
        className={isEmber ? EMBER : undefined}
      />
    );
  });
}

/* Nesting rotated squares with a crossing axis. */
function rings(rng: () => number) {
  const cx = 130 + rng() * 140;
  const cy = 90 + rng() * 120;
  const count = 6 + Math.floor(rng() * 3);
  const emberIndex = Math.floor(rng() * count);
  const tilt = (rng() - 0.5) * 8;

  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const size = 30 + i * (26 + rng() * 8);
        const isEmber = i === emberIndex;
        return (
          <rect
            key={i}
            x={cx - size / 2}
            y={cy - size / 2}
            width={size}
            height={size}
            fill="none"
            stroke="currentColor"
            strokeOpacity={isEmber ? 0.85 : 0.16}
            strokeWidth={isEmber ? 1.6 : 1}
            transform={`rotate(${tilt * i} ${cx} ${cy})`}
            className={isEmber ? EMBER : undefined}
          />
        );
      })}
      <line
        x1={cx - 260}
        y1={cy - 200}
        x2={cx + 260}
        y2={cy + 200}
        stroke="currentColor"
        strokeOpacity={0.16}
        strokeWidth={1}
      />
      <circle cx={cx} cy={cy} r={3} fill="currentColor" className={EMBER} />
    </g>
  );
}
