import { ImageResponse } from "next/og";
import { resumeData } from "@/data/resume";

export const alt = `${resumeData.personal.name} — ${resumeData.personal.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#090a0c",
          color: "#f4f2ed",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(62, 207, 142, 0.2), transparent 50%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#3ecf8e",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <span>{resumeData.personal.initials} · Digital Dossier</span>
          <span>{resumeData.personal.shortLocation}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.05 }}>
            {resumeData.personal.name}
          </div>
          <div style={{ fontSize: 42, color: "#9ba1a6" }}>
            {resumeData.personal.role}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#a6adb3",
              maxWidth: "920px",
              lineHeight: 1.4,
            }}
          >
            {resumeData.personal.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            fontSize: 20,
            color: "#3ecf8e",
          }}
        >
          <span>React.js</span>
          <span>•</span>
          <span>Next.js</span>
          <span>•</span>
          <span>Node.js</span>
          <span>•</span>
          <span>Express.js</span>
          <span>•</span>
          <span>MongoDB</span>
          <span>•</span>
          <span>Redis &amp; BullMQ</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
