"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export default function ResearchVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!video) return;

    const updatePlayback = () => {
      if (reduceMotion.matches) {
        video.pause();
        video.currentTime = 0;
      } else {
        void video.play().catch(() => undefined);
      }
    };

    updatePlayback();
    reduceMotion.addEventListener("change", updatePlayback);
    return () => reduceMotion.removeEventListener("change", updatePlayback);
  }, []);

  return (
    <section id="home" className="relative isolate min-h-[72vh] overflow-hidden bg-graphite-deep sm:min-h-[78vh]" aria-labelledby="research-video-title">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/videos/daintymindz-research-in-motion.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/25 to-black/65" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/20" />

      <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-7xl items-center justify-center px-4 py-20 text-center sm:min-h-[78vh] sm:px-6 lg:px-12">
        <div className="max-w-4xl">
          <p className="hero-enter font-body text-[10px] font-bold uppercase tracking-[0.42em] text-amber sm:text-xs">
            Research in motion
          </p>
          <h2 id="research-video-title" className="hero-enter [--enter-step:1] mt-5 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-5xl">
            Research. Data.<br />Intelligent Systems.
          </h2>
          <p className="hero-enter [--enter-step:2] mx-auto mt-6 max-w-2xl font-body text-base leading-relaxed text-white/78 sm:text-lg">
            Transforming real-world evidence into technology for impact.
          </p>
          <Link
            href="/services"
            className="press hero-enter [--enter-step:3] press mt-8 inline-flex items-center justify-center rounded-2xl bg-amber px-8 py-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-graphite-deep shadow-2xl shadow-black/30 transition-all hover:bg-amber-light hover:shadow-[0_0_40px_rgba(213,156,16,0.35)] sm:text-sm"
          >
            Check Out Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
