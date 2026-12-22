import type { MetadataRoute } from "next";
import { projects, siteUrl } from "@/data/site";
import { services } from "@/data/services";
import { guides } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: siteUrl + "/engineering" },
    { url: siteUrl + "/services" },
    { url: siteUrl + "/faq" },
    { url: siteUrl + "/examples" },
    { url: siteUrl + "/examples/websites" },
    { url: siteUrl + "/agencies" },
    { url: siteUrl + "/guides" },
    ...guides.map(({ slug }) => ({ url: siteUrl + "/guides/" + slug })),
    ...services.map(({ slug }) => ({ url: siteUrl + "/services/" + slug })),
    ...projects.flatMap(({ links }) => links?.writeup ? [{ url: siteUrl + links.writeup }] : []),
  ];
}
