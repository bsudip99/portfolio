import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// PNG touch icon for iOS home screens and search results that skip SVG favicons.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0d1424" }}>
        <svg width="140" height="140" viewBox="0 0 64 64">
          <path d="M12 46 C 22 44, 24 30, 34 30 S 46 18, 52 16" fill="none" stroke="#3a4870" strokeWidth={4} strokeLinecap="round" />
          <circle cx="34" cy="30" r="9" fill="none" stroke="#5ccfc2" strokeWidth={2.5} />
          <circle cx="34" cy="30" r="4.5" fill="#ffb547" />
        </svg>
      </div>
    ),
    size,
  );
}
