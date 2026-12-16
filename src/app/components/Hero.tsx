"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      section.style.setProperty("--mouse-x", `${x}%`);
      section.style.setProperty("--mouse-y", `${y}%`);
    };

    section.addEventListener("mousemove", handleMouseMove);
    return () => section.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="brand"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ "--mouse-x": "50%", "--mouse-y": "50%" } as React.CSSProperties}
    >
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background:
            "radial-gradient(circle 600px at var(--mouse-x) var(--mouse-y), rgba(213,156,16,0.08), transparent 70%)",
        }}
      />

      <div className="absolute top-20 left-10 w-64 h-64 border border-amber/5 rotate-45 animate-rotate-slow" />
      <div className="absolute bottom-20 right-10 w-48 h-48 border border-amber/5 rotate-12 animate-rotate-slow-reverse" />
      <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-amber/30 rounded-full animate-float" />
      <div className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 bg-amber/20 rounded-full animate-float delay-300" />

      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(213,156,16,1) 1px, transparent 1px), linear-gradient(90deg, rgba(213,156,16,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto pt-24 px-4 sm:px-6 lg:px-12 text-center">
        <Link
          href="/vision-2030"
          className="animate-fade-up opacity-0 group mx-auto mb-7 flex max-w-3xl flex-col gap-4 rounded-2xl border border-amber/25 bg-background/45 px-5 py-4 text-left shadow-2xl shadow-black/10 backdrop-blur-md transition-colors hover:border-amber/50 sm:flex-row sm:items-center sm:justify-between sm:px-6"
          aria-label="Explore Vision 2030: training 2,030 Africans by 2030"
        >
          <div>
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.35em] text-amber">
              Vision 2030
            </p>
            <p className="mt-1 font-display text-lg font-extrabold text-foreground sm:text-xl">
              Training 2,030 Africans by 2030
            </p>
          </div>
          <div className="flex items-center gap-4 sm:justify-end">
            <div className="min-w-32">
              <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
                <div className="h-full min-w-2 rounded-full bg-amber" style={{ width: `${(5 / 2030) * 100}%` }} />
              </div>
              <p className="mt-1.5 font-body text-[10px] font-semibold uppercase tracking-wider text-foreground/45">
                5 trained so far
              </p>
            </div>
            <span className="font-display text-sm font-bold text-amber transition-transform group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </div>
        </Link>

        <h1 className="animate-fade-up opacity-0 font-display font-extrabold leading-[1.02] tracking-tight text-foreground text-[1.85rem] sm:text-5xl md:text-6xl lg:text-6xl">
          Engineering
          <br />
          <span className="text-amber-gradient">Intelligent Futures.</span>
        </h1>

        <p className="animate-fade-up opacity-0 delay-400 mt-6 sm:mt-8 font-body text-base sm:text-lg md:text-2xl text-foreground/60 max-w-4xl mx-auto leading-relaxed font-light">
          Where precision meets innovation, engineering tomorrow&apos;s solutions
          with intellectual rigor and a global vision.
        </p>

        <div className="animate-fade-up opacity-0 delay-600 mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
          <Link
            href="/research"
            className="group relative px-8 sm:px-10 py-3.5 sm:py-4 bg-amber text-graphite-deep font-display font-bold text-xs sm:text-sm tracking-widest rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(213,156,16,0.3)]"
          >
            <span className="relative z-10">EXPLORE OUR RESEARCH</span>
            <div className="absolute inset-0 bg-amber-light translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </Link>
          <Link
            href="/careers"
            className="px-8 sm:px-10 py-3.5 sm:py-4 border border-foreground/20 text-foreground/70 font-display font-semibold text-xs sm:text-sm tracking-widest rounded-2xl hover:border-amber/50 hover:text-amber transition-all duration-300"
          >
            JOIN THE LAB
          </Link>
        </div>

        <div className="animate-fade-in opacity-0 delay-800 mt-12 flex flex-col items-center gap-2">
          <span className="font-body text-[10px] tracking-[0.4em] uppercase text-foreground/30">
            Scroll to explore
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-amber/50 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
