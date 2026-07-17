import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #173a57 0%, #0f2538 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#c02b31",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: 28,
              fontWeight: 600,
              color: "#9fb3c8",
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            Twinkle and Blink Services
          </div>
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.15,
            maxWidth: 980,
            display: "flex",
          }}
        >
          Compliance intelligence, built from the inside.
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 28,
            color: "#cbd5e1",
            maxWidth: 900,
            display: "flex",
          }}
        >
          Data Governance · AML/CFT Compliance · Regulatory Consulting
        </div>
      </div>
    ),
    { ...size }
  );
}
