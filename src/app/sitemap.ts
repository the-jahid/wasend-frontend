import type { MetadataRoute } from "next";
import { freeTools, toolPath } from "@/lib/free-tools";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: site.lastUpdated,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${site.url}/tools`,
      lastModified: freeTools.map((tool) => tool.updated).sort().at(-1),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...freeTools.map((tool) => ({
      url: `${site.url}${toolPath(tool)}`,
      lastModified: tool.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
