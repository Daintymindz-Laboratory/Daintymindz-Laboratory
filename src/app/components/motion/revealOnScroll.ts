import { animate, inView } from "motion";
import {
  DURATION,
  EASE_OUT,
  RISE,
  STAGGER_MAX_STEPS,
  STAGGER_STEP,
  VIEW_AMOUNT,
  prefersReducedMotion,
} from "./tokens";

type RevealOptions = {
  /** Stagger elements that enter the viewport together. */
  stagger?: boolean;
};

const noop = () => {};

/**
 * Reveal elements as they scroll into view.
 *
 * Runs after hydration only, so the server HTML never contains hidden content.
 * Elements already on screen (or above it) are left alone; only elements below
 * the fold are hidden, then faded and lifted in once when they enter the
 * viewport. With reduced motion nothing is hidden or moved.
 *
 * Returns a cleanup that restores every element it touched.
 */
export function revealOnScroll(
  elements: Iterable<HTMLElement>,
  { stagger = false }: RevealOptions = {},
): () => void {
  if (typeof window === "undefined" || prefersReducedMotion()) return noop;

  const viewportHeight = window.innerHeight;
  const targets = Array.from(elements).filter(
    (el) => el.getBoundingClientRect().top >= viewportHeight,
  );
  if (targets.length === 0) return noop;

  let batch = 0;
  let frame = 0;
  let scrollFrame = 0;
  const pending = new Set(targets);
  const restore = (el: HTMLElement) => {
    el.style.opacity = "";
    el.style.transform = "";
  };

  const reveal = (el: HTMLElement) => {
    if (!pending.delete(el)) return; // once
    const step = stagger ? Math.min(batch, STAGGER_MAX_STEPS - 1) : 0;
    batch += 1;
    if (!frame) {
      frame = requestAnimationFrame(() => {
        batch = 0;
        frame = 0;
      });
    }

    animate(
      el,
      { opacity: [0, 1], transform: [`translateY(${RISE}px)`, "translateY(0px)"] },
      { duration: DURATION.slow, ease: EASE_OUT, delay: step * STAGGER_STEP },
    ).then(() => restore(el));
    if (pending.size === 0) window.removeEventListener("scroll", onScroll);
  };

  // Safety net for fast scrolls and jumps (anchor links, End key): anything
  // that has reached the viewport, or been scrolled past, is revealed.
  function onScroll() {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      const limit = window.innerHeight * (1 - VIEW_AMOUNT);
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top < limit) reveal(el);
      });
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  const stops = targets.map((el) => {
    el.style.opacity = "0";
    el.style.transform = `translateY(${RISE}px)`;

    // Tall blocks may never show 20% of themselves; cap at half a screen.
    const height = el.getBoundingClientRect().height || 1;
    const amount = Math.min(VIEW_AMOUNT, (viewportHeight * 0.5) / height);

    return inView(el, () => reveal(el), { amount });
  });

  return () => {
    stops.forEach((stop) => stop());
    window.removeEventListener("scroll", onScroll);
    if (frame) cancelAnimationFrame(frame);
    if (scrollFrame) cancelAnimationFrame(scrollFrame);
    targets.forEach(restore);
  };
}
