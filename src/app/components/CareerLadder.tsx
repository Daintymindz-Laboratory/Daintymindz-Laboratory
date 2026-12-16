"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  { level: "06", title: "Principal Researcher", description: "Set research direction, lead major programmes, and represent the laboratory's scholarship." },
  { level: "05", title: "Senior Research Associate", description: "Lead complex workstreams, mentor and coach growing researchers, and strengthen research quality." },
  { level: "04", title: "Research Associate", description: "Own defined workstreams, deliver rigorous research outputs, and learn to coach Junior Research Associates." },
  { level: "03", title: "Junior Research Associate", description: "Contribute to supervised delivery and begin coached mentorship practice, learning how to guide others." },
  { level: "02", title: "Summer Research Associate", description: "Complete the six-month graduate research training programme." },
  { level: "01", title: "Intern", description: "Build foundational experience through a structured, mentored placement." },
] as const;

function Climber() {
  return (
    <svg viewBox="0 0 44 58" className="h-12 w-9 drop-shadow-[0_5px_10px_rgba(213,156,16,0.35)]" aria-hidden="true">
      <circle cx="22" cy="8" r="6" fill="var(--amber-light)" />
      <path d="M22 15v19M22 21L10 29M22 21l12-8M22 34L12 49M22 34l12 15" fill="none" stroke="var(--amber)" strokeLinecap="round" strokeWidth="5" />
      <circle cx="9" cy="30" r="3" fill="var(--amber-light)" />
      <circle cx="35" cy="12" r="3" fill="var(--amber-light)" />
    </svg>
  );
}

export default function CareerLadder() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(steps.length - 1);
  const [hasClimbed, setHasClimbed] = useState(false);
  const [isClimbing, setIsClimbing] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasClimbed(true);
        if (!reduceMotion) {
          setIsClimbing(true);
          window.setTimeout(() => setActive(0), 350);
          window.setTimeout(() => setIsClimbing(false), 3100);
        }
        else setActive(0);
        observer.disconnect();
      }
    }, { threshold: 0.18 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative mx-auto mt-12 max-w-5xl pb-4 pt-12">
      <div className="absolute left-0 top-0 w-24 text-center md:left-1/2 md:w-40 md:-translate-x-1/2" aria-hidden="true">
        <span className="font-display text-3xl text-amber">↑</span>
        <p className="font-body text-[9px] font-bold uppercase tracking-[0.3em] text-amber/70">Grow upward</p>
      </div>

      <div className="absolute bottom-0 left-8 top-12 w-3 rounded-full border border-amber/35 bg-amber/15 md:left-[calc(50%-4rem)]" aria-hidden="true" />
      <div className="absolute bottom-0 left-20 top-12 w-3 rounded-full border border-amber/35 bg-amber/15 md:left-auto md:right-[calc(50%-4rem)]" aria-hidden="true" />

      <div
        className={`absolute left-[3.5rem] z-30 -translate-x-1/2 -translate-y-1/2 transition-[top] ease-[cubic-bezier(.22,1,.36,1)] md:left-1/2 ${!hasClimbed ? "duration-0" : isClimbing ? "duration-[2600ms]" : "duration-700"}`}
        style={{ top: `${((active + 0.5) / steps.length) * 100}%` }}
        aria-label={`Career climber at ${steps[active].title}`}
      >
        <Climber />
      </div>

      <div className="relative space-y-5">
        {steps.map((step, index) => {
          const isHighest = index === 0;
          const isStartingPoint = index === steps.length - 1;
          const placeLeft = index % 2 === 0;
          const isActive = active === index;

          return (
            <article key={step.level} className="relative flex min-h-32 items-center">
              <span className={`absolute left-8 top-1/2 z-10 h-3 w-15 -translate-y-1/2 rounded-full border transition-all duration-500 md:left-1/2 md:w-32 md:-translate-x-1/2 ${isActive ? "border-amber bg-amber shadow-[0_0_26px_rgba(213,156,16,0.55)]" : "border-amber/40 bg-amber/70"}`} aria-hidden="true" />
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={isActive}
                className={`ml-28 w-[calc(100%-7rem)] rounded-[1.75rem] border p-5 text-left shadow-xl shadow-black/5 backdrop-blur-sm transition-all duration-500 md:ml-0 md:w-[calc(50%-6rem)] md:p-6 ${placeLeft ? "md:mr-auto md:text-right" : "md:ml-auto"} ${isActive ? "-translate-y-1 border-amber/55 bg-amber/12 shadow-[0_22px_60px_rgba(213,156,16,0.12)]" : "border-foreground/8 bg-background/45 hover:border-amber/30"}`}
              >
                <div className={`flex items-center gap-3 ${placeLeft ? "md:justify-end" : ""}`}>
                  <span className="font-display text-xs font-bold text-amber">{step.level}</span>
                  {isHighest && <span className="rounded-full border border-amber/30 px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-wider text-amber">Highest grade</span>}
                  {isStartingPoint && <span className="rounded-full border border-foreground/15 px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-wider text-foreground/50">Start here</span>}
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-foreground sm:text-2xl">{step.title}</h3>
                <p className="mt-2 font-body text-sm leading-7 text-foreground/55">{step.description}</p>
                <span className={`mt-3 inline-block font-body text-[9px] font-bold uppercase tracking-[0.2em] text-amber transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}>Current rung</span>
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
