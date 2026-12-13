import { ImageResponse } from "next/og";
import { profile } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} · Websites and business software`;

export default function PortfolioImage() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "center",
      width: "100%", height: "100%", padding: 80, background: "#faf9f5", color: "#24251f",
    }}>
      <div style={{ fontSize: 32, color: "#a04423" }}>Software developer · India</div>
      <div style={{ fontSize: 110, letterSpacing: -5, margin: "30px 0" }}>{profile.name}</div>
      <div style={{ fontSize: 48 }}>Online stores and business software</div>
    </div>,
    size,
  );
}
