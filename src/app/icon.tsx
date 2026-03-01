import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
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
          background: "#b45309",
          borderRadius: "6px",
          color: "#fafaf9",
          fontSize: 18,
          fontFamily: "serif",
          fontWeight: 600,
        }}
      >
        H
      </div>
    ),
    { ...size }
  );
}
