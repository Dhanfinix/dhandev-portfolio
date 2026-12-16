import type { WorkSlug } from "@/lib/work";

interface DiagramNode {
  title: string;
  subtitle: string;
  highlight?: boolean;
}

const DIAGRAMS: Record<WorkSlug, { label: string; nodes: DiagramNode[] }> = {
  "slow-down": {
    label: "Slow Down VpnService packet shaping architecture",
    nodes: [
      { title: "Watched App", subtitle: "UsageStatsManager" },
      { title: "TUN Interface", subtitle: "SlowDownVpnService" },
      { title: "RelayEngine", subtitle: "TcpSession + Bucket", highlight: true },
      { title: "Real Socket", subtitle: "protect(fd) -> Net" },
    ],
  },
  konekin: {
    label: "Konekin macOS to Android USB reverse tethering architecture",
    nodes: [
      { title: "macOS Menu Bar", subtitle: "AppDelegate.swift" },
      { title: "Process Manager", subtitle: "GnirehtetManager", highlight: true },
      { title: "USB / ADB Link", subtitle: "Device Detection" },
      { title: "Android Client", subtitle: "Reverse Tether VPN" },
    ],
  },
  worksheet: {
    label: "Worksheet Studio AI generation and Bank Soal architecture",
    nodes: [
      { title: "TipTap + MathLive", subtitle: "React 19 + KaTeX" },
      { title: "Bank Soal + LLM", subtitle: "Zod Schema Guard", highlight: true },
      { title: "PostgreSQL", subtitle: "Supabase + Fallback" },
      { title: "A4 Print Engine", subtitle: "jsPDF + html-to-img" },
    ],
  },
  sukun: {
    label: "Sukun Android prayer-time auto-silent architecture",
    nodes: [
      { title: "Aladhan API", subtitle: "Retrofit + Gson" },
      { title: "Local Cache", subtitle: "Room + DataStore" },
      { title: "Exact Scheduler", subtitle: "AlarmManager", highlight: true },
      { title: "DND & Restore", subtitle: "Boot/Midnight Recv" },
    ],
  },
};

export function ArchitectureDiagram({ slug }: { slug: WorkSlug }) {
  const diagram = DIAGRAMS[slug];

  return (
    <div className="bg-surface-paper border border-outline rounded-[10px] p-5 overflow-x-auto my-2">
      <svg
        viewBox="0 0 640 112"
        className="w-full min-w-[520px] h-auto"
        role="img"
        aria-label={diagram.label}
      >
        {diagram.nodes.map((node, index) => {
          const x = 8 + index * 164;
          const isHighlighted = Boolean(node.highlight);
          return (
            <g key={node.title}>
              <rect
                x={x}
                y="22"
                width="132"
                height="68"
                rx="6"
                fill={
                  isHighlighted
                    ? "var(--color-surface-tinted)"
                    : index === 0
                      ? "var(--color-surface)"
                      : "var(--color-surface-paper)"
                }
                stroke={
                  isHighlighted
                    ? "var(--color-primary)"
                    : "var(--color-on-surface)"
                }
                strokeWidth={isHighlighted ? "1.3" : "1"}
              />
              <text
                x={x + 66}
                y="51"
                textAnchor="middle"
                fontFamily="var(--font-inter), Inter, sans-serif"
                fontSize="12"
                fontWeight="600"
                fill={
                  isHighlighted
                    ? "var(--color-primary)"
                    : "var(--color-on-surface)"
                }
              >
                {node.title}
              </text>
              <text
                x={x + 66}
                y="70"
                textAnchor="middle"
                fontFamily="var(--font-ibm-plex-mono), monospace"
                fontSize="10"
                fill="var(--color-on-surface-muted)"
              >
                {node.subtitle}
              </text>

              {index < diagram.nodes.length - 1 && (
                <>
                  <line
                    x1={x + 132}
                    y1="56"
                    x2={x + 156}
                    y2="56"
                    stroke="var(--color-on-surface)"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points={`${x + 156},52 ${x + 164},56 ${x + 156},60`}
                    fill="var(--color-on-surface)"
                  />
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
