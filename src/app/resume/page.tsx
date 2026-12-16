import type { Metadata } from "next";
import Link from "next/link";
import { PrintResumeButton } from "@/components/PrintResumeButton";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { resumeData } from "@/config/resume";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Muhammad Ramdhan (dhandev): Android Developer at EDTS and AI-assisted software engineer.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="print:hidden">
        <SiteHeader variant="detail" />
      </div>

      <main
        id="main-content"
        className="flex-1 max-w-[920px] w-full mx-auto px-6 md:px-10 py-10 md:py-14 print:max-w-none print:px-0 print:py-0"
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-outline print:hidden">
          <div>
            <p className="text-[13px] font-medium text-on-surface-muted">
              Curriculum vitae · A4 print-ready
            </p>
            <p className="text-[14px] text-on-surface-muted">
              Optimized for direct PDF export via browser print dialog.
            </p>
          </div>
          <PrintResumeButton />
        </div>

        {/* Printable Tactile Swiss Resume Sheet */}
        <article className="bg-surface-paper border border-outline rounded-[10px] p-8 md:p-12 print:border-0 print:rounded-none print:p-0 print:bg-white">
          {/* Header */}
          <header className="pb-6 border-b border-outline flex flex-col md:flex-row md:items-end justify-between gap-4 print:pb-4">
            <div className="flex flex-col gap-1">
              <h1 className="font-display text-[36px] leading-[40px] md:text-[44px] md:leading-[48px] tracking-[-0.02em] text-primary print:text-[32px] print:leading-[36px]">
                {resumeData.name}
              </h1>
              <p className="text-[16px] font-medium text-on-surface print:text-[14px]">
                {resumeData.title}
              </p>
            </div>

            <div className="flex flex-col md:items-end gap-0 font-mono text-[12px] leading-[18px] text-on-surface-muted print:gap-0.5 print:text-[11px]">
              <span>{resumeData.location}</span>
              <a
                href={`mailto:${resumeData.email}`}
                className="text-primary hover:underline underline-offset-4 min-h-[44px] inline-flex items-center print:min-h-0"
              >
                {resumeData.email}
              </a>
              <div className="flex flex-wrap gap-x-4 gap-y-0">
                <a
                  href={`https://${resumeData.github}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary min-h-[44px] inline-flex items-center print:min-h-0"
                >
                  {resumeData.github}
                </a>
                <a
                  href={`https://${resumeData.linkedin}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary min-h-[44px] inline-flex items-center print:min-h-0"
                >
                  {resumeData.linkedin}
                </a>
              </div>
            </div>
          </header>

          {/* Summary */}
          <section className="py-6 border-b border-outline print:py-4">
            <h2 className="text-[13px] font-medium text-on-surface-muted mb-2">
              Summary
            </h2>
            <p className="text-[15px] leading-[24px] text-on-surface text-pretty print:text-[13px] print:leading-[20px]">
              {resumeData.summary}
            </p>
          </section>

          {/* Experience */}
          <section className="py-6 border-b border-outline print:py-4">
            <h2 className="text-[13px] font-medium text-on-surface-muted mb-4 print:mb-3">
              Professional experience
            </h2>

            <div className="flex flex-col gap-6 print:gap-4">
              {resumeData.experience.map((org) => (
                <div key={org.company} className="flex flex-col gap-3 print:gap-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[17px] font-semibold text-primary print:text-[15px]">
                      {org.company}
                    </h3>
                    {org.totalTenure && (
                      <span className="font-mono text-[12px] text-on-surface-muted">
                        {org.totalTenure}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 pl-3 border-l border-outline print:gap-2.5">
                    {org.roles.map((role) => (
                      <div
                        key={`${role.title}-${role.period}`}
                        className="flex flex-col gap-1 print:break-inside-avoid"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <p className="text-[15px] font-semibold text-on-surface print:text-[13.5px]">
                            {role.title}{" "}
                            <span className="font-normal text-on-surface-muted">
                              · {role.employmentType}
                            </span>
                          </p>
                          <span className="font-mono text-[12px] text-on-surface-muted shrink-0 print:text-[11px]">
                            {role.period}
                          </span>
                        </div>
                        <ul className="list-disc pl-4 space-y-1 text-[14px] leading-[22px] text-on-surface-muted print:text-[12.5px] print:leading-[18px]">
                          {role.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Independent AI-Assisted Products */}
          <section className="py-6 border-b border-outline print:py-4">
            <h2 className="text-[13px] font-medium text-on-surface-muted mb-4 print:mb-3">
              Selected independent products ({resumeData.handle})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2 print:gap-3">
              {resumeData.selectedProducts.map((product) => (
                <div
                  key={product.slug}
                  className="border border-outline rounded-[6px] p-4 bg-surface/50 print:bg-white print:p-3 print:break-inside-avoid"
                >
                  <div className="flex items-baseline justify-between gap-2 mb-0.5">
                    <Link
                      href={`/work/${product.slug}`}
                      className="text-[15px] font-semibold text-primary hover:underline underline-offset-4 min-h-[44px] inline-flex items-center print:min-h-0 print:text-[13.5px]"
                    >
                      {product.name}
                    </Link>
                  </div>
                  <p className="font-mono text-[11px] text-on-surface-muted mb-1.5">
                    {product.meta}
                  </p>
                  <p className="text-[13.5px] leading-[20px] text-on-surface-muted print:text-[12px] print:leading-[17px]">
                    {product.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="py-6 border-b border-outline print:py-4 print:break-inside-avoid">
            <h2 className="text-[13px] font-medium text-on-surface-muted mb-3">
              Technical skills
            </h2>

            <dl className="flex flex-col gap-2.5 print:gap-1.5">
              {resumeData.skills.map((group) => (
                <div
                  key={group.category}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-4 text-[13.5px] font-semibold text-on-surface print:text-[12.5px]">
                    {group.category}
                  </dt>
                  <dd className="sm:col-span-8 text-[13.5px] leading-[21px] text-on-surface-muted print:text-[12.5px] print:leading-[18px]">
                    {group.items}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Education & Certifications */}
          <section className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6 print:pt-4 print:grid-cols-2 print:gap-4 print:break-inside-avoid">
            <div>
              <h2 className="text-[13px] font-medium text-on-surface-muted mb-3">
                Education
              </h2>
              {resumeData.education.map((edu) => (
                <div key={edu.school} className="flex flex-col gap-1">
                  <p className="text-[15px] font-semibold text-on-surface print:text-[13.5px]">
                    {edu.school}
                  </p>
                  <p className="text-[14px] text-on-surface-muted print:text-[12.5px]">
                    {edu.degree}
                  </p>
                  <p className="font-mono text-[12px] text-on-surface-muted print:text-[11px]">
                    {edu.period}
                  </p>
                  <p className="text-[13px] leading-[19px] text-on-surface-muted mt-1 print:text-[12px]">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-[13px] font-medium text-on-surface-muted mb-3">
                Certifications
              </h2>
              <div className="flex flex-col gap-3 print:gap-2">
                {resumeData.certifications.map((cert) => (
                  <div key={cert.credentialId} className="flex flex-col gap-0.5">
                    <p className="text-[14px] font-semibold text-on-surface print:text-[13px]">
                      {cert.name}
                    </p>
                    <p className="font-mono text-[11.5px] text-on-surface-muted">
                      {cert.issuer} · {cert.date} · ID: {cert.credentialId}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </article>
      </main>

      <div className="print:hidden">
        <SiteFooter compact />
      </div>
    </div>
  );
}
