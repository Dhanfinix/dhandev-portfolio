"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface SiteHeaderProps {
  variant?: "home" | "detail";
}

export function SiteHeader({ variant = "home" }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  if (variant === "detail") {
    return (
      <header className="border-b border-outline bg-surface">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 min-h-[44px] text-primary font-medium text-[14px] hover:underline underline-offset-4 transition-colors duration-[180ms] rounded-[6px]"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            <span>Back to Work</span>
          </Link>

          <Link
            href="/"
            className="font-bold text-[18px] leading-6 text-primary tracking-[-0.01em] rounded-[6px] min-h-[44px] inline-flex items-center"
          >
            dhandev.
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="border-b border-outline bg-surface">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-bold text-[18px] leading-6 text-primary tracking-[-0.01em] rounded-[6px] min-h-[44px] inline-flex items-center"
        >
          dhandev.
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          <a
            href="#work"
            className="text-[13px] font-medium text-on-surface-muted hover:text-primary transition-colors duration-[180ms] min-h-[44px] inline-flex items-center"
          >
            Work
          </a>
          <a
            href="#workflow"
            className="text-[13px] font-medium text-on-surface-muted hover:text-primary transition-colors duration-[180ms] min-h-[44px] inline-flex items-center"
          >
            Workflow
          </a>
          <a
            href="#about"
            className="text-[13px] font-medium text-on-surface-muted hover:text-primary transition-colors duration-[180ms] min-h-[44px] inline-flex items-center"
          >
            About
          </a>
          <a
            href="#contact"
            className="text-[13px] font-medium text-on-surface-muted hover:text-primary transition-colors duration-[180ms] min-h-[44px] inline-flex items-center"
          >
            Contact
          </a>
          <Link
            href="/resume"
            className="inline-flex items-center justify-center min-h-[44px] bg-surface-paper text-on-surface border border-control-border px-4 py-2 rounded-[6px] text-[13px] font-medium hover:border-primary hover:text-primary active:bg-surface-tinted transition-colors duration-[180ms]"
          >
            Resume
          </Link>
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center gap-2 min-h-[44px] px-3 rounded-[6px] border border-control-border bg-surface-paper text-on-surface text-[13px] font-medium hover:border-primary hover:text-primary active:bg-surface-tinted transition-colors duration-[180ms]"
        >
          {mobileOpen ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          )}
          <span>{mobileOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-outline bg-surface px-6 py-5"
        >
          <div className="flex flex-col gap-2">
            <a
              href="#work"
              onClick={() => setMobileOpen(false)}
              className="text-[14px] font-medium text-on-surface hover:text-primary min-h-[44px] inline-flex items-center"
            >
              Work
            </a>
            <a
              href="#workflow"
              onClick={() => setMobileOpen(false)}
              className="text-[14px] font-medium text-on-surface hover:text-primary min-h-[44px] inline-flex items-center"
            >
              Workflow
            </a>
            <a
              href="#about"
              onClick={() => setMobileOpen(false)}
              className="text-[14px] font-medium text-on-surface hover:text-primary min-h-[44px] inline-flex items-center"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="text-[14px] font-medium text-on-surface hover:text-primary min-h-[44px] inline-flex items-center"
            >
              Contact
            </a>
            <Link
              href="/resume"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center min-h-[44px] bg-surface-paper text-on-surface border border-control-border px-4 py-2 rounded-[6px] text-[13px] font-medium w-fit hover:border-primary hover:text-primary active:bg-surface-tinted"
            >
              Resume
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
