"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProcessStep {
  step: string;
  title: string;
  copy: string;
}

/**
 * A workflow that performs itself as you scroll: each step ticks over when it
 * reaches the middle of the viewport, the rail between them fills, and the
 * counter keeps pace. Nothing here is decorative motion for its own sake —
 * it shows where a project currently stands.
 */
export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  const [active, setActive] = useState(0);
  const items = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const index = items.current.findIndex((el) => el === entry.target);
          if (index >= 0) setActive((previous) => Math.max(previous, index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    items.current.forEach((element) => element && observer.observe(element));
    return () => observer.disconnect();
  }, [steps.length]);

  /* The rail runs from the first badge to the last, so it fills to 100%
     when the final step is reached. */
  const fill = steps.length > 1 ? (active / (steps.length - 1)) * 100 : 100;

  return (
    <div>
      {/* Status line */}
      <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 shadow-chip">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          Workflow
        </span>

        <span>
          Step{" "}
          <span className="text-ink">
            {Math.min(active + 1, steps.length)}
          </span>{" "}
          of {steps.length}
        </span>

        <span className="ml-auto tabular-nums text-ink">
          {Math.round(((active + 1) / steps.length) * 100)}%
        </span>
      </div>

      <div className="relative">
        {/* Track and progress rail, sitting behind the cards */}
        <div
          className="pointer-events-none absolute bottom-10 left-[41px] top-10 w-px"
          aria-hidden="true"
        >
          <div className="h-full w-px bg-line" />
          <div
            className="absolute left-0 top-0 w-px bg-gradient-to-b from-accent to-coral transition-[height] duration-700 ease-out"
            style={{ height: `${fill}%` }}
          />
        </div>

        <ol className="relative space-y-3">
          {steps.map((item, index) => {
            const isDone = index < active;
            const isActive = index === active;

            return (
              <li
                key={item.step}
                ref={(element) => {
                  items.current[index] = element;
                }}
                className={cn(
                  "relative z-10 flex gap-4 rounded-2xl border p-5 transition-[background-color,border-color,box-shadow] duration-500",
                  isDone || isActive
                    ? "border-line-strong bg-surface shadow-soft"
                    : "border-line bg-surface/60"
                )}
              >
                <span
                  className={cn(
                    "grid h-10 w-10 shrink-0 place-items-center rounded-full border font-mono text-xs font-bold transition-colors duration-500",
                    isDone
                      ? "border-transparent bg-ink text-white"
                      : isActive
                        ? "border-transparent bg-accent text-white shadow-accent"
                        : "border-line bg-canvas text-faint"
                  )}
                >
                  {isDone ? <Check className="h-4 w-4" /> : item.step}
                </span>

                <div className="pt-0.5">
                  <h3
                    className={cn(
                      "font-display text-base font-semibold tracking-tight transition-colors duration-500",
                      isDone || isActive ? "text-ink" : "text-faint"
                    )}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.copy}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
