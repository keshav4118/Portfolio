import { ImageResponse } from "next/og";
import { profile } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.title}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 88px",
          background:
            "radial-gradient(1000px 600px at 78% 8%, #2a1065 0%, #04040a 62%)",
          color: "#e8e8f2",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 22,
            letterSpacing: 4,
            color: "#22d3ee",
            textTransform: "uppercase",
          }}
        >
          <div style={{ width: 46, height: 2, background: "#22d3ee" }} />
          {profile.location} · {profile.openTo}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 104,
            fontWeight: 700,
            lineHeight: 1.05,
            marginTop: 26,
          }}
        >
          <span>KESHAV&nbsp;</span>
          <span style={{ color: "#a78bfa" }}>SHARMA</span>
        </div>

        <div style={{ display: "flex", fontSize: 38, marginTop: 18, color: "#b9b9d0" }}>
          {profile.title} · {profile.subtitle}
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            marginTop: 46,
            fontSize: 25,
            color: "#8b8ba7",
          }}
        >
          {["Django", "FastAPI", "Celery", "PostgreSQL", "LangGraph", "RAG"].map(
            (t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 999,
                  padding: "8px 20px",
                }}
              >
                {t}
              </div>
            ),
          )}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 52,
            fontSize: 26,
            color: "#6f6f8c",
          }}
        >
          10M+ transactions reconciled per day · 3× ETL throughput · 5 years
        </div>
      </div>
    ),
    size,
  );
}
