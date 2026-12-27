import { StartLink } from "@/components/account-actions";
import { AssistantArt } from "@/components/hero";
import { pricing } from "@/lib/site";

const benefits = [
  { title: `${pricing.freeReplies} free replies`, detail: `Then ${pricing.price} a month per agent` },
  { title: "No API needed", detail: "Link your number with a QR code" },
  { title: "No code", detail: "Explain your business in plain words" },
  { title: "Always on", detail: "Replies at night and on weekends" },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-row">
        <div className="hero-copy">
          <h1 id="hero-title">The <span>no-code</span> WhatsApp AI chatbot builder</h1>
          <p>Wasend puts an AI agent on the WhatsApp number your business already uses. It answers customers day and night, takes orders and follows up, without the WhatsApp Business API.</p>
          <div className="hero-actions">
            <StartLink />
            <a href="#use-cases" className="action action-secondary">Try the demo</a>
          </div>
        </div>
        <AssistantArt />
      </div>
      <ul className="wrap benefits">
        {benefits.map(({ title, detail }) => (
          <li key={title}><strong>{title}</strong><p>{detail}</p></li>
        ))}
      </ul>
    </section>
  );
}
