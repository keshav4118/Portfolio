import type { Metadata } from "next";
import { profile } from "./site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const social = { title: `${title} · ${profile.name}`, description };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...social, url: path, type: "website", siteName: "Build With Keshav" },
    twitter: { ...social, card: "summary_large_image" },
  };
}
