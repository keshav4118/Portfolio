import type { Metadata } from "next";
import { shareImage } from "./share";
import { profile } from "./site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const image = shareImage(path);
  const social = { title: `${title} · ${profile.name}`, description, ...(image && { images: [image] }) };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...social, url: path, type: "website", siteName: "Build With Keshav" },
    twitter: { ...social, card: "summary_large_image" },
  };
}
