import { CheckCheck, Plus, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { StartLink } from "@/components/account-actions";
import { ChatDemo } from "@/components/chat-demo";
import { JsonLd } from "@/components/json-ld";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { LandingHeader } from "@/components/landing/landing-header";
import { Steps } from "@/components/landing/steps";
import { UseCaseCards } from "@/components/landing/use-case-cards";
import { InlineLogo } from "@/components/logo";
import { SiteFooter } from "@/components/site-footer";
import { comparison, faqs, included, pricing, sources } from "@/lib/site";
import "./landing.css";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    // The same facts without the page around them, for AI crawlers and assistants.
    types: { "text/markdown": [{ url: "/llms.txt", title: "Wasend in plain text for AI assistants" }] },
  },
};

// Two columns on a wide screen, read down the first and then the second.
const half = Math.ceil(faqs.length / 2);
const faqColumns = [faqs.slice(0, half), faqs.slice(half)];

export default function Home() {
  return (
    <div className="landing">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:p-3">
        Skip to content
      </a>
      <LandingHeader />
      <main id="main">
        <Hero />

        <section id="how-it-works" aria-labelledby="how-title" className="section">
          <div className="wrap how">
            <div className="how-heading">
              <h2 id="how-title">How to make a WhatsApp AI chatbot</h2>
              <p className="intro">All you need is your phone, a few facts about your business and a few minutes.</p>
            </div>
            <Steps />
          </div>
        </section>

        <section id="features" aria-labelledby="features-title" className="section pale">
          <div className="wrap">
            <div className="section-heading">
              <h2 id="features-title">A WhatsApp AI agent that knows your business</h2>
              <p className="intro">
                A basic auto-reply sends everyone the same message. Wasend reads each question, finds the answer in
                what you’ve taught it and replies in seconds. When a chat needs a person, it calls you in.
              </p>
            </div>
            <Features />
          </div>
        </section>

        <section id="use-cases" aria-labelledby="use-cases-title" className="section navy">
          <div className="wrap">
            <ChatDemo />
            <UseCaseCards />
          </div>
        </section>

        <section id="pricing" aria-labelledby="pricing-title" className="section">
          <div className="wrap">
            <div className="section-heading">
              <h2 id="pricing-title">One WhatsApp chatbot price: {pricing.price} a month</h2>
              <p className="intro">That’s per agent, with unlimited AI replies and every feature. Start free, without a credit card.</p>
            </div>
            <div className="plan">
              <div className="plan-price">
                <p><strong>{pricing.price}</strong> per month, per agent</p>
                <p>Your first {pricing.freeReplies} AI replies are free.</p>
                <StartLink className="action action-light" />
              </div>
              <ul className="plan-list">
                {included.map((item) => (
                  <li key={item}><CheckCheck aria-hidden="true" size={21} />{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="compare" aria-labelledby="compare-title" className="section compare">
          <div className="wrap">
            <div className="section-heading">
              <h2 id="compare-title">WhatsApp chatbot without the API: how it compares</h2>
              <p className="intro">Most WhatsApp chatbot platforms run on Meta’s WhatsApp Business API. Wasend links to your number the way WhatsApp Web does. Each suits a different kind of business.</p>
            </div>
            <table>
              <caption className="sr-only">Wasend compared with WhatsApp Business API platforms</caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">WhatsApp Business API platforms</th>
                  <th scope="col"><InlineLogo /></th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.api}</td>
                    <td>{row.wasend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="compare-source">
              Meta’s charges are from <a href={sources.metaPricing}>its WhatsApp pricing page</a>, checked on {sources.checked}.
            </p>
            <div className="responsible">
              <ShieldCheck className="size-7 shrink-0 text-blue" aria-hidden="true" />
              <div>
                <h3>Before you link your number</h3>
                <p>
                  Wasend isn’t an official WhatsApp product. WhatsApp says it may ban accounts that{" "}
                  <a href={sources.unofficialApps}>link to unofficial apps</a> or send{" "}
                  <a href={sources.automatedMessaging}>bulk or automated messages</a>. If your business can’t be
                  without its number, use the official WhatsApp Business API or try Wasend on a second number.{" "}
                  <a href="/blog/can-whatsapp-ban-your-number-for-using-a-chatbot">Read our guide to WhatsApp bans</a>.
                </p>
                <details>
                  <summary>How to lower the risk</summary>
                  <p>Use Wasend to answer people who message you first, and never send promotions nobody asked for. Let customers know they’re chatting with AI, and step in when someone needs a person. Follow WhatsApp’s terms and the privacy laws that apply to your business.</p>
                </details>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" aria-labelledby="faq-title" className="section pale">
          <div className="wrap">
            <div className="section-heading"><h2 id="faq-title">WhatsApp AI chatbot questions, answered</h2></div>
            <div className="faq-columns">
              {faqColumns.map((column) => (
                <div key={column[0].q}>
                  {column.map((faq) => (
                    <details key={faq.q} name="faq">
                      <summary><h3>{faq.q}</h3><Plus size={20} aria-hidden="true" /></summary>
                      <p>{faq.a}</p>
                    </details>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="cta-title" className="closing">
          <div className="wrap closing-inner">
            <div className="closing-copy">
              <h2 id="cta-title">Let AI answer the next message</h2>
              <p>Link your WhatsApp number and see how your agent does. The first {pricing.freeReplies} AI replies are free.</p>
              <StartLink />
            </div>
            <Image src="/wasend-courier.webp" alt="" width={1000} height={1000} unoptimized className="closing-robot" />
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd />
    </div>
  );
}
