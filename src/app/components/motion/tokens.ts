// Motion tokens. Mirrored as CSS custom properties in globals.css
// (--motion-fast, --motion-base, --motion-slow, --ease-out); keep both in sync.

/** Durations in seconds (motion's unit). */
export const DURATION = {
  fast: 0.15,
  base: 0.25,
  slow: 0.4,
} as const;

/** The one enter curve used across the site (ease-out). */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_OUT_CSS = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Distance a revealed element rises, in px. */
export const RISE = 12;

/** Fraction of an element that must be visible before it reveals. */
export const VIEW_AMOUNT = 0.2;

/** Delay between staggered items, and the cap on steps. */
export const STAGGER_STEP = 0.05;
export const STAGGER_MAX_STEPS = 6;

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
