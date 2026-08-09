import { ImageResponse } from "next/og";

export const alt = "Umar Al Idrus — Full-Stack Software Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#f9fafb",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 9999,
              background: "#d8f231",
              border: "4px solid #121212",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
              color: "#121212",
            }}
          >
            {`</>`}
          </div>
          <div style={{ fontSize: 60, fontWeight: 800, color: "#121212" }}>
            Umar Al Idrus
          </div>
        </div>
        <div style={{ fontSize: 30, fontWeight: 600, color: "#525252" }}>
          Full-Stack Software Developer
        </div>
      </div>
    ),
    { ...size }
  );
}
