import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/MdxComponents";
import { ProjectPreview } from "@/components/ProjectPreviews";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAllWork, getNextWork, getWorkBySlug } from "@/lib/work";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllWork().map((item) => ({ slug: item.frontmatter.slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return {};

  return {
    title: `${work.frontmatter.title} Case Study`,
    description: work.frontmatter.summary,
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  const { frontmatter, content } = work;
  const nextWork = getNextWork(frontmatter.slug);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader variant="detail" />

      <main className="flex-1">
        {/* Editorial Article Header */}
        <section className="max-w-[1000px] mx-auto px-6 md:px-8 pt-14 pb-12">
          <div className="flex flex-col gap-4 mb-10">
            <h1 className="font-display text-[36px] leading-[40px] md:text-[64px] md:leading-[68px] tracking-[-0.02em] text-primary">
              {frontmatter.title}
            </h1>
            <p className="text-[18px] leading-[29px] text-on-surface-muted max-w-2xl text-pretty">
              {frontmatter.summary}
            </p>
          </div>

          {/* Horizontal Metadata Strip */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-t border-b border-outline">
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-[12px] text-on-surface-muted uppercase">
                Platform
              </dt>
              <dd className="text-[14px] leading-[22px] text-on-surface">
                {frontmatter.platform}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-[12px] text-on-surface-muted uppercase">
                Role
              </dt>
              <dd className="text-[14px] leading-[22px] text-on-surface">
                {frontmatter.role}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-[12px] text-on-surface-muted uppercase">
                Architecture
              </dt>
              <dd className="font-mono text-[12px] leading-[18px] text-on-surface">
                {frontmatter.architectureShort}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-[12px] text-on-surface-muted uppercase">
                Links
              </dt>
              <dd className="flex flex-wrap items-center gap-x-4 gap-y-1 min-w-0">
                <a
                  href={frontmatter.primaryExternalLink.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[13px] font-medium text-primary hover:underline underline-offset-4"
                >
                  {frontmatter.primaryExternalLink.label}
                </a>
                {frontmatter.secondaryExternalLink && (
                  <a
                    href={frontmatter.secondaryExternalLink.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[13px] font-medium text-on-surface hover:text-primary hover:underline underline-offset-4"
                  >
                    {frontmatter.secondaryExternalLink.label}
                  </a>
                )}
                {frontmatter.identifier && (
                  <span className="font-mono text-[12px] text-on-surface-muted w-full break-words">
                    {frontmatter.identifier}
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </section>

        {/* Wide Hero Device Showcase Frame seated on Warm Stone Mat */}
        <section className="max-w-[1000px] mx-auto px-6 md:px-8 pb-12">
          <div className="bg-surface-tinted border border-outline rounded-[10px] p-6 md:p-8">
            <div className="bg-surface-paper border border-outline rounded-[10px] p-6 md:p-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5 flex justify-center">
                  <ProjectPreview slug={frontmatter.slug} compact />
                </div>

                <div className="md:col-span-7 flex flex-col gap-4">
                  <span className="font-mono text-[12px] leading-[18px] text-on-surface-muted uppercase">
                    {frontmatter.heroEyebrow}
                  </span>
                  <h2 className="font-display text-[28px] md:text-[32px] leading-[36px] md:leading-[38px] tracking-[-0.01em] text-primary">
                    {frontmatter.heroHeading}
                  </h2>
                  <p className="text-[16px] leading-[26px] text-on-surface-muted text-pretty">
                    {frontmatter.heroDescription}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-outline">
                    <div>
                      <p className="font-mono text-[12px] text-on-surface-muted uppercase">
                        {frontmatter.heroSpecLeftLabel}
                      </p>
                      <p className="text-[14px] leading-[22px] text-on-surface">
                        {frontmatter.heroSpecLeftValue}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[12px] text-on-surface-muted uppercase">
                        {frontmatter.heroSpecRightLabel}
                      </p>
                      <p className="text-[14px] leading-[22px] text-on-surface">
                        {frontmatter.heroSpecRightValue}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Verified Screenshot Gallery */}
        <ScreenshotGallery slug={frontmatter.slug} />

        {/* Single-Column Readable Editorial Layout (max-width 720px) */}
        <article className="max-w-[720px] mx-auto px-6 md:px-0 pb-16 flex flex-col gap-4">
          <MDXRemote
            source={content}
            components={mdxComponents}
            options={{ blockJS: false }}
          />

          {/* Next Project Navigation Footer */}
          {nextWork && (
            <section className="pt-8 mt-8 border-t border-outline">
              <Link
                href={`/work/${nextWork.slug}`}
                className="block bg-surface-paper border border-outline rounded-[10px] p-6 hover:border-primary transition-colors duration-[180ms]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-[12px] leading-[18px] text-on-surface-muted">
                      Next Case Study
                    </span>
                    <h3 className="font-display text-[28px] md:text-[32px] leading-[36px] text-primary">
                      {nextWork.title}
                    </h3>
                    <p className="text-[14px] leading-[22px] text-on-surface-muted">
                      {nextWork.meta}
                    </p>
                  </div>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </section>
          )}
        </article>
      </main>

      <SiteFooter compact />
    </div>
  );
}
