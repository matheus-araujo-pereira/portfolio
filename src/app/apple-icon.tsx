import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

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
          background: "#09090B",
          border: "6px solid #2563EB",
          borderRadius: "40px",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
          fontSize: "72px",
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        <span>MA</span>
        <div
          style={{
            width: "18px",
            height: "18px",
            borderRadius: "9999px",
            background: "#3B82F6",
            marginLeft: "6px",
            marginTop: "28px",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
