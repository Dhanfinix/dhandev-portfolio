import type { ReactNode } from "react";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

interface WorkflowComparisonProps {
  aiItems: string[];
  humanItems: string[];
}

export function WorkflowComparison({
  aiItems = [],
  humanItems = [],
}: WorkflowComparisonProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
      <div className="bg-surface-paper border border-outline rounded-[10px] p-6 flex flex-col gap-3">
        <span className="font-mono text-[12px] leading-[18px] text-on-surface-muted uppercase tracking-[0.02em]">
          Accelerated with AI
        </span>
        <ul className="space-y-2.5 text-[14px] leading-[22px] text-on-surface list-disc pl-4 marker:text-on-surface-muted">
          {aiItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="bg-surface-paper border border-outline rounded-[10px] p-6 flex flex-col gap-3">
        <span className="font-mono text-[12px] leading-[18px] text-on-surface-muted uppercase tracking-[0.02em]">
          Owned &amp; Verified by Hand
        </span>
        <ul className="space-y-2.5 text-[14px] leading-[22px] text-on-surface list-disc pl-4 marker:text-primary">
          {humanItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

interface EngineeringNoteProps {
  eyebrow?: string;
  title: string;
  children: ReactNode;
}

export function EngineeringNote({
  eyebrow = "Engineering Note",
  title,
  children,
}: EngineeringNoteProps) {
  return (
    <section className="bg-surface-tinted border border-outline rounded-[10px] p-6 md:p-8 flex flex-col gap-3 my-4">
      <span className="font-mono text-[12px] leading-[18px] text-on-surface-muted uppercase tracking-[0.02em]">
        {eyebrow}
      </span>
      <h3 className="text-[18px] font-semibold leading-6 tracking-[-0.005em] text-on-surface">
        {title}
      </h3>
      <div className="flex flex-col gap-3 text-[16px] leading-[26px] text-on-surface-muted">
        {children}
      </div>
    </section>
  );
}

interface BenchmarkRow {
  target: string;
  measured: string;
  delta: string;
  context: string;
}

export function BenchmarkTable({ rows = [] }: { rows?: BenchmarkRow[] }) {
  return (
    <div className="bg-surface-paper border border-outline rounded-[10px] overflow-x-auto my-4">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-outline bg-surface">
            <th className="py-3 px-4 font-mono text-[12px] font-medium text-on-surface-muted uppercase">
              Cap
            </th>
            <th className="py-3 px-4 font-mono text-[12px] font-medium text-on-surface-muted uppercase">
              Measured
            </th>
            <th className="py-3 px-4 font-mono text-[12px] font-medium text-on-surface-muted uppercase">
              Delta
            </th>
            <th className="py-3 px-4 font-mono text-[12px] font-medium text-on-surface-muted uppercase">
              Environment
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline">
          {rows.map((row) => (
            <tr key={`${row.target}-${row.context}`}>
              <td className="py-3 px-4 font-mono text-[13px] text-on-surface">
                {row.target}
              </td>
              <td className="py-3 px-4 font-mono text-[13px] text-primary font-medium tabular-nums">
                {row.measured}
              </td>
              <td className="py-3 px-4 font-mono text-[13px] text-on-surface-muted tabular-nums">
                {row.delta}
              </td>
              <td className="py-3 px-4 text-[14px] text-on-surface-muted">
                {row.context}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const mdxComponents = {
  h2: ({ children }: { children?: ReactNode }) => (
    <h2 className="font-display text-[28px] md:text-[32px] leading-[36px] md:leading-[38px] tracking-[-0.01em] text-primary pt-8 mt-8 border-t border-outline first:pt-0 first:mt-0 first:border-t-0">
      {children}
    </h2>
  ),
  h3: ({ children }: { children?: ReactNode }) => (
    <h3 className="text-[18px] font-semibold leading-6 tracking-[-0.005em] text-on-surface mt-4">
      {children}
    </h3>
  ),
  p: ({ children }: { children?: ReactNode }) => (
    <p className="text-[16px] leading-[26px] text-on-surface-muted text-pretty">
      {children}
    </p>
  ),
  ul: ({ children }: { children?: ReactNode }) => (
    <ul className="list-disc pl-5 space-y-2 text-[16px] leading-[26px] text-on-surface-muted">
      {children}
    </ul>
  ),
  ol: ({ children }: { children?: ReactNode }) => (
    <ol className="list-decimal pl-5 space-y-2 text-[16px] leading-[26px] text-on-surface-muted">
      {children}
    </ol>
  ),
  strong: ({ children }: { children?: ReactNode }) => (
    <strong className="font-semibold text-on-surface">{children}</strong>
  ),
  code: ({ children }: { children?: ReactNode }) => (
    <code className="font-mono text-[13px] text-on-surface bg-surface-tinted/70 px-1.5 py-0.5 rounded-[4px]">
      {children}
    </code>
  ),
  a: ({
    href,
    children,
  }: {
    href?: string;
    children?: ReactNode;
  }) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer" : undefined}
      className="text-primary underline underline-offset-4 hover:text-primary-hover"
    >
      {children}
    </a>
  ),
  ArchitectureDiagram,
  WorkflowComparison,
  EngineeringNote,
  BenchmarkTable,
};
