"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { WorkSlug } from "@/lib/work";

interface SplitEntry {
  slug: WorkSlug;
  name: string;
  platform: string;
  aiAccelerated: string;
  humanOwned: string;
  proof: string;
}

const SPLITS: SplitEntry[] = [
  {
    slug: "slow-down",
    name: "Slow Down",
    platform: "Android · Kotlin",
    aiAccelerated:
      "Compose M3 screens, Kiro specs, initial IPv4/TCP header framing, and pure-Kotlin test scaffolding.",
    humanOwned:
      "Strict :app / :throttle module boundary, zero-drop TCP flow-control pacing, Android 16 specialUse compliance, and real-phone LTE benchmarking.",
    proof: "383.6 kbps measured at 384 kbps cap · 42 JVM tests",
  },
  {
    slug: "konekin",
    name: "Konekin",
    platform: "macOS · Swift AppKit",
    aiAccelerated:
      "Native Swift menu bar popover, TutorialWindow, NotificationManager, and DMG packaging scripts.",
    humanOwned:
      "Bundled adb + gnirehtet.jar process supervision, emulator filtering, pgrep orphan recovery, and corporate-network privacy warnings.",
    proof: "Self-contained Konekin_Installer.dmg · Zero Electron",
  },
  {
    slug: "worksheet",
    name: "Worksheet Studio",
    platform: "Web · React 19 · PostgreSQL",
    aiAccelerated:
      "Pipeline modules (plan.ts, repair.ts, gate.ts), TipTap/MathLive editor panels, 609-asset gallery UI, and 135+ Vitest + Playwright specs.",
    humanOwned:
      "SPEC-v2.md zero-placeholder contract, 3-attempt cooling repair ladder, non-destructive @-mention rollback, and stall-safe A4 PDF export.",
    proof: "3-stage LLM repair ladder · 135+ automated tests",
  },
  {
    slug: "sukun",
    name: "Sukun",
    platform: "Android · Play Store v1.2.0",
    aiAccelerated:
      "Jetpack Compose M3 screens, home widgets, Room + DataStore repositories, and GitHub Actions release sync.",
    humanOwned:
      "Exact AlarmManager + goAsync() architecture over WorkManager, cross-midnight restore calculation, and FLAG_NO_CREATE duplicate alarm fixes.",
    proof: "Published on Google Play (dhanfinix.android.sukun)",
  },
];

export function WorkflowSplitTabs() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = SPLITS[selectedIndex];

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = (selectedIndex + 1) % SPLITS.length;
      setSelectedIndex(next);
      tabRefs.current[next]?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const next = (selectedIndex - 1 + SPLITS.length) % SPLITS.length;
      setSelectedIndex(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div className="mt-12 pt-10 border-t border-ink-outline">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="font-mono text-[12px] text-clay-on-ink mb-1">
            Real project split
          </p>
          <h3 className="text-[20px] font-semibold leading-7 text-on-ink">
            Where AI stopped and engineering took over
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Inspect AI versus human engineering split by project"
          className="flex flex-wrap gap-2"
        >
          {SPLITS.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={item.slug}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${item.slug}`}
                aria-selected={isSelected}
                aria-controls={`panel-${item.slug}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedIndex(idx)}
                onKeyDown={handleKeyDown}
                className={`min-h-[44px] px-3.5 py-2 rounded-[6px] text-[13px] font-medium border transition-colors duration-[180ms] active:translate-y-[0.5px] ${
                  isSelected
                    ? "bg-on-ink text-ink-surface border-on-ink"
                    : "bg-ink-surface-raised text-on-ink border-ink-control-border hover:border-clay-on-ink"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`panel-${active.slug}`}
        aria-labelledby={`tab-${active.slug}`}
        className="bg-ink-surface-raised border border-ink-outline rounded-[10px] p-6 md:p-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] text-sage-on-ink">
              Accelerated with AI
            </span>
            <p className="text-[15px] leading-[24px] text-on-ink-muted text-pretty">
              {active.aiAccelerated}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:border-l md:border-ink-outline md:pl-8">
            <span className="font-mono text-[12px] text-clay-on-ink">
              Owned &amp; debugged by hand
            </span>
            <p className="text-[15px] leading-[24px] text-on-ink text-pretty">
              {active.humanOwned}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-ink-outline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="font-mono text-[12px] text-on-ink-muted">
            {active.platform} · {active.proof}
          </span>
          <Link
            href={`/work/${active.slug}`}
            className="text-[13px] font-medium text-clay-on-ink hover:underline underline-offset-4 active:opacity-80 min-h-[44px] inline-flex items-center shrink-0"
          >
            Inspect {active.name} architecture
          </Link>
        </div>
      </div>
    </div>
  );
}
