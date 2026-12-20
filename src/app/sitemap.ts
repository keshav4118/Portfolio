import type { MetadataRoute } from "next";
import { projects, siteUrl } from "@/data/site";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: siteUrl + "/engineering" },
    { url: siteUrl + "/services" },
    { url: siteUrl + "/faq" },
    ...services.map(({ slug }) => ({ url: siteUrl + "/services/" + slug })),
    ...projects.flatMap(({ links }) => links?.writeup ? [{ url: siteUrl + links.writeup }] : []),
  ];
}
