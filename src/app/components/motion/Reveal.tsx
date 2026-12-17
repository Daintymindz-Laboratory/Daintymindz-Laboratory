"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef, type ReactNode, type Ref } from "react";
import { revealOnScroll } from "./revealOnScroll";

type Tag = "div" | "section" | "header" | "ul" | "ol" | "li" | "article" | "figure" | "aside";

type RevealProps = {
  as?: Tag;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<"div">, "children">;

/**
 * Fades and lifts its element in when it scrolls into view (once).
 * Server HTML stays fully visible; see revealOnScroll.
 */
export function Reveal({ as = "div", children, ...props }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return revealOnScroll([ref.current]);
  }, []);

  const Component = as as "div";
  return (
    <Component ref={ref as Ref<HTMLDivElement>} data-reveal="" {...props}>
      {children}
    </Component>
  );
}

/**
 * Reveals each direct child as it scrolls into view. Children that enter
 * together are staggered (50 ms apart, capped at 6 steps).
 */
export function Stagger({ as = "div", children, ...props }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return revealOnScroll(
      Array.from(el.children).filter((c): c is HTMLElement => c instanceof HTMLElement),
      { stagger: true },
    );
  }, []);

  const Component = as as "div";
  return (
    <Component ref={ref as Ref<HTMLDivElement>} data-reveal="" {...props}>
      {children}
    </Component>
  );
}
