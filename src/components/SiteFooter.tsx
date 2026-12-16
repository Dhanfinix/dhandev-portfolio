import { siteConfig } from "@/config/site";

interface SiteFooterProps {
  compact?: boolean;
}

export function SiteFooter({ compact = false }: SiteFooterProps) {
  if (compact) {
    return (
      <footer className="max-w-[1280px] w-full mx-auto px-6 md:px-12 py-8 border-t border-outline">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-mono text-[12px] leading-[18px] text-on-surface-muted">
            {siteConfig.name} ({siteConfig.handle}) · Built with Next.js,
            Tailwind CSS, and MDX.
          </p>
          <a
            href={siteConfig.links.email}
            className="font-mono text-[12px] leading-[18px] text-primary hover:underline underline-offset-4 min-h-[44px] inline-flex items-center"
          >
            {siteConfig.email}
          </a>
        </div>
      </footer>
    );
  }

  return (
    <footer
      id="about"
      className="max-w-[1280px] w-full mx-auto px-6 md:px-12 pt-16 pb-8"
    >
      <div
        id="contact"
        className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-outline"
      >
        <div className="md:col-span-7 flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold leading-6 tracking-[-0.005em] text-on-surface">
            About {siteConfig.name} ({siteConfig.handle})
          </h2>
          <p className="text-[16px] leading-[26px] text-on-surface-muted max-w-prose text-pretty">
            {siteConfig.about}
          </p>
        </div>

        <div className="md:col-span-5 flex flex-col gap-3">
          <p className="text-[16px] leading-[26px] text-on-surface text-balance">
            Interested in working together or discussing an AI-assisted software
            engineering role?
          </p>
          <a
            href={siteConfig.links.email}
            className="text-[14px] font-medium text-primary hover:underline underline-offset-4 w-fit min-h-[44px] inline-flex items-center"
          >
            {siteConfig.email}
          </a>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="text-[13px] font-medium text-on-surface-muted hover:text-primary transition-colors duration-[180ms] min-h-[44px] inline-flex items-center"
            >
              GitHub
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-[13px] font-medium text-on-surface-muted hover:text-primary transition-colors duration-[180ms] min-h-[44px] inline-flex items-center"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.links.playStoreSukun}
              target="_blank"
              rel="noreferrer"
              className="text-[13px] font-medium text-on-surface-muted hover:text-primary transition-colors duration-[180ms] min-h-[44px] inline-flex items-center"
            >
              Play Store
            </a>
          </div>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="font-mono text-[12px] leading-[18px] text-on-surface-muted">
          {siteConfig.name} ({siteConfig.handle}) · Built with Next.js, Tailwind
          CSS, and MDX.
        </p>
        <p className="font-mono text-[12px] leading-[18px] text-on-surface-muted">
          Tactile Swiss Utility v1.0
        </p>
      </div>
    </footer>
  );
}
