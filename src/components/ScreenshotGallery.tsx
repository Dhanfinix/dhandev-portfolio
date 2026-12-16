"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { WorkSlug } from "@/lib/work";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  framed?: boolean;
}

interface GalleryConfig {
  layout: "portrait" | "popover" | "landscape";
  heading: string;
  subtitle: string;
  items: GalleryItem[];
}

const GALLERIES: Record<WorkSlug, GalleryConfig> = {
  "slow-down": {
    layout: "portrait",
    heading: "Product Screens",
    subtitle:
      "Captures from real hardware (Moto g67 power 5G, Android 16) and Material 3 light/dark states.",
    items: [
      {
        src: "/images/projects/slow-down-phone.png",
        alt: "Slow Down running on a physical Moto g67 power 5G throttling LTE at 384 kbps",
        caption: "Moto g67 5G (LTE) · Active 384 kbps with live byte counters",
        width: 540,
        height: 1200,
        framed: true,
      },
      {
        src: "/images/projects/slow-down-watching.png",
        alt: "Slow Down home screen in Guardian Watching mode before doom-scroll threshold triggers",
        caption: "Guardian Watching · Tracking foreground usage every 15 s",
        width: 323,
        height: 720,
        framed: true,
      },
      {
        src: "/images/projects/slow-down-dark.png",
        alt: "Slow Down active throttling screen in dark mode",
        caption: "Dark theme · Active local VpnService pacing",
        width: 323,
        height: 720,
        framed: true,
      },
      {
        src: "/images/projects/slow-down-stats.png",
        alt: "Slow Down local on-device statistics screen showing watched minutes and throttle count",
        caption: "On-device stats · Stored locally in DataStore",
        width: 323,
        height: 720,
        framed: true,
      },
      {
        src: "/images/projects/slow-down-settings.png",
        alt: "Slow Down settings screen configuring speed cap, watched apps, time limit, and release cooldown",
        caption: "Settings · Speed cap (32–1024 kbps) & cooldown controls",
        width: 323,
        height: 720,
        framed: true,
      },
    ],
  },
  konekin: {
    layout: "popover",
    heading: "Product Screens",
    subtitle:
      "Native Swift macOS menu bar states from device discovery to connected USB reverse tethering.",
    items: [
      {
        src: "/images/projects/konekin-idle.jpg",
        alt: "Konekin macOS menu bar popover in idle state ready to select a connected Android device",
        caption: "Idle state · Waiting for USB-debugging Android device",
        width: 530,
        height: 614,
        framed: true,
      },
      {
        src: "/images/projects/konekin-connected.jpg",
        alt: "Konekin macOS menu bar popover in connected state with VPN active and ADB Tools submenu",
        caption: "Connected · Active USB reverse tether & ADB Tools",
        width: 595,
        height: 668,
        framed: true,
      },
      {
        src: "/images/projects/konekin-privacy.jpg",
        alt: "Konekin privacy warning dialog explaining network traffic routing on public or corporate networks",
        caption: "Privacy guard · Explicit notice before routing phone traffic",
        width: 542,
        height: 714,
        framed: true,
      },
    ],
  },
  worksheet: {
    layout: "landscape",
    heading: "Product Screens",
    subtitle:
      "Latest Worksheet Studio v2 interface: A4 canvas editor, 609-asset physics diagram gallery, and multi-page PDF export.",
    items: [
      {
        src: "/images/projects/worksheet-editor.jpg",
        alt: "Worksheet Studio editor showing Grade 10 Physics GLB worksheet with kinematics diagrams, AI review badge, @-mention assistant, and question inspector",
        caption:
          "A4 Canvas Editor · Live diagrams, AI review & @-mention assistant",
        width: 1024,
        height: 606,
        framed: true,
      },
      {
        src: "/images/projects/worksheet-export.jpg",
        alt: "Worksheet Studio Export & Download modal with Student Sheet vs Teacher Key mode, per-page selection, and print theme picker",
        caption:
          "Export & Download · Student/Teacher key modes, themes & multi-page PDF",
        width: 1024,
        height: 606,
        framed: true,
      },
      {
        src: "/images/projects/worksheet-gallery.jpg",
        alt: "Worksheet Studio Illustration Gallery showing 609 searchable physics and science vector diagrams with configurable parameters",
        caption:
          "Illustration Gallery · 609 searchable physics & science vector diagrams",
        width: 1024,
        height: 606,
        framed: true,
      },
      {
        src: "/images/projects/worksheet-home.jpg",
        alt: "Worksheet Studio home workspace with quick worksheet creation, subject and grade selectors, recent work, and topic ideas",
        caption:
          "Studio Home · Quick prompt creation, Bank Soal & recent worksheets",
        width: 1024,
        height: 606,
        framed: true,
      },
    ],
  },
  sukun: {
    layout: "portrait",
    heading: "Product Screens",
    subtitle:
      "Published Play Store build (dhanfinix.android.sukun) showing scheduling, custom durations, and manual silence.",
    items: [
      {
        src: "/images/projects/sukun-home.png",
        alt: "Sukun Android home screen showing Hijri date, prayer countdown, and volume controls",
        caption: "Home · Prayer countdown, Hijri date & volume sliders",
        width: 487,
        height: 1024,
        framed: false,
      },
      {
        src: "/images/projects/sukun-durations.png",
        alt: "Sukun automatic silence duration bottom sheet with per-prayer sliders including Jumu'ah",
        caption: "Granular durations · Custom windows per prayer & Jumu'ah",
        width: 487,
        height: 1024,
        framed: false,
      },
      {
        src: "/images/projects/sukun-manual.png",
        alt: "Sukun manual silence overlay allowing temporary silence for a custom minute count",
        caption: "Manual silence · Temporary silence overlay with auto-restore",
        width: 487,
        height: 1024,
        framed: false,
      },
      {
        src: "/images/projects/sukun-active.png",
        alt: "Sukun active silence mode screen while phone is muted during prayer window",
        caption: "Active silence · Countdown until automatic volume restore",
        width: 487,
        height: 1024,
        framed: false,
      },
      {
        src: "/images/projects/sukun-theme.png",
        alt: "Sukun Material 3 theme customization sheet",
        caption: "Appearance · Material 3 theme customization",
        width: 487,
        height: 1024,
        framed: false,
      },
    ],
  },
};

export function ScreenshotGallery({ slug }: { slug: WorkSlug }) {
  const config = GALLERIES[slug];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const isOpen = activeIndex !== null;

  const openPreview = useCallback((index: number) => {
    lastTriggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setActiveIndex(index);
  }, []);

  const closePreview = useCallback(() => {
    setActiveIndex(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePreview();
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % config.items.length
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + config.items.length) % config.items.length
        );
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, config.items.length, closePreview]);

  const activeItem = activeIndex !== null ? config.items[activeIndex] : null;

  return (
    <section className="max-w-[1000px] mx-auto px-6 md:px-8 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <span className="text-[13px] text-on-surface-muted">
            Verified UI captures ({config.items.length})
          </span>
          <h2 className="font-display text-[28px] md:text-[32px] leading-[36px] text-primary">
            {config.heading}
          </h2>
        </div>
        <p className="text-[14px] leading-[22px] text-on-surface-muted max-w-md sm:text-right">
          {config.subtitle}
        </p>
      </div>

      <div className="bg-surface-tinted border border-outline rounded-[10px] p-5 md:p-8">
        {config.layout === "landscape" ? (
          <div className="flex flex-col gap-6">
            {config.items.map((item, index) => {
              if (index === 0) {
                return (
                  <figure key={item.src} className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => openPreview(index)}
                      aria-label={`Inspect screenshot: ${item.caption}`}
                      className="group block w-full text-left rounded-[10px] border border-control-border bg-surface-paper overflow-hidden hover:border-primary active:opacity-90 transition-colors duration-[180ms]"
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        className="w-full h-auto block"
                      />
                    </button>
                    <figcaption className="flex items-center justify-between gap-4 font-mono text-[12px] text-on-surface-muted">
                      <span>{item.caption}</span>
                      <span className="text-primary shrink-0">Click to zoom</span>
                    </figcaption>
                  </figure>
                );
              }
              return null;
            })}

            <div
              className={
                config.items.length === 4
                  ? "grid grid-cols-1 md:grid-cols-3 gap-6"
                  : "grid grid-cols-1 md:grid-cols-2 gap-6"
              }
            >
              {config.items.slice(1).map((item, offset) => {
                const index = offset + 1;
                return (
                  <figure key={item.src} className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => openPreview(index)}
                      aria-label={`Inspect screenshot: ${item.caption}`}
                      className="group block w-full text-left rounded-[10px] border border-control-border bg-surface-paper overflow-hidden hover:border-primary active:opacity-90 transition-colors duration-[180ms]"
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        className="w-full h-auto block"
                      />
                    </button>
                    <figcaption className="font-mono text-[12px] text-on-surface-muted">
                      {item.caption}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            className={
              config.layout === "popover"
                ? "grid grid-cols-1 sm:grid-cols-3 gap-6 items-start"
                : "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 items-start"
            }
          >
            {config.items.map((item, index) => (
              <figure key={item.src} className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => openPreview(index)}
                  aria-label={`Inspect screenshot: ${item.caption}`}
                  className={
                    item.framed
                      ? "block w-full rounded-[12px] border border-control-border bg-surface-paper p-1.5 overflow-hidden hover:border-primary active:opacity-90 transition-colors duration-[180ms]"
                      : "block w-full rounded-[12px] border border-control-border overflow-hidden hover:border-primary active:opacity-90 transition-colors duration-[180ms]"
                  }
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className={
                      item.framed
                        ? "w-full h-auto rounded-[8px] block"
                        : "w-full h-auto block"
                    }
                  />
                </button>
                <figcaption className="font-mono text-[11px] leading-[16px] text-on-surface-muted">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption"
          className="fixed inset-0 z-50 bg-on-surface/85 flex items-center justify-center p-4 md:p-8"
          onClick={closePreview}
        >
          <div
            ref={dialogRef}
            className="bg-surface border border-outline rounded-[10px] max-w-[1040px] w-full max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="px-4 md:px-6 py-3 border-b border-outline flex items-center justify-between gap-4 bg-surface-paper">
              <div className="min-w-0">
                <span className="font-mono text-[12px] text-on-surface-muted">
                  {activeIndex + 1} / {config.items.length}
                </span>
                <p
                  id="lightbox-caption"
                  className="text-[14px] font-medium text-on-surface truncate"
                >
                  {activeItem.caption}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + config.items.length) %
                        config.items.length
                    )
                  }
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[6px] border border-control-border bg-surface-paper text-on-surface hover:border-primary hover:text-primary active:bg-surface-tinted transition-colors duration-[180ms]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M19 12H5" />
                    <path d="m12 19-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % config.items.length)
                  }
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[6px] border border-control-border bg-surface-paper text-on-surface hover:border-primary hover:text-primary active:bg-surface-tinted transition-colors duration-[180ms]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close preview"
                  onClick={closePreview}
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[6px] border border-control-border bg-surface-paper text-on-surface hover:border-primary hover:text-primary active:bg-surface-tinted transition-colors duration-[180ms]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-4 md:p-6 bg-surface-tinted overflow-auto flex justify-center items-center">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                className="w-auto max-w-full max-h-[72vh] h-auto rounded-[8px] border border-outline bg-surface-paper"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
