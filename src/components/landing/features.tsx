import { Check, ImageIcon, Mic, Pause, QrCode, ShoppingCart, Smartphone, X } from "lucide-react";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icon";
import { features } from "@/lib/site";

/** Small pictures for the panels. Decorative: the text says the same. */
const art: Partial<Record<IconName, ReactNode>> = {
  key: (
    <>
      <ul className="art-skips">
        {["API key", "Business verification", "Template approval"].map((label) => (
          <li key={label}><X size={16} /> <s>{label}</s></li>
        ))}
      </ul>
      <span className="art-qr"><QrCode size={104} strokeWidth={1.5} /></span>
    </>
  ),
  orders: (
    <div className="art-row">
      <span className="art-avatar"><ShoppingCart size={18} /></span>
      <div>New order #1042<small>2 × chocolate cake</small></div>
      <span className="art-status"><Check size={14} /> Confirmed</span>
    </div>
  ),
  voice: (
    <div className="art-chat">
      <span><Mic size={15} /> 0:12</span>
      <span>Yes, we deliver today!</span>
      <span><ImageIcon size={15} /> Photo</span>
      <span>We have that in blue too.</span>
    </div>
  ),
  phone: (
    <div className="art-row">
      <span className="art-avatar"><Smartphone size={19} /></span>
      <div>Your existing number<small>Linked device</small></div>
      <span className="art-status"><Check size={14} /> Connected</span>
    </div>
  ),
  languages: (
    <div className="art-words">
      {[["en", "Hello!"], ["hi", "नमस्ते!"], ["es", "¡Hola!"], ["ar", "مرحبا!"], ["pt", "Olá!"], ["fr", "Bonjour !"]].map(
        ([lang, word]) => <span key={lang} lang={lang}>{word}</span>,
      )}
    </div>
  ),
  hand: (
    <div className="art-row">
      <span className="art-avatar">You</span>
      <div>I’ll take this one 👋<small>Replying yourself</small></div>
      <span className="art-status paused"><Pause size={13} /> Bot paused</span>
    </div>
  ),
};

const panels = features.filter(({ icon }) => art[icon]);
const rest = features.filter(({ icon }) => !art[icon]);

export function Features() {
  return (
    <>
      <ul className="panels">
        {panels.map(({ icon, title, text }) => (
          <li key={title} className={`panel panel-${icon}`}>
            <div className="panel-copy">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <div className="panel-art" aria-hidden="true">{art[icon]}</div>
          </li>
        ))}
      </ul>
      <ul className="feature-list">
        {rest.map(({ icon, title, text }) => (
          <li key={title}>
            <Icon name={icon} className="size-6" />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
