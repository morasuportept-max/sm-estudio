"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Button from "./Button";

type Link = { label: string; href: string };

export default function Navbar({
  logoText,
  subtitle,
  links,
  ctaLabel,
  onCtaClick,
}: {
  logoText: string;
  subtitle?: string;
  links: Link[];
  ctaLabel: string;
  onCtaClick?: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [menuOpen]);

  return (
    <div className="sticky top-0 z-20">
      {/* Content passing underneath dissolves into the bar instead of clipping hard. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-full h-10 transition-opacity duration-300 ease-standard"
        style={{
          opacity: scrolled ? 1 : 0,
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />
      <div
        className={`relative flex flex-wrap items-center justify-between gap-3 border-b px-8 py-4 transition-all duration-400 ease-standard ${
          scrolled
            ? "border-sm-cream-dark/80 bg-sm-cream/75 shadow-[0_8px_24px_-12px_rgba(38,33,29,0.25)] backdrop-blur-xl"
            : "border-transparent bg-transparent backdrop-blur-none"
        }`}
      >
        <a href="#hero" aria-label={`${logoText} — voltar ao topo`} className="flex items-center gap-2.5 cursor-pointer">
          <Image
            src="/images/logo.jpg"
            alt={logoText}
            width={48}
            height={48}
            className="rounded-full transition-transform duration-150 ease-standard hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] active:duration-100"
          />
        </a>

        <nav className="hidden flex-wrap gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href + l.label}
              href={l.href}
              className="whitespace-nowrap text-sm text-sm-ink no-underline transition-colors hover:text-sm-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="dark" size="sm" icon="none" onClick={onCtaClick}>
            {ctaLabel}
          </Button>

          <div ref={menuRef} className="relative md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-controls="navbar-menu"
              aria-label="Abrir menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-sm-cream-dark text-sm-ink transition-colors duration-150 ease-standard hover:bg-sm-cream-dark active:scale-90 active:duration-100"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d={menuOpen ? "M5 5L19 19M19 5L5 19" : "M4 7H20M4 12H20M4 17H20"}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div
              id="navbar-menu"
              role="menu"
              className="absolute right-0 top-[calc(100%+12px)] flex w-56 origin-top-right flex-col gap-1 rounded-lg border border-sm-cream-dark bg-sm-cream p-2 shadow-md transition-[opacity,transform] duration-200 ease-standard"
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "scale(1) translateY(0)" : "scale(0.95) translateY(-6px)",
                pointerEvents: menuOpen ? "auto" : "none",
              }}
            >
              {links.map((l) => (
                <a
                  key={l.href + l.label}
                  href={l.href}
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="whitespace-nowrap rounded-md px-4 py-2.5 text-sm text-sm-ink no-underline transition-colors hover:bg-sm-cream-dark hover:text-sm-gold"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
