import Image from "next/image";
import Link from "next/link";
import { ProjectPreview } from "@/components/ProjectPreviews";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/config/site";
import { getAllWork } from "@/lib/work";

export default function HomePage() {
  const projects = getAllWork();

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader variant="home" />

      <main id="main-content" className="flex-1">
        {/* Editorial Hero Section */}
        <section className="max-w-[1280px] mx-auto px-6 md:px-12 pt-12 pb-16 md:pt-16 md:pb-16 border-b border-outline">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left-aligned main column */}
            <div className="md:col-span-7 flex flex-col gap-6">
              <h1 className="font-display text-[clamp(2.25rem,5.2vw,4rem)] leading-[1.06] tracking-[-0.02em] text-primary text-balance">
                {siteConfig.name}
              </h1>

              <p className="text-[18px] leading-[29px] text-on-surface max-w-prose text-pretty">
                {siteConfig.headline}
              </p>

              <p className="text-[16px] leading-[26px] text-on-surface-muted max-w-prose text-pretty">
                {siteConfig.bio}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6">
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
                    className="text-[13px] font-medium text-primary hover:underline underline-offset-4 min-h-[44px] inline-flex items-center"
                  >
                    GitHub
                  </a>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[13px] font-medium text-primary hover:underline underline-offset-4 min-h-[44px] inline-flex items-center"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={siteConfig.links.playStoreSukun}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[13px] font-medium text-primary hover:underline underline-offset-4 min-h-[44px] inline-flex items-center"
                  >
                    Play Store
                  </a>
                  <a
                    href={siteConfig.links.email}
                    className="text-[13px] font-medium text-primary hover:underline underline-offset-4 min-h-[44px] inline-flex items-center"
                  >
                    Email
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Tactile Print Study + Metadata Block */}
            <aside className="md:col-span-5 flex flex-col gap-6">
              <div className="bg-surface-tinted border border-outline rounded-[10px] p-3">
                <Image
                  src="/images/portrait-hero.jpg"
                  alt="Portrait of Muhammad Ramdhan (dhandev) framed against Tactile Swiss paper relief and ink halftone wall art"
                  width={768}
                  height={655}
                  priority
                  fetchPriority="high"
                  className="w-full h-auto rounded-[6px] block"
                />
              </div>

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
                  <dt className="text-[13px] text-on-surface-muted">
                    Focus
                  </dt>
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
          className="max-w-[1280px] mx-auto px-6 md:px-12 py-16 border-b border-outline"
        >
          <div className="max-w-2xl mb-12">
            <h2 className="text-[24px] font-semibold leading-[30px] tracking-[-0.01em] text-on-surface mb-2">
              Selected work
            </h2>
            <p className="text-[16px] leading-[26px] text-on-surface-muted text-pretty">
              Four products built with AI-assisted workflows, engineered for
              real OS and domain constraints.
            </p>
          </div>

          <div className="divide-y divide-outline border-t border-outline">
            {projects.map(({ frontmatter }, index) => {
              const isReversed = index % 2 === 1;
              return (
                <article
                  key={frontmatter.slug}
                  className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div
                    className={`md:col-span-6 flex flex-col gap-4 ${
                      isReversed ? "order-1 md:order-2" : ""
                    }`}
                  >
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-[12px] leading-[18px] text-on-surface-muted">
                        {frontmatter.number} / {frontmatter.meta}
                      </span>
                      <h3 className="font-display text-[32px] leading-[38px] tracking-[-0.01em] text-primary">
                        <Link
                          href={`/work/${frontmatter.slug}`}
                          className="hover:underline underline-offset-4"
                        >
                          {frontmatter.title}
                        </Link>
                      </h3>
                    </div>

                    <p className="text-[16px] leading-[26px] text-on-surface-muted text-pretty">
                      {frontmatter.summary}
                    </p>

                    <div className="pt-2 border-t border-outline">
                      <p className="text-[14px] leading-[22px] text-on-surface">
                        <span className="font-mono text-[12px] text-on-surface-muted mr-2">
                          Architecture:
                        </span>
                        {frontmatter.architectureLine}
                      </p>
                    </div>

                    <div className="pt-1 flex flex-wrap items-center gap-6">
                      <Link
                        href={`/work/${frontmatter.slug}`}
                        aria-label={`Read ${frontmatter.title} case study`}
                        className="text-[13px] font-medium text-primary hover:underline underline-offset-4 active:opacity-80 min-h-[44px] inline-flex items-center"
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

                  <div
                    className={`md:col-span-6 bg-surface-tinted border border-outline rounded-[10px] p-6 md:p-8 flex justify-center ${
                      isReversed ? "order-2 md:order-1" : ""
                    }`}
                  >
                    <ProjectPreview slug={frontmatter.slug} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* AI-Assisted Engineering Workflow Section */}
        <section
          id="workflow"
          className="max-w-[1280px] mx-auto px-6 md:px-12 py-16 border-b border-outline"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-8 flex flex-col gap-4">
              <h2 className="font-display text-[30px] leading-[36px] md:text-[40px] md:leading-[46px] tracking-[-0.015em] text-primary">
                How I Build with AI
              </h2>
              <p className="text-[16px] leading-[26px] text-on-surface-muted max-w-prose text-pretty">
                AI accelerates implementation, not engineering judgment. Every
                shipped app follows a repeatable loop where architecture and
                verification remain human-led.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-outline border-t border-b border-outline">
              {siteConfig.workflowSteps.map((step) => (
                <div key={step.number} className="py-6 flex flex-col gap-1.5">
                  <span className="font-mono text-[12px] leading-[18px] text-on-surface-muted">
                    {step.number} / {step.title}
                  </span>
                  <p className="text-[16px] leading-[26px] text-on-surface text-pretty">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
