import Image from "next/image";
import Link from "next/link";
import {
  AndroidIcon,
  AppleIcon,
  ArrowRightIcon,
  BlueprintIcon,
  CheckShieldIcon,
  CodeBracketIcon,
  DownloadIcon,
  ExternalLinkIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  MailIcon,
  PlayStoreIcon,
  SlidersIcon,
} from "@/components/Icons";
import { ProjectPreview } from "@/components/ProjectPreviews";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WorkflowSplitTabs } from "@/components/WorkflowSplitTabs";
import { siteConfig } from "@/config/site";
import { getAllWork, type WorkLink, type WorkSlug } from "@/lib/work";

const PROJECT_CARD_META: Record<
  WorkSlug,
  {
    platform: "android" | "macos" | "web";
    tag: string;
    punchline: string;
    proof: string;
  }
> = {
  "slow-down": {
    platform: "android",
    tag: "Local VpnService · Kotlin",
    punchline:
      "Throttles distracting apps to dial-up speeds on-device. Breaks doom-scrolling without root.",
    proof: "383.6 kbps measured · 42 JVM tests · 2.5 MB APK",
  },
  konekin: {
    platform: "macos",
    tag: "macOS Swift · USB Tether",
    punchline:
      "Native menu bar app sharing Mac internet to Android over USB without terminal babysitting.",
    proof: "Swift AppKit · Bundled ADB + Gnirehtet · DMG",
  },
  worksheet: {
    platform: "web",
    tag: "React 19 · PostgreSQL",
    punchline:
      "K-12 worksheet studio with a 3-attempt AI repair ladder, 609 science diagrams, and A4 PDF export.",
    proof: "Live at worksheet.dhandev.tech · 135+ tests",
  },
  sukun: {
    platform: "android",
    tag: "Play Store · AlarmManager",
    punchline:
      "Auto-silences Android during prayer times and restores volume across Doze mode and reboots.",
    proof: "Published on Google Play · v1.2.0",
  },
};

function PlatformIcon({ platform }: { platform: "android" | "macos" | "web" }) {
  switch (platform) {
    case "android":
      return <AndroidIcon className="w-4 h-4 text-sage-ink shrink-0" />;
    case "macos":
      return <AppleIcon className="w-4 h-4 text-on-surface shrink-0" />;
    case "web":
      return <GlobeIcon className="w-4 h-4 text-primary shrink-0" />;
  }
}

function ExternalActionIcon({ link }: { link: WorkLink }) {
  if (link.href.includes("github.com") && link.href.includes("/releases/")) {
    return <DownloadIcon className="w-[18px] h-[18px]" />;
  }
  if (link.href.includes("github.com")) {
    return <GitHubIcon className="w-[18px] h-[18px]" />;
  }
  if (link.href.includes("play.google.com")) {
    return <PlayStoreIcon className="w-[18px] h-[18px]" />;
  }
  return <ExternalLinkIcon className="w-[18px] h-[18px]" />;
}

const WORKFLOW_ICONS = [
  BlueprintIcon,
  CodeBracketIcon,
  SlidersIcon,
  CheckShieldIcon,
];

export default function HomePage() {
  const projects = getAllWork();

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader variant="home" />

      <main id="main-content" className="flex-1">
        {/* Editorial Hero Section */}
        <section className="max-w-[1280px] mx-auto px-6 md:px-12 py-12 md:py-20 border-b border-outline">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left-aligned main column */}
            <div className="md:col-span-7 flex flex-col gap-5">
              <div className="inline-flex items-center gap-3 text-on-surface-muted font-mono text-[13px]">
                <span className="text-clay-ink">{siteConfig.handle}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-2">
                  <AndroidIcon className="w-3.5 h-3.5 text-sage-ink" />
                  <AppleIcon className="w-3.5 h-3.5 text-on-surface" />
                  <GlobeIcon className="w-3.5 h-3.5 text-primary" />
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.5rem,5.8vw,4.5rem)] leading-[1.03] tracking-[-0.025em] text-primary text-balance">
                {siteConfig.name}
              </h1>

              <p className="text-[20px] md:text-[22px] leading-[1.45] text-on-surface max-w-[34ch] text-pretty font-medium">
                {siteConfig.headline}
              </p>

              <p className="text-[15px] leading-[24px] text-on-surface-muted max-w-prose text-pretty">
                {siteConfig.bio}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-primary text-on-primary px-5 py-2 rounded-[6px] text-[14px] font-medium hover:bg-primary-hover active:bg-primary-hover/90 active:translate-y-[0.5px] transition-colors duration-[180ms]"
                >
                  <span>View work</span>
                  <ArrowRightIcon className="w-4 h-4" />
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
                  <a
                    href={siteConfig.links.email}
                    aria-label={`Email ${siteConfig.email}`}
                    title={siteConfig.email}
                    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[6px] border border-control-border bg-surface-paper text-on-surface hover:border-primary hover:text-primary active:bg-surface-tinted transition-colors duration-[180ms]"
                  >
                    <MailIcon className="w-[18px] h-[18px]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Tactile Portrait Mat */}
            <aside className="md:col-span-5">
              <figure className="bg-surface-tinted border border-outline rounded-[10px] p-3">
                <Image
                  src="/images/portrait-hero.jpg"
                  alt="Portrait of Muhammad Ramdhan (dhandev) framed against Tactile Swiss paper relief and ink halftone wall art"
                  width={768}
                  height={655}
                  priority
                  fetchPriority="high"
                  className="w-full h-auto rounded-[6px] block"
                />
                <figcaption className="pt-2.5 px-1 flex items-center justify-between gap-2 font-mono text-[11px] text-on-surface-muted">
                  <span>{siteConfig.identityLabel}</span>
                  <span>Jakarta, ID</span>
                </figcaption>
              </figure>
            </aside>
          </div>
        </section>

        {/* Selected Work Section */}
        <section
          id="work"
          className="max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[13px] text-clay-ink mb-1">
                04 shipped products
              </p>
              <h2 className="font-display text-[32px] md:text-[40px] leading-[1.1] tracking-[-0.015em] text-primary">
                Selected work
              </h2>
            </div>
            <Link
              href="/resume"
              className="text-[13px] font-medium text-primary hover:underline underline-offset-4 active:opacity-80 min-h-[44px] inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Resume</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-outline border-t border-outline">
            {projects.map(({ frontmatter }, index) => {
              const isReversed = index % 2 === 1;
              const accentClass =
                index % 2 === 0 ? "text-clay-ink" : "text-sage-ink";
              const card = PROJECT_CARD_META[frontmatter.slug];

              return (
                <Reveal key={frontmatter.slug}>
                  <article
                    id={`project-${frontmatter.slug}`}
                    className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-6"
                  >
                    <div
                      className={`md:col-span-5 flex flex-col gap-4 ${
                        isReversed ? "order-1 md:order-2" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-display italic text-[32px] leading-none ${accentClass}`}
                        >
                          {frontmatter.number}
                        </span>
                        <PlatformIcon platform={card.platform} />
                        <span className="font-mono text-[12px] text-on-surface-muted">
                          {card.tag}
                        </span>
                      </div>

                      <h3 className="font-display text-[32px] md:text-[38px] leading-[1.1] tracking-[-0.015em] text-primary">
                        <Link
                          href={`/work/${frontmatter.slug}`}
                          className="hover:underline underline-offset-4"
                        >
                          {frontmatter.title}
                        </Link>
                      </h3>

                      <p className="text-[16px] leading-[26px] text-on-surface text-pretty">
                        {card.punchline}
                      </p>

                      <p className="font-mono text-[12px] leading-[20px] text-on-surface-muted pt-3 border-t border-outline">
                        {card.proof}
                      </p>

                      <div className="pt-1 flex flex-wrap items-center gap-2.5">
                        <Link
                          href={`/work/${frontmatter.slug}`}
                          aria-label={`Read ${frontmatter.title} case study`}
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-surface-paper text-primary border border-control-border px-4 py-2 rounded-[6px] text-[13px] font-medium hover:border-primary hover:bg-accent-tint/50 active:bg-surface-tinted transition-colors duration-[180ms]"
                        >
                          <span>Case study</span>
                          <ArrowRightIcon className="w-3.5 h-3.5" />
                        </Link>

                        <a
                          href={frontmatter.primaryExternalLink.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${frontmatter.title}: ${frontmatter.primaryExternalLink.label}`}
                          title={frontmatter.primaryExternalLink.label}
                          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[6px] border border-control-border bg-surface-paper text-on-surface hover:border-primary hover:text-primary active:bg-surface-tinted transition-colors duration-[180ms]"
                        >
                          <ExternalActionIcon
                            link={frontmatter.primaryExternalLink}
                          />
                        </a>

                        {frontmatter.secondaryExternalLink && (
                          <a
                            href={frontmatter.secondaryExternalLink.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${frontmatter.title}: ${frontmatter.secondaryExternalLink.label}`}
                            title={frontmatter.secondaryExternalLink.label}
                            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[6px] border border-control-border bg-surface-paper text-on-surface-muted hover:border-primary hover:text-primary active:bg-surface-tinted transition-colors duration-[180ms]"
                          >
                            <ExternalActionIcon
                              link={frontmatter.secondaryExternalLink}
                            />
                          </a>
                        )}
                      </div>
                    </div>

                    <Link
                      href={`/work/${frontmatter.slug}`}
                      aria-label={`Open ${frontmatter.title} case study`}
                      className={`group md:col-span-7 bg-surface-tinted border border-control-border rounded-[10px] p-6 md:p-8 flex justify-center hover:border-primary active:opacity-95 transition-colors duration-[180ms] ${
                        isReversed ? "order-2 md:order-1" : ""
                      }`}
                    >
                      <div className="w-full transition-transform duration-[260ms] group-hover:scale-[1.012]">
                        <ProjectPreview slug={frontmatter.slug} />
                      </div>
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Inverted Carbon Ink Band: AI-Assisted Engineering Workflow */}
        <section
          id="workflow"
          className="bg-ink-surface text-on-ink ink-band border-y border-ink-outline"
        >
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-20">
            <Reveal>
              <div className="mb-10">
                <p className="font-mono text-[13px] text-clay-on-ink mb-1">
                  Workflow
                </p>
                <h2 className="font-display text-[32px] md:text-[42px] leading-[1.08] tracking-[-0.02em] text-on-ink">
                  How I build with AI
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink-outline">
                {siteConfig.workflowSteps.map((step, idx) => {
                  const StepIcon = WORKFLOW_ICONS[idx];
                  return (
                    <div
                      key={step.number}
                      className="p-6 border-r border-b border-ink-outline flex flex-col gap-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <StepIcon className="w-5 h-5 text-clay-on-ink" />
                        <span className="font-mono text-[12px] text-on-ink-muted">
                          {step.number}
                        </span>
                      </div>
                      <h3 className="text-[16px] font-semibold leading-6 text-on-ink">
                        {step.title}
                      </h3>
                      <p className="text-[14px] leading-[22px] text-on-ink-muted text-pretty">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <WorkflowSplitTabs />
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
