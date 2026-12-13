import type { MetadataRoute } from "next";
import { himandi, siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: siteUrl + himandi.links.writeup },
    { url: siteUrl + "/engineering" },
  ];
}
