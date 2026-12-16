import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type WorkSlug = "slow-down" | "konekin" | "worksheet" | "sukun";

export interface WorkLink {
  label: string;
  href: string;
}

export interface WorkFrontmatter {
  slug: WorkSlug;
  order: number;
  number: string;
  title: string;
  meta: string;
  summary: string;
  architectureLine: string;
  platform: string;
  role: string;
  architectureShort: string;
  identifier?: string;
  primaryExternalLink: WorkLink;
  secondaryExternalLink?: WorkLink;
  heroEyebrow: string;
  heroHeading: string;
  heroDescription: string;
  heroSpecLeftLabel: string;
  heroSpecLeftValue: string;
  heroSpecRightLabel: string;
  heroSpecRightValue: string;
}

export interface WorkItem {
  frontmatter: WorkFrontmatter;
  content: string;
}

const WORK_DIR = path.join(process.cwd(), "src", "content", "work");

export function getAllWork(): WorkItem[] {
  const files = fs
    .readdirSync(WORK_DIR)
    .filter((file) => file.endsWith(".mdx"));

  const items = files.map((file) => {
    const fullPath = path.join(WORK_DIR, file);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);
    return {
      frontmatter: data as WorkFrontmatter,
      content,
    };
  });

  return items.sort((a, b) => a.frontmatter.order - b.frontmatter.order);
}

export function getWorkBySlug(slug: string): WorkItem | null {
  const all = getAllWork();
  return all.find((item) => item.frontmatter.slug === slug) ?? null;
}

export function getNextWork(currentSlug: string): WorkFrontmatter | null {
  const all = getAllWork();
  const idx = all.findIndex((item) => item.frontmatter.slug === currentSlug);
  if (idx === -1 || all.length <= 1) return null;
  const next = all[(idx + 1) % all.length];
  return next.frontmatter;
}
