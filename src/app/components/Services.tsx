"use client";

import Link from "next/link";
import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { thrusts } from "../data/research";

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, 0.1);

  return (
    <section id="research-thrusts" ref={ref} className="relative py-32 lg:py-40 overflow-hidden">
      <div className="section-depth absolute inset-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div
          className={`flex items-center gap-4 mb-6 ${
            inView ? "animate-fade-up" : "opacity-0"
          }`}
        >
          <div className="geo-diamond" />
          <span className="font-body text-xs font-semibold tracking-[0.4em] uppercase text-amber">
            Research Thrusts
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-amber/30 to-transparent" />
        </div>

        <div
          className={`max-w-3xl mb-20 ${
            inView ? "animate-fade-up delay-200" : "opacity-0"
          }`}
        >
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl leading-[1.05] text-foreground">
            Research systems built for <span className="text-amber-gradient">real-world intelligence</span>
          </h2>
          <p className="mt-6 font-body text-base sm:text-lg text-foreground/60 leading-relaxed">
            Our core thrusts connect academic inquiry, product engineering, and
            field execution to produce resilient, deployable intelligence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {thrusts.map((thrust, i) => (
            <Link
              key={thrust.title}
              href={`/research/${thrust.slug}`}
              className={`organic-panel group relative overflow-hidden p-8 lg:p-10 ${i % 2 === 0 ? "rounded-[2.5rem_2.5rem_5rem_2.5rem]" : "rounded-[2.5rem_5rem_2.5rem_2.5rem]"} card-hover ${
                inView ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${300 + i * 120}ms` }}
            >
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-amber/0 blur-2xl transition-all duration-700 group-hover:bg-amber/10" />

              <div className="relative z-10">
                <div className="w-14 h-14 mb-6 flex items-center justify-center border border-amber/20 rounded-2xl text-amber font-display font-extrabold text-xl">
                  0{i + 1}
                </div>

                <h3 className="font-display font-bold text-2xl text-foreground group-hover:text-amber transition-colors duration-300 mb-4">
                  {thrust.title}
                </h3>

                <p className="font-body text-sm leading-relaxed text-foreground/50 mb-6">
                  {thrust.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {thrust.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-[10px] font-body font-semibold tracking-wider uppercase border border-amber/15 text-amber/50 rounded-2xl"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/research"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-foreground/15 text-foreground/70 font-display font-semibold text-sm tracking-widest rounded-2xl hover:border-amber/50 hover:text-amber transition-all duration-300"
          >
            EXPLORE ALL THRUSTS
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
