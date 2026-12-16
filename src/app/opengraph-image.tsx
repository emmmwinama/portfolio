import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview shown when the site is shared on LinkedIn, WhatsApp, Slack, etc.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
          background: "#08080a",
          color: "#f3f3f4",
          borderBottom: "16px solid #ff6a2b",
        }}
      >
        <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3 }}>{profile.name}</div>
        <div style={{ display: "flex", fontSize: 36, color: "#8e8e98", marginTop: 16 }}>
          {`${profile.role}, ${profile.location}`}
        </div>
      </div>
    ),
    size,
  );
}
