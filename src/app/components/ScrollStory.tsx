"use client";

import { useEffect } from "react";

export default function ScrollStory() {
  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section"));

    root.classList.add("scroll-story-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("story-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    );

    sections.forEach((section, index) => {
      section.classList.add("story-section");
      if (index === 0 || section.getBoundingClientRect().top < window.innerHeight * 0.9) {
        section.classList.add("story-visible");
      } else {
        observer.observe(section);
      }
    });

    return () => {
      observer.disconnect();
      root.classList.remove("scroll-story-ready");
    };
  }, []);

  return null;
}
