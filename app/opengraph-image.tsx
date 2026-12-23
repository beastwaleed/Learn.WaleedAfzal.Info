import { ImageResponse } from "next/og";

export const alt =
  "Learn with Waleed — programming notes, courses and free tutorials";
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
          justifyContent: "space-between",
          background: "#f5f3ec",
          padding: "52px 60px",
          border: "14px solid #16181d",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 52,
                height: 52,
                background: "#2947e0",
                border: "3px solid #16181d",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#f5f3ec",
                fontSize: 32,
                fontWeight: 700,
              }}
            >
              W
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#16181d",
                  letterSpacing: -0.5,
                }}
              >
                Learn with Waleed
              </span>
              <span
                style={{
                  fontSize: 15,
                  color: "#565349",
                  letterSpacing: 2,
                }}
              >
                LEARN.WALEEDAFZAL.INFO
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              background: "#ffd84d",
              border: "3px solid #16181d",
              padding: "8px 18px",
              fontSize: 16,
              fontWeight: 700,
              color: "#16181d",
              letterSpacing: 1,
            }}
          >
            FREE GUIDES INSIDE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 84,
              lineHeight: 1.04,
              letterSpacing: -2.5,
              fontWeight: 700,
              color: "#16181d",
            }}
          >
            <span>Web development,</span>
            <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}>
              <span>explained with</span>
              <span
                style={{
                  background: "#ffd84d",
                  padding: "0 14px",
                  color: "#16181d",
                }}
              >
                clarity.
              </span>
            </div>
          </div>
          <span style={{ fontSize: 28, color: "#3e3c34", lineHeight: 1.35 }}>
            PDF notes, cheat sheets, recorded courses and free tutorials by
            Waleed Afzal.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "3px solid #16181d",
            paddingTop: 20,
          }}
        >
          <span style={{ fontSize: 22, fontWeight: 600, color: "#16181d" }}>
            Notes · Courses · Free guides
          </span>
          <span style={{ fontSize: 22, fontWeight: 700, color: "#2947e0" }}>
            JavaScript · React · Next.js · MongoDB
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
