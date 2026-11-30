import { ImageResponse } from "next/og";

export const alt = "Ariel Pincay, Full-Stack & ML Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0d1117",
          color: "#e6edf3",
          fontFamily: "monospace",
          borderBottom: "16px solid #3fb950",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, marginBottom: 40 }}>
          <span style={{ color: "#3fb950" }}>ariel@portfolio</span>
          <span style={{ color: "#58a6ff" }}>:~$</span>
          <span style={{ marginLeft: 16 }}>whoami</span>
        </div>
        <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -2 }}>Ariel Pincay</div>
        <div style={{ fontSize: 44, color: "#3fb950", marginTop: 16 }}>Full-Stack &amp; ML Developer</div>
        <div style={{ fontSize: 30, color: "#8b949e", marginTop: 32 }}>
          Computer Engineering, Yachay Tech University
        </div>
      </div>
    ),
    size,
  );
}
