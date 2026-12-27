import type { Metadata } from "next";
import { toolPath, toolsHub, type FreeTool } from "./free-tools";
import { site } from "./site";

/** The layout's social tags describe the home page, and pages replace them whole, so every field is here. */
function pageMetadata({ path, title, description, keywords, image }: {
  path: string;
  title: string;
  description: string;
  keywords: readonly string[];
  image: { url: string; alt: string };
}): Metadata {
  const images = [{ ...image, width: 1200, height: 630 }];
  return {
    title,
    description,
    keywords: [...keywords],
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: site.name, title, description, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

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
