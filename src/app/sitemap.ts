import type { MetadataRoute } from "next";
import { SITE, regions } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE.url}/`, changeFrequency: "weekly", priority: 1 },
    ...regions().map((r) => ({ url: `${SITE.url}/region/${r.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE.url}/about`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
