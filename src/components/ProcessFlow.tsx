"use client";

import { motion } from "motion/react";
import { processSteps } from "@/data/portfolio";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The four-step engagement flow. A hairline draws itself across the
 * stages as they scroll into view; each node lights up in sequence.
 */
export function ProcessFlow() {
  return (
    <div className="relative mt-12">
      {/* Rail — draws across once the flow enters the viewport */}
      <div aria-hidden="true" className="absolute left-0 right-0 top-[22px] hidden sm:block">
        <div className="h-px w-full bg-line" />
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-25% 0px" }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
          className="absolute inset-x-0 top-0 h-px origin-left bg-ember"
        />
      </div>

      <ol className="grid gap-10 sm:grid-cols-4 sm:gap-6">
        {processSteps.map((step, index) => (
          <motion.li
            key={step.index}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.25 + index * 0.16 }}
            className="relative"
          >
            <div className="flex items-center gap-4 sm:block">
              <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line-strong bg-void font-mono text-[11px] tracking-[0.1em] text-paper">
                {step.index}
              </span>
              <h3 className="text-base font-medium text-paper sm:mt-6 sm:text-lg">
                {step.title}
              </h3>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist sm:mt-3">
              {step.copy}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
