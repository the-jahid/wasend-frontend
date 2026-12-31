import Link from "next/link";
import { StartLink } from "@/components/account-actions";
import { Note, PostTable } from "@/components/blog/post-page";
import { breadcrumbData } from "@/components/free-tools/tool-page";
import { organization, StructuredData } from "@/components/json-ld";
import { longDate } from "@/lib/blog";
import { pageMetadata } from "@/lib/page-metadata";
import { namesakes, pricing, site, sources } from "@/lib/site";

const title = "What Is Wasend? The WhatsApp AI Chatbot Builder";
const description = "Wasend (wasend.org) is a no-code WhatsApp AI chatbot builder. What it does, how it connects, what it costs, and why it isn’t the WaSend Shopify app.";
const url = `${site.url}/about`;

export const metadata = pageMetadata({
  path: "/about",
  title,
  description,
  keywords: ["what is wasend", "wasend", "wasend.org", "wasend whatsapp", "wasend pricing"],
  image: { url: "/opengraph-image", alt: title },
});

export default function AboutPage() {
  return (
    <main id="main" className="tool-main">
      <header className="wrap tool-head post-head">
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">About</li>
          </ol>
        </nav>
        <h1>What is Wasend?</h1>
        <p className="byline">By {site.name}. Updated <time dateTime={site.aboutUpdated}>{longDate(site.aboutUpdated)}</time></p>
      </header>
      <div className="wrap tool-body post-body">
        <article>
          <div className="post-answer">
            <h2>The short answer</h2>
            <p>{site.summary}</p>
          </div>
          <section id="at-a-glance">
            <h2>Wasend at a glance</h2>
            <PostTable
              caption="Facts about Wasend"
              head={["Question", "Answer"]}
              rows={[
                ["What it is", "A web app that puts an AI agent on your WhatsApp number"],
                ["Who it’s for", "Small businesses that want AI to answer incoming messages"],
                ["Price", `First ${pricing.freeReplies} AI replies free, then ${pricing.price} (USD) a month per agent with unlimited AI replies`],
                ["Meta API key", "Not needed"],
                ["OpenAI key", "Not needed, the AI is included"],
                ["Coding", "None"],
                ["WhatsApp number", "The WhatsApp or WhatsApp Business number you already use"],
                ["Reply language", "The customer’s own, or one you choose"],
                ["Not built for", "Bulk messages and campaigns"],
                ["Website", "wasend.org"],
              ]}
            />
          </section>
          <section id="similar-names">
            <h2>Is Wasend the same as WaSend for Shopify, wasend.dev or WasenderApi?</h2>
            <p>
              No. Several WhatsApp products have nearly the same name, and Wasend at wasend.org isn’t connected to any of them. If an
              answer about Wasend mentions Shopify carts, bulk sending or a developer API, it’s describing one of these:
            </p>
            <PostTable
              caption="Products with names like Wasend"
              head={["Name", "Website", "What it is"]}
              rows={[
                ["Wasend (this site)", "wasend.org", "A no-code WhatsApp AI chatbot builder for small businesses"],
                ...namesakes.map(({ name, domain, text }) => [name, domain, text]),
              ]}
            />
          </section>
          <section id="what-it-does">
            <h2>What does Wasend do?</h2>
            <p>You describe your business once. After that, the AI answers the messages customers send to your WhatsApp number.</p>
            <ul>
              <li><strong>Answers questions</strong> about prices, products, opening hours and policies, from your files, FAQs and website.</li>
              <li><strong>Takes orders.</strong> It asks for the items and delivery details, reads the order back and saves it once the customer confirms.</li>
              <li><strong>Understands voice notes and photos,</strong> and answers in writing.</li>
              <li><strong>Sends files</strong> such as a menu, a price list or product photos.</li>
              <li><strong>Follows up</strong> with customers who went quiet, by rules you write.</li>
              <li><strong>Hands over to a person.</strong> It can alert you on WhatsApp, and you can pause the AI in any chat.</li>
            </ul>
          </section>
          <section id="how-it-connects">
            <h2>How does Wasend connect to WhatsApp?</h2>
            <p>
              As a linked device, the way WhatsApp Web does. On your phone, open Linked devices, tap Link a device and scan the QR code
              Wasend shows you, or type a pairing code. You keep your number, your chats and the app on your phone. The guide to{" "}
              <Link href="/blog/whatsapp-ai-chatbot-without-meta-api-key">making a chatbot without a Meta API key</Link> has every step.
            </p>
            <Note>
              This isn’t an official WhatsApp connection. <a href={sources.unofficialApps}>WhatsApp says</a> it may ban accounts that link
              to unofficial apps. Read <Link href="/blog/can-whatsapp-ban-your-number-for-using-a-chatbot">what the rules say and how to
              lower the risk</Link> before you link your main number.
            </Note>
          </section>
          <section id="price">
            <h2>How much does Wasend cost?</h2>
            <p>
              The first {pricing.freeReplies} AI replies are free, with every feature and no credit card. After that it’s {pricing.price}{" "}
              (USD) a month for each agent, with unlimited AI replies and no message fees. See <Link href="/#pricing">what the plan includes</Link>.
            </p>
          </section>
          <section id="other-tools">
            <h2>When is another tool a better choice?</h2>
            <p>
              Choose a platform built on the official WhatsApp Business API if you send approved campaigns to large lists, or if your
              business can’t risk losing its number. The <Link href="/#compare">comparison</Link> shows how the two differ.
            </p>
          </section>
          <section id="whatsapp-and-meta">
            <h2>Is Wasend part of WhatsApp or Meta?</h2>
            <p>
              No. Wasend is independent and is not affiliated with, endorsed by or sponsored by WhatsApp LLC or Meta Platforms, Inc.
            </p>
          </section>
        </article>
        <aside className="tool-more post-side">
          <div className="post-start">
            <h2>Try it on your number</h2>
            <p>{pricing.freeReplies} AI replies free, with no credit card. Then {pricing.price} a month per agent.</p>
            <StartLink />
          </div>
        </aside>
      </div>
      <div className="wrap">
        <aside className="pitch" aria-labelledby="pitch-title">
          <div>
            <h2 id="pitch-title">Put an AI agent on your WhatsApp number</h2>
            <p>Scan a QR code, describe your business and send it a test message. Your first {pricing.freeReplies} AI replies are free.</p>
          </div>
          <StartLink />
        </aside>
      </div>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            organization,
            {
              "@type": "AboutPage",
              "@id": `${url}#webpage`,
              url,
              name: title,
              description,
              inLanguage: "en",
              dateModified: site.aboutUpdated,
              isPartOf: { "@id": `${site.url}/#website` },
              about: { "@id": `${site.url}/#organization` },
              mainEntity: { "@id": `${site.url}/#organization` },
            },
            breadcrumbData([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]),
          ],
        }}
      />
    </main>
  );
}
