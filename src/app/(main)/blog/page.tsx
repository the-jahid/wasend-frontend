import Link from "next/link";
import { BlogCrumbs } from "@/components/blog/post-page";
import { StructuredData } from "@/components/json-ld";
import { breadcrumbData, ProductPitch } from "@/components/free-tools/tool-page";
import { blogHub, blogPath, blogPosts, blogUpdated, longDate } from "@/lib/blog";
import { blogMetadata } from "@/lib/blog-metadata";
import { site } from "@/lib/site";

export const metadata = blogMetadata;

export default function Blog() {
  return (
    <main id="main" className="tool-main">
      <header className="wrap tool-head">
        <BlogCrumbs />
        <h1>WhatsApp AI chatbot guides</h1>
        <p>How to make a chatbot without the API, what it costs, what WhatsApp’s rules say and what to tell the AI. Written for small businesses, with sources.</p>
      </header>
      <ul className="wrap posts">
        {blogPosts.map((post) => (
          <li key={post.slug}>
            <Link href={blogPath(post)}>
              <h2>{post.name}</h2>
              <p>{post.summary}</p>
              <small>Updated <time dateTime={post.updated}>{longDate(post.updated)}</time></small>
            </Link>
          </li>
        ))}
      </ul>
      <div className="wrap"><ProductPitch /></div>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Blog",
              "@id": `${site.url}/blog#blog`,
              url: `${site.url}/blog`,
              name: blogHub.title,
              description: blogHub.description,
              inLanguage: "en",
              dateModified: blogUpdated,
              isPartOf: { "@id": `${site.url}/#website` },
              publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url },
              blogPost: blogPosts.map((post) => ({
                "@type": "BlogPosting",
                "@id": `${site.url}${blogPath(post)}#article`,
                headline: post.name,
                url: `${site.url}${blogPath(post)}`,
                datePublished: post.published,
                dateModified: post.updated,
              })),
            },
            breadcrumbData([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]),
          ],
        }}
      />
    </main>
  );
}
