import { ArrowRight, LockKeyhole, Plus } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { StartLink } from "@/components/account-actions";
import { StructuredData } from "@/components/json-ld";
import { freeTools, toolPath, type FreeTool } from "@/lib/free-tools";
import { pricing, site } from "@/lib/site";
import { ToolIcon } from "./tool-icon";

export type Faq = { q: string; a: string };

export function Breadcrumbs({ current }: { current?: string }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        <li><Link href="/">Home</Link></li>
        {current ? <li><Link href="/tools">Free tools</Link></li> : <li aria-current="page">Free tools</li>}
        {current && <li aria-current="page">{current}</li>}
      </ol>
    </nav>
  );
}

export function breadcrumbData(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${path}` })),
  };
}

export function ProductPitch() {
  return (
    <aside className="pitch" aria-labelledby="pitch-title">
      <div>
        <h2 id="pitch-title">Answering the same questions on WhatsApp?</h2>
        <p>
          {site.name} puts an AI agent on the number you already use. It replies from your own prices and files, takes orders and
          calls you in when needed. The first {pricing.freeReplies} replies are free, then it’s {pricing.price} a month per agent.
        </p>
      </div>
      <StartLink />
    </aside>
  );
}

/** Every tool page: the tool first, then how to use it, what's worth knowing, and questions. */
export function ToolPage({ tool, heading, intro, app, stepsTitle, steps, children, faqs }: {
  tool: FreeTool;
  heading: string;
  intro: string;
  app: ReactNode;
  stepsTitle: string;
  steps: { title: string; text: ReactNode }[];
  children: ReactNode;
  faqs: Faq[];
}) {
  const path = toolPath(tool);
  const url = `${site.url}${path}`;
  const others = freeTools.filter(({ slug }) => slug !== tool.slug);
  // The same kind of tool first, because that's what someone here most likely needs next.
  const related = [...others.filter(({ group }) => group === tool.group), ...others.filter(({ group }) => group !== tool.group)];

  return (
    <main id="main" className="tool-main">
      <header className="wrap tool-head">
        <Breadcrumbs current={tool.name} />
        <h1>{heading}</h1>
        <p>{intro}</p>
      </header>
      <section className="wrap" aria-label={tool.name}>
        <div className="tool-app">{app}</div>
        <p className="tool-private"><LockKeyhole size={17} aria-hidden="true" /> This runs in your browser. {site.name} never receives what you type here.</p>
      </section>
      <div className="wrap tool-body">
        <article>
          <h2>{stepsTitle}</h2>
          <ol className="tool-steps">
            {steps.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
          {children}
          <section className="tool-faq" aria-labelledby="faq-title">
            <h2 id="faq-title">Questions</h2>
            {faqs.map(({ q, a }) => (
              <details key={q} name="faq">
                <summary><h3>{q}</h3><Plus size={20} aria-hidden="true" /></summary>
                <p>{a}</p>
              </details>
            ))}
          </section>
        </article>
        <nav className="tool-more" aria-labelledby="more-title">
          <h2 id="more-title">More free tools</h2>
          <ul>
            {related.map((other) => (
              <li key={other.slug}><Link href={toolPath(other)}><ToolIcon slug={other.slug} size={20} />{other.name}</Link></li>
            ))}
          </ul>
          <Link href="/tools" className="tool-all">All free tools <ArrowRight size={16} aria-hidden="true" /></Link>
        </nav>
      </div>
      <div className="wrap"><ProductPitch /></div>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              "@id": `${url}#app`,
              name: tool.name,
              url,
              description: tool.description,
              applicationCategory: tool.category,
              operatingSystem: "Any",
              browserRequirements: "Requires JavaScript",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: 0, priceCurrency: pricing.currency },
              inLanguage: "en",
              image: `${site.url}/opengraph-image/tools/${tool.slug}`,
              dateModified: tool.updated,
              publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url },
            },
            breadcrumbData([{ name: "Home", path: "/" }, { name: "Free tools", path: "/tools" }, { name: tool.name, path }]),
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
