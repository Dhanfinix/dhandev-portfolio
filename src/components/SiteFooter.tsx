import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PlayStoreIcon,
} from "@/components/Icons";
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
            {siteConfig.name} ({siteConfig.handle})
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
      className="max-w-[1280px] w-full mx-auto px-6 md:px-12 pt-14 pb-8"
    >
      <div
        id="contact"
        className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-outline items-start"
      >
        <div className="md:col-span-7 flex flex-col gap-2.5">
          <h2 className="text-[18px] font-semibold leading-6 tracking-[-0.005em] text-on-surface">
            {siteConfig.name} ({siteConfig.handle})
          </h2>
          <p className="text-[15px] leading-[24px] text-on-surface-muted max-w-prose text-pretty">
            {siteConfig.about}
          </p>
        </div>

        <div className="md:col-span-5 flex flex-col gap-3 md:items-end">
          <a
            href={siteConfig.links.email}
            className="text-[15px] font-medium text-primary hover:underline underline-offset-4 w-fit min-h-[44px] inline-flex items-center gap-2"
          >
            <MailIcon className="w-4 h-4 shrink-0" />
            <span>{siteConfig.email}</span>
          </a>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub (@Dhanfinix)"
              title="GitHub (@Dhanfinix)"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[6px] border border-control-border bg-surface-paper text-on-surface hover:border-primary hover:text-primary active:bg-surface-tinted transition-colors duration-[180ms]"
            >
              <GitHubIcon className="w-[18px] h-[18px]" />
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn (Muhammad Ramdhan)"
              title="LinkedIn"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[6px] border border-control-border bg-surface-paper text-on-surface hover:border-primary hover:text-primary active:bg-surface-tinted transition-colors duration-[180ms]"
            >
              <LinkedInIcon className="w-[18px] h-[18px]" />
            </a>
            <a
              href={siteConfig.links.playStoreSukun}
              target="_blank"
              rel="noreferrer"
              aria-label="Google Play Store (Sukun)"
              title="Google Play Store"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[6px] border border-control-border bg-surface-paper text-on-surface hover:border-primary hover:text-primary active:bg-surface-tinted transition-colors duration-[180ms]"
            >
              <PlayStoreIcon className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="font-mono text-[12px] leading-[18px] text-on-surface-muted">
          {siteConfig.handle} · Next.js, Tailwind &amp; MDX
        </p>
        <p className="font-mono text-[12px] leading-[18px] text-on-surface-muted">
          Tactile Swiss Utility v1.0
        </p>
      </div>
    </footer>
  );
}
