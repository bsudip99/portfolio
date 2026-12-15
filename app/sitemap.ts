import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, lastModified: new Date("2026-12-15"), changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/sudip-bhandari-resume.pdf`, lastModified: new Date("2026-12-11"), changeFrequency: "monthly", priority: 0.6 },
  ];
}
