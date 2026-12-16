import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Muhammad Ramdhan (dhandev) | AI-Assisted Software Engineer Portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portraitBuffer = await readFile(
    path.join(process.cwd(), "public", "images", "portrait-hero.jpg")
  );
  const portraitSrc = `data:image/jpeg;base64,${portraitBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAF9F6",
          color: "#252525",
          padding: "48px 56px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #D7D4CB",
            paddingBottom: "20px",
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#14367A",
              letterSpacing: "-0.02em",
            }}
          >
            dhandev.
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#64635C",
              fontFamily: "monospace",
            }}
          >
            AI-Assisted Software Development
          </div>
        </div>

        {/* Center editorial block */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "44px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              maxWidth: "650px",
            }}
          >
            <div
              style={{
                fontSize: 66,
                fontWeight: 400,
                color: "#14367A",
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                fontFamily: "Georgia, serif",
              }}
            >
              Muhammad Ramdhan
            </div>
            <div
              style={{
                fontSize: 25,
                color: "#252525",
                lineHeight: 1.42,
              }}
            >
              Software Engineer building Android, macOS, and web products with
              AI-assisted workflows.
            </div>
          </div>

          {/* Editorial Portrait on Warm Stone Mat */}
          <div
            style={{
              display: "flex",
              padding: "12px",
              background: "#EDEAE3",
              border: "1px solid #D7D4CB",
              borderRadius: "12px",
              flexShrink: 0,
            }}
          >
            <img
              src={portraitSrc}
              alt="Muhammad Ramdhan"
              width={344}
              height={293}
              style={{
                width: "344px",
                height: "293px",
                borderRadius: "6px",
                objectFit: "cover",
              }}
            />
          </div>
        </div>

        {/* Bottom shipped apps strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #D7D4CB",
            paddingTop: "20px",
            fontSize: 18,
            color: "#64635C",
            fontFamily: "monospace",
          }}
        >
          <div>Slow Down · Konekin · Worksheet Studio · Sukun</div>
          <div style={{ color: "#14367A" }}>github.com/Dhanfinix</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
