import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "HIM&I perfume bottles beside the title of Keshav Sharma’s online store case study";

export default async function HimandiImage() {
  const photo = await readFile(join(process.cwd(), "public/himandi-store.jpg"), "base64");

  return new ImageResponse(
    <div style={{ display: "flex", ...size, background: "#faf7ef", color: "#29221d" }}>
      <div style={{
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        width: 548, padding: "64px 55px",
      }}>
        <div style={{ display: "flex", alignItems: "center", color: "#993e1d", fontSize: 22, letterSpacing: 3 }}>
          <span style={{ width: 52, height: 3, background: "#993e1d", marginRight: 18 }} />
          CASE STUDY
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 126, letterSpacing: -7, lineHeight: 1.1 }}>HIM&amp;I</div>
          <div style={{ fontSize: 43, lineHeight: 1.18, marginTop: 22 }}>Building an online perfume store</div>
        </div>
        <div style={{ fontSize: 29, color: "#843c21" }}>{profile.name}</div>
      </div>
      {/* ImageResponse renders this at build time, outside the browser. */}
      <img alt="" src={`data:image/jpeg;base64,${photo}`} width={652} height={630} style={{ objectFit: "cover" }} />
    </div>,
    size,
  );
}
