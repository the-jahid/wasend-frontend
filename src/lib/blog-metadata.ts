import { blogHub, blogPath, type BlogPost } from "./blog";
import { pageMetadata } from "./page-metadata";
import { site } from "./site";

export const postMetadata = (post: BlogPost) =>
  pageMetadata({
    path: blogPath(post),
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    image: { url: `/opengraph-image/blog/${post.slug}`, alt: `${post.name}, a guide from ${site.name}` },
    article: post,
  });

export const blogMetadata = pageMetadata({
  path: "/blog",
  ...blogHub,
  keywords: ["whatsapp ai chatbot guide", "whatsapp chatbot blog", "whatsapp ai agent guide"],
  image: { url: "/opengraph-image/blog/all", alt: `WhatsApp AI chatbot guides from ${site.name}` },
});
