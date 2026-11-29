import { ImageResponse } from "next/og";

// File-based metadata (Week 5): Next.js turns this file into /opengraph-image
// and adds <meta property="og:image" ...> to every page automatically.
// It is generated from code instead of a .png file, so it is easy to change.
export const alt = "Cassien Habyarimana — Project Portfolio";
export const size = { width: 1200, height: 630 }; // the standard social-preview size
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 60%, #3b82f6 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 36, opacity: 0.85 }}>Project Portfolio</div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 16 }}>Cassien Habyarimana</div>
        <div style={{ fontSize: 36, marginTop: 24, opacity: 0.9 }}>
          Statistician &amp; data scientist · Next.js · React · TypeScript
        </div>
      </div>
    ),
    size,
  );
}
