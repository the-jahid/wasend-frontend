import { ArrowUp } from "lucide-react";
import { blogPath, blogPosts } from "@/lib/blog";
import { freeTools, toolPath } from "@/lib/free-tools";
import { nav, site } from "@/lib/site";
import { Logo } from "./logo";

/** Pages in another language pass their own links and words; the rest get the English ones, the guides and the free tools. */
export function SiteFooter({ items = nav, home, label = "Footer", top = "Back to top", disclosure = "Wasend is independent and is not affiliated with WhatsApp LLC or Meta Platforms, Inc." }: {
  items?: readonly { href: string; label: string }[];
  home?: string;
  label?: string;
  top?: string;
  disclosure?: string;
} = {}) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <Logo label={home} />
        <nav aria-label={label}>
          {items.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a href="#top" className="inline-flex items-center gap-1.5">
          {top} <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
      {items === nav && (
        <>
          <nav className="wrap footer-tools" aria-label="Guides">
            <ul>
              {blogPosts.map((post) => <li key={post.slug}><a href={blogPath(post)}>{post.name}</a></li>)}
            </ul>
          </nav>
          <nav className="wrap footer-tools" aria-label="Free WhatsApp tools">
            <ul>
              {freeTools.map((tool) => <li key={tool.slug}><a href={toolPath(tool)}>{tool.name}</a></li>)}
            </ul>
          </nav>
        </>
      )}
      <div className="wrap footer-legal">
        <p>© {site.lastUpdated.slice(0, 4)} {site.name}</p>
        <p>{disclosure}</p>
      </div>
    </footer>
  );
}
