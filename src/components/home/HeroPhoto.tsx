import { personalInfo, statistics } from "@/data/portfolio";

/**
 * The hero portrait: large circular frame with a thin soft ring, floating
 * stack chips around the edge, and the metrics badge overlapping the
 * bottom. All motion is CSS-only (`.chip-float` in globals.css) with a
 * different duration and phase per chip, so nothing syncs up — and the
 * global reduced-motion block keeps everything still for visitors who
 * ask for that.
 *
 * PHOTO PLACEHOLDER: this block is the swap point for the real photo.
 * Drop the file into /public (WebP or AVIF, ~800×800 for a crisp circle)
 * and replace the placeholder div below with:
 *
 *   <Image src="/arpit.webp" alt="Arpit Kanani" width={640} height={640}
 *          priority className="h-full w-full object-cover" />
 *
 * (The static export ships images unoptimized, so pre-export WebP/AVIF.)
 */

/* Confirmed chip copy. `sm` chips hide on small screens so nothing
   crowds the circle or the viewport. */
const CHIPS = [
  {
    label: "React & TypeScript",
    position: "-left-3 top-[9%] sm:-left-9",
    duration: "4.6s",
    delay: "0s",
    showOnMobile: true
  },
  {
    label: "Node.js",
    position: "-right-2 top-[24%] sm:-right-8",
    duration: "5.4s",
    delay: "0.8s",
    showOnMobile: true
  },
  {
    label: "Python & FastAPI",
    position: "-left-2 bottom-[26%] sm:-left-8",
    duration: "5s",
    delay: "1.4s",
    showOnMobile: true
  },
  {
    label: "AI / ML",
    position: "-right-3 bottom-[8%] sm:-right-9",
    duration: "4.2s",
    delay: "2s",
    showOnMobile: true
  }
];

const headline = statistics[0]; /* 10+ Projects built — the provided figure */

export function HeroPhoto() {
  return (
    <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[330px]">
      {/* Frame: thin soft outer ring + shadow, photo cropped to a circle */}
      <div className="relative rounded-full border border-line bg-ink-2 p-2.5 shadow-lift">
        <div className="relative aspect-square overflow-hidden rounded-full">
          {/* Placeholder until the real photo is provided */}
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-ink-2 via-ink to-ink-2">
            <span className="font-display text-7xl leading-none text-paper/25">
              {personalInfo.monogram}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-faint">
              Photo coming soon
            </span>
          </div>
        </div>
      </div>

      {/* Floating chips — small white pills, text floating clear of the curve */}
      {CHIPS.map((chip) => (
        <span
          key={chip.label}
          className={`chip-float absolute z-10 items-center rounded-full border border-black/5 bg-white px-[1.2em] py-[0.55em] text-[10px] font-medium text-[#16130e] shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)] sm:px-[1.15em] sm:py-[0.5em] sm:text-[11px] ${chip.showOnMobile ? "flex" : "hidden sm:flex"} ${chip.position}`}
          style={{ animationDuration: chip.duration, animationDelay: chip.delay }}
        >
          {chip.label}
        </span>
      ))}

      {/* Metrics badge overlapping the bottom edge of the frame */}
      <div className="absolute -bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-white/10 bg-[#141210] px-[1.25em] py-[0.85em] shadow-lift">
        <span className="font-display text-3xl leading-none text-white">
          {headline.value}
          {headline.suffix}
        </span>
        <span className="font-mono text-[9px] uppercase leading-[1.5] tracking-[0.14em] text-white/70">
          {headline.label.split(" ").map((word) => (
            <span key={word} className="block">
              {word}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
