"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../hooks/useTheme";
import { DURATION, EASE_OUT, RISE } from "./motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Research", href: "/research" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "News", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Team", href: "/team" },
  { label: "Careers", href: "/careers" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass py-3" : "bg-transparent py-6"
        }`}
      >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center shrink-0">
            <Logo
              prongsColor="var(--amber)"
              dantyColor="var(--foreground)"
              mndzColor="var(--foreground)"
            />
          </Link>

          <div className="hidden xl:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`golden-border relative font-body text-sm font-medium tracking-wide transition-colors duration-300 pb-1 ${
                  isActive(link.href)
                    ? "text-amber"
                    : "text-foreground/70 hover:text-amber"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4 shrink-0 max-w-fit">
              <ThemeToggle theme={theme} onToggle={toggleTheme} className="ms-auto" />
              <Link
                href="/careers"
                className="press hidden md:flex px-6 py-2.5 bg-amber text-graphite-deep font-display font-bold text-sm tracking-wider rounded-2xl hover:bg-amber-light transition-colors duration-300"
              >
                JOIN THE LAB
              </Link>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <span
                className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
                  mobileOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Menus animate open and close instantly, so a quick reopen is never swallowed. */}
      {mobileOpen && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: DURATION.base, ease: EASE_OUT }}
          className="mobile-overlay fixed inset-0 z-40 overflow-y-auto backdrop-blur-xl md:hidden"
        >
          <motion.div
            initial={{ y: RISE }}
            animate={{ y: 0 }}
            transition={{ duration: DURATION.slow, ease: EASE_OUT }}
            className="flex min-h-full flex-col items-center justify-center gap-5 px-6 py-24 text-center sm:gap-8"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`font-display text-2xl font-bold tracking-wider transition-colors duration-300 sm:text-3xl ${
                  isActive(link.href)
                    ? "text-amber"
                    : "text-foreground/80 hover:text-amber"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/careers"
              onClick={() => setMobileOpen(false)}
              className="press mt-2 px-8 py-3.5 bg-amber text-graphite-deep font-display font-bold text-base tracking-wider rounded-2xl sm:mt-4 sm:px-10 sm:py-4 sm:text-lg"
            >
              JOIN THE LAB
            </Link>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
