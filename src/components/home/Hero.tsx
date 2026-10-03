"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { personalInfo } from "@/data/portfolio";
import { AnimatedLines } from "@/components/ui/AnimatedLines";
import { Magnetic } from "@/components/ui/Magnetic";
import { HeroPhoto } from "@/components/home/HeroPhoto";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative flex min-h-[92svh] flex-col justify-center pb-20 pt-32 sm:pt-36">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Voice */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: reduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
              className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-ink/60 py-2 pl-3.5 pr-4 backdrop-blur"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-ember animate-pulse-dot" />
              <span className="min-w-0 font-mono text-[11px] tracking-[0.04em] text-mist">
                {personalInfo.availability}
              </span>
            </motion.p>

            <AnimatedLines
              as="h1"
              delay={0.45}
              className="mt-8 font-display text-[clamp(2.7rem,7.6vw,6rem)] leading-[0.98] tracking-[-0.01em] text-paper"
              lines={[
                "Building software",
                "that works",
                <Fragment key="accent">
                  <em className="italic text-ember">at scale.</em>
                </Fragment>
              ]}
            />

            <motion.p
              initial={{ opacity: 0, y: reduced ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}
              className="mt-8 max-w-xl text-base leading-relaxed text-mist sm:text-lg"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: reduced ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <Link
                  href="/projects"
                  data-cursor="invert"
                  className="inline-flex items-center gap-2.5 rounded-full bg-paper px-7 py-3.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember"
                >
                  View projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/contact"
                  data-cursor="link"
                  className="inline-flex items-center gap-2.5 rounded-full border border-line-strong px-7 py-3.5 text-sm font-semibold text-paper transition-colors duration-300 hover:border-paper hover:bg-ink"
                >
                  Get in touch
                </Link>
              </Magnetic>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-faint"
            >
              {personalInfo.location} · {personalInfo.responseTime}
            </motion.p>
          </div>

          {/* Portrait — circular frame, floating chips, metrics badge */}
          <motion.div
            initial={{ opacity: 0, y: reduced ? 0 : 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.65 }}
            className="pb-6 lg:col-span-4 lg:pb-0"
          >
            <HeroPhoto />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        aria-hidden="true"
        className="absolute bottom-7 left-5 hidden items-center gap-3 sm:left-8 lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-faint">
          Scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-line-strong">
          <motion.span
            className="absolute left-0 top-0 h-3 w-px bg-ember"
            animate={reduced ? undefined : { y: [-12, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
