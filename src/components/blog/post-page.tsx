import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { StartLink } from "@/components/account-actions";
import { breadcrumbData, type Faq } from "@/components/free-tools/tool-page";
import { StructuredData } from "@/components/json-ld";
import { blogPath, blogPosts, longDate, type BlogPost } from "@/lib/blog";
import { pricing, site } from "@/lib/site";

export function BlogCrumbs({ current }: { current?: string }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        <li><Link href="/">Home</Link></li>
        {current ? <li><Link href="/blog">Blog</Link></li> : <li aria-current="page">Blog</li>}
        {current && <li aria-current="page">{current}</li>}
      </ol>
    </nav>
  );
}

/** A table that scrolls sideways on a phone. The first cell of each row is its heading. */
export function PostTable({ caption, head, rows }: { caption: string; head: readonly string[]; rows: readonly (readonly ReactNode[])[] }) {
  return (
    <div className="table-scroll" role="region" aria-label={caption} tabIndex={0}>
      <table className="plain post-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Steps({ steps }: { steps: readonly { title: string; text: ReactNode }[] }) {
  return (
    <ol className="tool-steps">
      {steps.map(({ title, text }) => <li key={title}><h3>{title}</h3><div>{text}</div></li>)}
    </ol>
  );
}

/** Something a reader should know before acting. */
export function Note({ children }: { children: ReactNode }) {
  return <aside className="post-note">{children}</aside>;
}

type Section = { id: string; title: string; content: ReactNode };

/**
 * Every post: the answer first, then the sections, questions and sources. `answer` is
 * the part most likely to be quoted elsewhere, so it has to make sense on its own.
 */
export function PostPage({ post, heading, answer, sections, faqs, sources, cta }: {
  post: BlogPost;
  heading: string;
  answer: string;
  sections: readonly Section[];
  faqs: readonly Faq[];
  /** The outside pages a post relies on. Leave it empty when there are none. */
  sources: readonly { label: string; href: string }[];
  cta: { title: string; text: string };
}) {
  const path = blogPath(post);
  const url = `${site.url}${path}`;
  const organization = { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url };

  return (
    <main id="main" className="tool-main">
      <header className="wrap tool-head post-head">
        <BlogCrumbs current={post.name} />
        <h1>{heading}</h1>
        <p className="byline">By {site.name}. Updated <time dateTime={post.updated}>{longDate(post.updated)}</time></p>
      </header>
      <div className="wrap tool-body post-body">
        <article>
          <div className="post-answer">
            <h2>The short answer</h2>
            <p>{answer}</p>
          </div>
          <nav className="post-toc" aria-labelledby="toc-title">
            <h2 id="toc-title">In this guide</h2>
            <ol>
              {sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
              <li><a href="#questions">Questions</a></li>
            </ol>
          </nav>
          {sections.map(({ id, title, content }) => (
            <section key={id} id={id}>
              <h2>{title}</h2>
              {content}
            </section>
          ))}
          <section id="questions" className="tool-faq" aria-labelledby="faq-title">
            <h2 id="faq-title">Questions</h2>
            {faqs.map(({ q, a }) => (
              <details key={q} name="faq">
                <summary><h3>{q}</h3><Plus size={20} aria-hidden="true" /></summary>
                <p>{a}</p>
              </details>
            ))}
          </section>
          {sources.length > 0 && (
            <section className="post-sources" aria-labelledby="sources-title">
              <h2 id="sources-title">Sources</h2>
              <p>Read on {longDate(post.updated)}. Prices and rules change, so check the page itself before you decide.</p>
              <ul>
                {sources.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
              </ul>
            </section>
          )}
        </article>
        <aside className="tool-more post-side">
          <div className="post-start">
            <h2>Try it on your number</h2>
            <p>{pricing.freeReplies} AI replies free, with no credit card. Then {pricing.price} a month per agent.</p>
            <StartLink />
          </div>
          <nav aria-labelledby="more-title">
            <h2 id="more-title">More guides</h2>
            <ul>
              {blogPosts.filter(({ slug }) => slug !== post.slug).map((other) => (
                <li key={other.slug}><Link href={blogPath(other)}>{other.name}</Link></li>
              ))}
            </ul>
            <Link href="/tools" className="tool-all">Free WhatsApp tools <ArrowRight size={16} aria-hidden="true" /></Link>
          </nav>
        </aside>
      </div>
      <div className="wrap">
        <aside className="pitch" aria-labelledby="pitch-title">
          <div>
            <h2 id="pitch-title">{cta.title}</h2>
            <p>{cta.text}</p>
          </div>
          <StartLink />
        </aside>
      </div>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              "@id": `${url}#article`,
              headline: heading,
              description: post.description,
              abstract: answer,
              url,
              mainEntityOfPage: url,
              image: `${site.url}/opengraph-image/blog/${post.slug}`,
              datePublished: post.published,
              dateModified: post.updated,
              inLanguage: "en",
              keywords: post.keywords.join(", "),
              author: organization,
              publisher: organization,
              isPartOf: { "@id": `${site.url}/blog#blog` },
              mentions: { "@type": "SoftwareApplication", "@id": `${site.url}/#software`, name: site.name, url: site.url },
              ...(sources.length > 0 && { citation: sources.map(({ label, href }) => ({ "@type": "WebPage", name: label, url: href })) }),
            },
            breadcrumbData([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.name, path }]),
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
            },
          ],
        }}
      />
    </main>
  );
}
