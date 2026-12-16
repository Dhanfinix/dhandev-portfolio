import Image from "next/image";
import Link from "next/link";
import { ProjectPreview } from "@/components/ProjectPreviews";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WorkflowSplitTabs } from "@/components/WorkflowSplitTabs";
import { siteConfig } from "@/config/site";
import { getAllWork } from "@/lib/work";

export default function HomePage() {
  const projects = getAllWork();

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader variant="home" />

      <main id="main-content" className="flex-1">
        {/* Editorial Hero Section */}
        <section className="max-w-[1280px] mx-auto px-6 md:px-12 pt-12 pb-16 md:pt-16 md:pb-20 border-b border-outline">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-10 items-start">
            {/* Left-aligned main column */}
            <div className="md:col-span-7 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <p className="font-mono text-[13px] text-clay-ink">
                  {siteConfig.handle} · Android, macOS &amp; web engineering
                </p>
                <h1 className="font-display text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.04] tracking-[-0.025em] text-primary text-balance">
                  {siteConfig.name}
                </h1>
              </div>

              <p className="text-[19px] leading-[30px] text-on-surface max-w-prose text-pretty">
                {siteConfig.headline}
              </p>

              <p className="text-[16px] leading-[26px] text-on-surface-muted max-w-prose text-pretty">
                {siteConfig.bio}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-6">
                <a
                  href="#work"
                  className="inline-flex items-center justify-center min-h-[44px] bg-primary text-on-primary px-6 py-2 rounded-[6px] text-[14px] font-medium hover:bg-primary-hover active:bg-primary-hover/90 active:translate-y-[0.5px] transition-colors duration-[180ms]"
                >
                  View Selected Work
                </a>

                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[13px] font-medium text-primary hover:underline underline-offset-4 active:opacity-80 min-h-[44px] inline-flex items-center"
                  >
                    GitHub
                  </a>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[13px] font-medium text-primary hover:underline underline-offset-4 active:opacity-80 min-h-[44px] inline-flex items-center"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={siteConfig.links.playStoreSukun}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[13px] font-medium text-primary hover:underline underline-offset-4 active:opacity-80 min-h-[44px] inline-flex items-center"
                  >
                    Play Store
                  </a>
                  <a
                    href={siteConfig.links.email}
                    className="text-[13px] font-medium text-primary hover:underline underline-offset-4 active:opacity-80 min-h-[44px] inline-flex items-center"
                  >
                    Email
                  </a>
                </div>
              </div>

              {/* Editorial Table-of-Contents Index Strip */}
              <div className="pt-6 mt-2 border-t border-outline">
                <p className="text-[13px] text-on-surface-muted mb-2">
                  Shipped work index
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-1">
                  {projects.map(({ frontmatter }, idx) => (
                    <a
                      key={frontmatter.slug}
                      href={`#project-${frontmatter.slug}`}
                      className="min-h-[44px] inline-flex items-center gap-2 text-[13px] font-medium text-on-surface hover:text-primary active:opacity-80 transition-colors duration-[180ms]"
                    >
                      <span
                        className={`font-mono text-[12px] ${
                          idx % 2 === 0 ? "text-clay-ink" : "text-sage-ink"
                        }`}
                      >
                        {frontmatter.number}
                      </span>
                      <span className="truncate">{frontmatter.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Tactile Print Study + Metadata Block */}
            <aside className="md:col-span-5 flex flex-col gap-6">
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
                  <span>Plate 01 · {siteConfig.handle}</span>
                  <span>Jakarta, ID</span>
                </figcaption>
              </figure>

              <dl className="border-t border-outline">
                <div className="py-2.5 border-b border-outline flex items-baseline justify-between gap-4">
                  <dt className="text-[13px] text-on-surface-muted">
                    Identity
                  </dt>
                  <dd className="font-mono text-[12px] text-on-surface text-right">
                    {siteConfig.identityLabel}
                  </dd>
                </div>
                <div className="py-2.5 border-b border-outline flex items-baseline justify-between gap-4">
                  <dt className="text-[13px] text-on-surface-muted">Focus</dt>
                  <dd className="text-[14px] text-on-surface text-right">
                    {siteConfig.focus}
                  </dd>
                </div>
                <div className="py-2.5 border-b border-outline flex items-baseline justify-between gap-4">
                  <dt className="text-[13px] text-on-surface-muted">
                    Target role
                  </dt>
                  <dd className="text-[14px] text-on-surface text-right">
                    {siteConfig.availability}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {/* Selected Work Section */}
        <section
          id="work"
          className="max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-[13px] text-clay-ink mb-2">
                04 shipped products
              </p>
              <h2 className="font-display text-[32px] md:text-[40px] leading-[1.12] tracking-[-0.015em] text-primary mb-2">
                Selected work
              </h2>
              <p className="text-[16px] leading-[26px] text-on-surface-muted text-pretty">
                Four products built with AI-assisted workflows, engineered for
                real OS and domain constraints.
              </p>
            </div>
            <Link
              href="/resume"
              className="text-[13px] font-medium text-primary hover:underline underline-offset-4 active:opacity-80 min-h-[44px] inline-flex items-center shrink-0"
            >
              View full resume &amp; experience
            </Link>
          </div>

          <div className="divide-y divide-outline border-t border-outline">
            {projects.map(({ frontmatter }, index) => {
              const isReversed = index % 2 === 1;
              const accentClass =
                index % 2 === 0 ? "text-clay-ink" : "text-sage-ink";

              return (
                <Reveal key={frontmatter.slug}>
                  <article
                    id={`project-${frontmatter.slug}`}
                    className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-6"
                  >
                    <div
                      className={`md:col-span-6 flex flex-col gap-4 ${
                        isReversed ? "order-1 md:order-2" : ""
                      }`}
                    >
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-display italic text-[36px] leading-none ${accentClass}`}
                        >
                          {frontmatter.number}
                        </span>
                        <span className="font-mono text-[12px] leading-[18px] text-on-surface-muted">
                          {frontmatter.meta}
                        </span>
                      </div>

                      <h3 className="font-display text-[32px] md:text-[36px] leading-[1.14] tracking-[-0.015em] text-primary">
                        <Link
                          href={`/work/${frontmatter.slug}`}
                          className="hover:underline underline-offset-4"
                        >
                          {frontmatter.title}
                        </Link>
                      </h3>

                      <p className="text-[16px] leading-[26px] text-on-surface-muted text-pretty">
                        {frontmatter.summary}
                      </p>

                      <dl className="py-3 border-y border-outline flex flex-col gap-2">
                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                          <dt className="font-mono text-[12px] text-on-surface-muted shrink-0">
                            Architecture:
                          </dt>
                          <dd className="text-[14px] leading-[22px] text-on-surface">
                            {frontmatter.architectureLine}
                          </dd>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                          <dt className="font-mono text-[12px] text-on-surface-muted shrink-0">
                            Verified:
                          </dt>
                          <dd className="font-mono text-[12px] leading-[20px] text-primary">
                            {frontmatter.heroSpecLeftValue} ·{" "}
                            {frontmatter.heroSpecRightValue}
                          </dd>
                        </div>
                      </dl>

                      <div className="pt-1 flex flex-wrap items-center gap-6">
                        <Link
                          href={`/work/${frontmatter.slug}`}
                          aria-label={`Read ${frontmatter.title} case study`}
                          className="inline-flex items-center justify-center min-h-[44px] bg-surface-paper text-primary border border-control-border px-4 py-2 rounded-[6px] text-[13px] font-medium hover:border-primary hover:bg-accent-tint/50 active:bg-surface-tinted transition-colors duration-[180ms]"
                        >
                          Read {frontmatter.title} case study
                        </Link>
                        <a
                          href={frontmatter.primaryExternalLink.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${frontmatter.title}: ${frontmatter.primaryExternalLink.label}`}
                          className="text-[13px] font-medium text-on-surface hover:text-primary active:opacity-80 transition-colors duration-[180ms] min-h-[44px] inline-flex items-center"
                        >
                          {frontmatter.primaryExternalLink.label}
                        </a>
                        {frontmatter.secondaryExternalLink && (
                          <a
                            href={frontmatter.secondaryExternalLink.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${frontmatter.title}: ${frontmatter.secondaryExternalLink.label}`}
                            className="text-[13px] font-medium text-on-surface-muted hover:text-primary active:opacity-80 transition-colors duration-[180ms] min-h-[44px] inline-flex items-center"
                          >
                            {frontmatter.secondaryExternalLink.label}
                          </a>
                        )}
                      </div>
                    </div>

                    <Link
                      href={`/work/${frontmatter.slug}`}
                      aria-label={`Open ${frontmatter.title} case study`}
                      className={`group md:col-span-6 bg-surface-tinted border border-control-border rounded-[10px] p-6 md:p-8 flex justify-center hover:border-primary active:opacity-95 transition-colors duration-[180ms] ${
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
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-20 md:py-24">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
                <div className="lg:col-span-6 flex flex-col gap-3">
                  <p className="font-mono text-[13px] text-clay-on-ink">
                    Engineering methodology
                  </p>
                  <h2 className="font-display text-[32px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-on-ink">
                    How I build with AI
                  </h2>
                </div>
                <p className="lg:col-span-6 text-[16px] leading-[26px] text-on-ink-muted max-w-prose text-pretty">
                  AI speeds up implementation, while system boundaries, OS
                  constraints, and real-device verification stay human-owned.
                  Every shipped product follows the same four-stage loop.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-ink-outline">
                {siteConfig.workflowSteps.map((step) => (
                  <div
                    key={step.number}
                    className="p-6 md:p-8 border-r border-b border-ink-outline flex flex-col gap-2.5"
                  >
                    <span className="font-display italic text-[28px] leading-none text-clay-on-ink">
                      {step.number}
                    </span>
                    <h3 className="text-[18px] font-semibold leading-6 text-on-ink">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[24px] text-on-ink-muted text-pretty">
                      {step.description}
                    </p>
                  </div>
                ))}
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
