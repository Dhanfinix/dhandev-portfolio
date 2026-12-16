import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader variant="detail" />

      <main
        id="main-content"
        className="flex-1 max-w-[1000px] w-full mx-auto px-6 md:px-12 py-20 md:py-28 flex flex-col justify-center"
      >
        <div className="max-w-xl flex flex-col gap-5">
          <p className="font-mono text-[13px] text-on-surface-muted">
            404 · Page not found
          </p>
          <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-primary">
            This page does not exist.
          </h1>
          <p className="text-[16px] leading-[26px] text-on-surface-muted text-pretty">
            The link may be outdated or the case study URL may have changed.
            Head back to the portfolio overview or jump straight to the shipped
            work.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center min-h-[44px] bg-primary text-on-primary px-5 py-2 rounded-[6px] text-[14px] font-medium hover:bg-primary-hover active:bg-primary-hover/90 active:translate-y-[0.5px] transition-colors duration-[180ms]"
            >
              Back to home
            </Link>
            <Link
              href="/#work"
              className="inline-flex items-center justify-center min-h-[44px] bg-surface-paper text-on-surface border border-control-border px-5 py-2 rounded-[6px] text-[14px] font-medium hover:border-primary hover:text-primary active:bg-surface-tinted transition-colors duration-[180ms]"
            >
              View selected work
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter compact />
    </div>
  );
}
