import type { Metadata } from "next";
import { site } from "./site";

/** The layout's social tags describe the home page, and pages replace them whole, so every field is here. */
export function pageMetadata({ path, title, description, keywords, image, article }: {
  path: string;
  title: string;
  description: string;
  keywords: readonly string[];
  image: { url: string; alt: string };
  article?: { published: string; updated: string };
}): Metadata {
  const images = [{ ...image, width: 1200, height: 630 }];
  const shared = { url: path, siteName: site.name, title, description, locale: "en_US", images };
  return {
    title,
    description,
    keywords: [...keywords],
    alternates: { canonical: path },
    openGraph: article
      ? { type: "article", ...shared, publishedTime: article.published, modifiedTime: article.updated, authors: [site.url] }
      : { type: "website", ...shared },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
