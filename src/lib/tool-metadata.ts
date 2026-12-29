import { toolPath, toolsHub, type FreeTool } from "./free-tools";
import { pageMetadata } from "./page-metadata";
import { site } from "./site";

export const toolMetadata = (tool: FreeTool) =>
  pageMetadata({
    path: toolPath(tool),
    title: tool.title,
    description: tool.description,
    keywords: tool.keywords,
    image: { url: `/opengraph-image/tools/${tool.slug}`, alt: `${tool.name}, a free tool from ${site.name}` },
  });

export const hubMetadata = pageMetadata({
  path: "/tools",
  ...toolsHub,
  keywords: ["whatsapp tools", "free whatsapp tools", "whatsapp tools online", "free whatsapp business tools"],
  image: { url: "/opengraph-image/tools/all", alt: `Free WhatsApp tools from ${site.name}` },
});
