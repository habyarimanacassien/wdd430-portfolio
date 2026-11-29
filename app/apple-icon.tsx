import { ImageResponse } from "next/og";

// File-based metadata (Week 5): the icon iPhones/iPads use when someone adds
// the site to their home screen. Next.js adds <link rel="apple-touch-icon">.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2563eb",
          color: "white",
          fontSize: 88,
          fontWeight: 700,
        }}
      >
        CH
      </div>
    ),
    size,
  );
}
