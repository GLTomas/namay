import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Hauzy – Paprastesnė ilgalaikė būsto nuoma";
export const size = { width: 1200, height: 630 };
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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #161B33 0%, #1e2545 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            width: 64,
            height: 8,
            borderRadius: 4,
            background: "#FF6557",
            marginBottom: 32,
          }}
        />
        <div
          style={{
            fontSize: 80,
            fontWeight: 700,
            color: "#FFFFFF",
            marginBottom: 20,
            letterSpacing: -2,
          }}
        >
          Hauzy
        </div>
        <div
          style={{
            fontSize: 34,
            color: "rgba(255,255,255,0.75)",
            textAlign: "center",
            maxWidth: 800,
            lineHeight: 1.4,
          }}
        >
          Paprastesnė ilgalaikė būsto nuoma
        </div>
      </div>
    ),
    { ...size }
  );
}
