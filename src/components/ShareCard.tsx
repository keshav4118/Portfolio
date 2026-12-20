import type { cards } from "@/data/share";
import { profile } from "@/data/site";

export function ShareCard({ topic, headline, detail }: (typeof cards)[number]) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", padding: "64px 76px", background: "#faf9f5", color: "#24251f",
    }}>
      <div style={{ display: "flex", alignItems: "center", fontSize: 32, color: "#a04423" }}>
        <div style={{ display: "flex", marginRight: 22, background: "#a04423", width: 54, height: 4 }} />
        {topic}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 96, letterSpacing: -4 }}>{headline}</div>
        <div style={{ fontSize: 40, marginTop: 16 }}>{detail}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #d6d4c9", paddingTop: 26, fontSize: 30 }}>
        <span>{profile.name}</span>
        <span style={{ color: "#a04423" }}>buildwithkeshav.com</span>
      </div>
    </div>
  );
}
