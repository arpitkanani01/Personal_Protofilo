import type Lenis from "lenis";

/**
 * Module-level handle on the Lenis instance so any component (back-to-top,
 * page transitions, the mobile menu) can drive or pause smooth scrolling
 * without prop-drilling a context through the whole tree.
 */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis(): Lenis | null {
  return instance;
}

/** Scroll to the very top, using Lenis when it is running. */
export function scrollToTop(immediate = false) {
  if (instance) {
    instance.scrollTo(0, { immediate, duration: immediate ? 0 : 1.1 });
  } else {
    window.scrollTo({ top: 0, behavior: immediate ? "instant" : "smooth" });
  }
}
