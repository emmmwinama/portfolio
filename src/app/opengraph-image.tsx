import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview shown when the site is shared on LinkedIn, Slack, X, etc.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "radial-gradient(circle at 85% 10%, rgba(255,106,43,0.45), transparent 45%), #08080a",
          color: "#f3f3f4",
        }}
      >
        <div style={{ fontSize: 28, color: "#ff6a2b", fontFamily: "monospace" }}>{profile.role}</div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 16 }}>{profile.name}</div>
        <div style={{ fontSize: 34, color: "#8e8e98", marginTop: 24, maxWidth: 950 }}>{profile.headline}</div>
      </div>
    ),
    size,
  );
}
