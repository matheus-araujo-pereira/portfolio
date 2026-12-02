import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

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
          background: "#09090B",
          border: "3px solid #2563EB",
          borderRadius: "16px",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
          fontSize: "26px",
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        <span>MA</span>
        <div
          style={{
            width: "7px",
            height: "7px",
            borderRadius: "9999px",
            background: "#3B82F6",
            marginLeft: "2px",
            marginTop: "10px",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
