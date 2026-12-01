import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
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
          background: "#381D28",
          color: "#F8F5F0",
          fontSize: 16,
          fontFamily: "Georgia, serif",
          letterSpacing: "0.06em",
          border: "1px solid #B89A69",
        }}
      >
        VN
      </div>
    ),
    {
      ...size,
    }
  );
}
