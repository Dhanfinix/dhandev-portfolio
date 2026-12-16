"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRightIcon } from "@/components/Icons";
import type { WorkSlug } from "@/lib/work";

interface SplitEntry {
  slug: WorkSlug;
  name: string;
  aiAccelerated: string;
  humanOwned: string;
  proof: string;
}

const SPLITS: SplitEntry[] = [
  {
    slug: "slow-down",
    name: "Slow Down",
    aiAccelerated: "Compose M3 screens, Kiro specs, and unit test scaffolding.",
    humanOwned:
      ":app/:throttle boundary, zero-drop TCP flow control, and Android 16 LTE benchmarks.",
    proof: "383.6 kbps measured · 42 JVM tests",
  },
  {
    slug: "konekin",
    name: "Konekin",
    aiAccelerated: "Swift menu bar UI, onboarding window, and DMG scripts.",
    humanOwned:
      "Bundled adb + gnirehtet supervision, pgrep orphan guard, and privacy flow.",
    proof: "Native Swift · Konekin_Installer.dmg",
  },
  {
    slug: "worksheet",
    name: "Worksheet Studio",
    aiAccelerated: "Pipeline modules, TipTap/MathLive UI, and 135+ test specs.",
    humanOwned:
      "3-attempt cooling repair ladder, Zod export gate, and stall-safe A4 PDF slicing.",
    proof: "609 vector diagrams · 135+ tests",
  },
  {
    slug: "sukun",
    name: "Sukun",
    aiAccelerated: "Compose M3 UI, home widgets, Room cache, and CI release notes.",
    humanOwned:
      "Exact AlarmManager + goAsync() over WorkManager and cross-midnight restore fixes.",
    proof: "Google Play v1.2.0",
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
    <div className="mt-10 pt-8 border-t border-ink-outline">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <h3 className="text-[18px] font-semibold leading-6 text-on-ink">
          AI vs. Human split
        </h3>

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
        className="bg-ink-surface-raised border border-ink-outline rounded-[10px] p-5 md:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[12px] text-sage-on-ink">
              AI accelerated
            </span>
            <p className="text-[15px] leading-[23px] text-on-ink-muted text-pretty">
              {active.aiAccelerated}
            </p>
          </div>

          <div className="flex flex-col gap-1.5 md:border-l md:border-ink-outline md:pl-8">
            <span className="font-mono text-[12px] text-clay-on-ink">
              Human owned
            </span>
            <p className="text-[15px] leading-[23px] text-on-ink text-pretty">
              {active.humanOwned}
            </p>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-ink-outline flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="font-mono text-[12px] text-on-ink-muted">
            {active.proof}
          </span>
          <Link
            href={`/work/${active.slug}`}
            className="text-[13px] font-medium text-clay-on-ink hover:underline underline-offset-4 active:opacity-80 min-h-[44px] inline-flex items-center gap-1.5 shrink-0"
          >
            <span>Inspect {active.name}</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
