import { ImageResponse } from "next/og";
export const alt = "Neto LLC — One vision. Infinite possibilities.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#05060A",
        color: "#F5F7FF",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 100,
          width: 330,
          height: 330,
          border: "1px solid #8364ff",
          borderRadius: "50%",
          transform: "rotate(-25deg)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 200,
            height: 200,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 30% 25%, #baa0ff, #352352 65%, #101323)",
          }}
        />
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 24,
          color: "#B8C0D9",
          letterSpacing: 5,
        }}
      >
        NETO LLC / THE UNIVERSE
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 84,
          maxWidth: 700,
          lineHeight: 1.1,
          marginTop: 35,
          letterSpacing: -5,
        }}
      >
        Building What’s Next.
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 22,
          color: "#B8C0D9",
          marginTop: 30,
        }}
      >
        One vision. Infinite possibilities.
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 16,
          color: "#a58aff",
          position: "absolute",
          bottom: 65,
          left: 80,
        }}
      >
        TECHNOLOGY · CREATIVITY · CONNECTION
      </div>
    </div>,
    size,
  );
}
