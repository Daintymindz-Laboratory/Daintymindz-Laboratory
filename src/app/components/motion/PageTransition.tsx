"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { revealOnScroll } from "./revealOnScroll";
import { DURATION, EASE_OUT } from "./tokens";

// True once the first page of the visit has rendered on the client.
let hasRenderedOnce = false;

/** Top-level `main section`s that do not manage their own reveals. */
function sectionsToReveal(root: HTMLElement): HTMLElement[] {
  const candidates = Array.from(root.querySelectorAll<HTMLElement>("main section")).filter(
    (section) =>
      !section.closest("[data-reveal]") &&
      !section.querySelector("[data-reveal]") &&
      !section.hasAttribute("data-no-reveal"),
  );
  return candidates.filter(
    (section) => !candidates.some((other) => other !== section && other.contains(section)),
  );
}

/**
 * Wraps each page (rendered from app/template.tsx, which remounts on every
 * client navigation). Fades the new page in on client navigation only, never
 * on the first load, and reveals the page's sections as they scroll into view.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [fadeIn] = useState(() => {
    if (typeof window === "undefined") return false;
    const navigated = hasRenderedOnce;
    hasRenderedOnce = true;
    return navigated;
  });

  useEffect(() => {
    if (!ref.current) return;
    return revealOnScroll(sectionsToReveal(ref.current));
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={fadeIn && !reduceMotion ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: DURATION.base, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
