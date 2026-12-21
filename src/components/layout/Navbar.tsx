"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandSocialIcon } from "@/components/foundation/BrandSocialIcon";
import { NAV_ITEMS, RESUME_URL, SITE_IDENTITY, SOCIAL_LINKS } from "@/data/site";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const headerSocials = SOCIAL_LINKS.filter(
    (s) => s.label === "GitHub" || s.label === "LinkedIn"
  );

  return (
    <header className="relative z-[var(--z-nav)] w-full">
      <div className="mx-auto flex w-full max-w-[var(--container-max)] items-center justify-between px-[var(--gutter-x)] pt-7 pb-3 md:justify-end">
        {/* Compact brand mark visible only on mobile; desktop relies on Hero KUNAL. */}
        <a
          href="#home"
          className="relative rounded-sm bg-washi/80 px-1.5 py-0.5 font-[family-name:var(--font-display)] text-xl tracking-tight text-charcoal backdrop-blur-[2px] md:hidden"
        >
          {SITE_IDENTITY.brandWordmark}
          <span className="text-sakura-red">{SITE_IDENTITY.brandAccentDot}</span>
        </a>

        {/* Desktop navigation matching refrences/approved-portfolio.png */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isHome = item.id === "home";
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`font-[family-name:var(--font-serif)] text-[15px] tracking-[0.01em] text-charcoal transition-colors hover:text-sakura-red ${
                      isHome
                        ? "underline decoration-sakura-red decoration-[1.5px] underline-offset-[6px]"
                        : "ink-link-sweep"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-link-sweep group inline-flex items-center gap-1 font-[family-name:var(--font-serif)] text-[15px] tracking-[0.01em] text-charcoal transition-colors hover:text-sakura-red"
              >
                <span>Resume</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>
            </li>
          </ul>

          <div className="ml-2 flex items-center gap-4">
            {headerSocials.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="text-charcoal/90 transition-colors hover:text-sakura-red"
              >
                <BrandSocialIcon name={link.label} className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </nav>

        {/* Mobile menu button */}
        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-sm p-2 text-charcoal transition-colors hover:text-sakura-red md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="washi-paper-bg border-b border-[var(--border-hairline)] px-[var(--gutter-x)] py-6 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block font-[family-name:var(--font-serif)] text-lg text-charcoal transition-colors hover:text-sakura-red ${
                    item.id === "home"
                      ? "underline decoration-sakura-red decoration-[1.5px] underline-offset-[5px]"
                      : ""
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 font-[family-name:var(--font-serif)] text-lg text-charcoal transition-colors hover:text-sakura-red"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </li>
          </ul>

          <div className="mt-5 flex items-center gap-5 border-t border-[var(--border-hairline-subtle)] pt-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                aria-label={link.label}
                className="inline-flex items-center gap-1.5 font-[family-name:var(--font-sans)] text-xs text-charcoal/85 hover:text-sakura-red"
              >
                <BrandSocialIcon name={link.label} className="h-4 w-4" />
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
