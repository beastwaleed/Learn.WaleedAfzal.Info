import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2947e0",
          border: "4px solid #16181d",
          borderRadius: 12,
          color: "#f5f3ec",
          fontSize: 44,
          fontWeight: 700,
          fontFamily: "serif",
        }}
      >
        W
      </div>
    ),
    { ...size }
  );
}
