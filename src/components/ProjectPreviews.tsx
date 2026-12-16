import Image from "next/image";
import type { WorkSlug } from "@/lib/work";

interface ProjectPreviewProps {
  slug: WorkSlug;
  compact?: boolean;
}

export function ProjectPreview({ slug, compact = false }: ProjectPreviewProps) {
  switch (slug) {
    case "slow-down":
      return <SlowDownPreview compact={compact} />;
    case "konekin":
      return <KonekinPreview compact={compact} />;
    case "worksheet":
      return <WorksheetPreview compact={compact} />;
    case "sukun":
      return <SukunPreview compact={compact} />;
  }
}

function SlowDownPreview({ compact }: { compact?: boolean }) {
  if (compact) {
    return (
      <figure className="flex flex-col items-center gap-3 w-full">
        <div className="w-full max-w-[230px] rounded-[20px] border border-outline bg-surface-paper p-1.5 overflow-hidden">
          <Image
            src="/images/projects/slow-down-home.png"
            alt="Slow Down Android app active at 384 kbps throttling pace"
            width={323}
            height={720}
            priority
            fetchPriority="high"
            className="w-full h-auto rounded-[14px] block"
          />
        </div>
        <figcaption className="font-mono text-[12px] text-on-surface-muted text-center">
          Active throttle state at 384 kbps
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="flex flex-col items-center gap-3 w-full">
      <div className="grid grid-cols-2 gap-4 w-full max-w-[420px] items-start">
        <div className="rounded-[18px] border border-outline bg-surface-paper p-1.5 overflow-hidden">
          <Image
            src="/images/projects/slow-down-home.png"
            alt="Slow Down Android app home screen actively throttling connection at 384 kbps"
            width={323}
            height={720}
            className="w-full h-auto rounded-[12px] block"
          />
        </div>
        <div className="rounded-[18px] border border-outline bg-surface-paper p-1.5 overflow-hidden">
          <Image
            src="/images/projects/slow-down-stats.png"
            alt="Slow Down Android app on-device balance and throttle statistics screen"
            width={323}
            height={720}
            className="w-full h-auto rounded-[12px] block"
          />
        </div>
      </div>
      <figcaption className="font-mono text-[12px] text-on-surface-muted text-center">
        Real Android build · Active 384 kbps throttle &amp; local stats
      </figcaption>
    </figure>
  );
}

function KonekinPreview({ compact }: { compact?: boolean }) {
  if (compact) {
    return (
      <figure className="flex flex-col items-center gap-3 w-full">
        <div className="w-full max-w-[260px] rounded-[10px] border border-outline bg-surface-paper p-1.5 overflow-hidden">
          <Image
            src="/images/projects/konekin-connected.jpg"
            alt="Konekin native macOS menu bar popover showing connected reverse-tether VPN status and ADB tools"
            width={595}
            height={668}
            priority
            fetchPriority="high"
            className="w-full h-auto rounded-[6px] block"
          />
        </div>
        <figcaption className="font-mono text-[12px] text-on-surface-muted text-center">
          macOS menu bar popover · Connected state &amp; ADB Tools
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="flex flex-col items-center gap-3 w-full">
      <div className="grid grid-cols-2 gap-4 w-full max-w-[460px] items-start">
        <div className="rounded-[10px] border border-outline bg-surface-paper p-1.5 overflow-hidden">
          <Image
            src="/images/projects/konekin-connected.jpg"
            alt="Konekin native macOS menu bar popover showing connected reverse-tether VPN status and ADB tools"
            width={595}
            height={668}
            priority
            fetchPriority="high"
            className="w-full h-auto rounded-[6px] block"
          />
        </div>
        <div className="rounded-[10px] border border-outline bg-surface-paper p-1.5 overflow-hidden">
          <Image
            src="/images/projects/konekin-privacy.jpg"
            alt="Konekin privacy warning dialog explaining network traffic visibility on corporate and public networks"
            width={542}
            height={714}
            className="w-full h-auto rounded-[6px] block"
          />
        </div>
      </div>
      <figcaption className="font-mono text-[12px] text-on-surface-muted text-center">
        macOS menu bar popover · Connected state &amp; privacy notice
      </figcaption>
    </figure>
  );
}

function WorksheetPreview({ compact }: { compact?: boolean }) {
  return (
    <figure className="flex flex-col items-center gap-3 w-full">
      <div
        className={`w-full ${compact ? "max-w-[360px]" : "max-w-[540px]"} rounded-[10px] border border-outline bg-surface-paper overflow-hidden`}
      >
        <div className="px-3.5 py-2 border-b border-outline bg-surface flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-on-surface-muted">
            worksheet.dhandev.tech
          </span>
          <span className="font-mono text-[11px] text-primary">
            A4 Print-Ready
          </span>
        </div>
        <Image
          src="/images/projects/worksheet-editor.jpg"
          alt="Worksheet Studio editor showing Grade 10 Physics GLB A4 canvas with vector diagrams, AI verification badge, and right-side question inspector"
          width={1024}
          height={606}
          priority={compact}
          fetchPriority={compact ? "high" : undefined}
          className="w-full h-auto block"
        />
      </div>
      <figcaption className="font-mono text-[12px] text-on-surface-muted text-center">
        Worksheet Studio · Live A4 canvas, physics diagrams &amp; inline AI assistant
      </figcaption>
    </figure>
  );
}

function SukunPreview({ compact }: { compact?: boolean }) {
  if (compact) {
    return (
      <figure className="flex flex-col items-center gap-3 w-full">
        <div className="w-full max-w-[220px]">
          <Image
            src="/images/projects/sukun-home.png"
            alt="Sukun Android app home screen with Hijri date, prayer countdown, and volume controls"
            width={487}
            height={1024}
            priority
            fetchPriority="high"
            className="w-full h-auto block"
          />
        </div>
        <figcaption className="font-mono text-[12px] text-on-surface-muted text-center">
          dhanfinix.android.sukun · Home &amp; volume controls
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="flex flex-col items-center gap-3 w-full">
      <div className="grid grid-cols-2 gap-4 w-full max-w-[420px] items-start">
        <div>
          <Image
            src="/images/projects/sukun-home.png"
            alt="Sukun Android app home screen showing prayer times, Hijri date, and volume sliders"
            width={487}
            height={1024}
            className="w-full h-auto block"
          />
        </div>
        <div>
          <Image
            src="/images/projects/sukun-durations.png"
            alt="Sukun Android app automatic silence duration sliders for Fajr, Dhuhr, Jumu'ah, Asr, Maghrib, and Isha"
            width={487}
            height={1024}
            className="w-full h-auto block"
          />
        </div>
      </div>
      <figcaption className="font-mono text-[12px] text-on-surface-muted text-center">
        Real Play Store build · Prayer schedule &amp; per-prayer silence windows
      </figcaption>
    </figure>
  );
}
