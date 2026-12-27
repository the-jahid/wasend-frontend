"use client";

import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { chatLink, type PhoneCountry } from "@/lib/phone";
import { PhoneField, usePhone } from "./phone-field";
import { Choices, CopyButton } from "./ui";

const EXAMPLES = ["Hi, I’d like to place an order", "Hi, I’d like to book an appointment", "Hi, I have a question about your prices"];

export function LinkGenerator({ countries }: { countries: PhoneCountry[] }) {
  const phone = usePhone(countries);
  const [kind, setKind] = useState<"chat" | "share">("chat");
  const [message, setMessage] = useState("");
  const ready = kind === "chat" ? Boolean(phone.number.digits) : Boolean(message.trim());
  const link = ready ? chatLink(kind === "chat" ? phone.number.digits : "", message) : "";
  const html = link ? `<a href="${link.replace(/&/g, "&amp;")}">Chat on WhatsApp</a>` : "";

  return (
    <div className="split split-even">
      <div className="options">
        <Choices
          label="What should the link do?"
          value={kind}
          options={[{ value: "chat", label: "Open a chat with me" }, { value: "share", label: "Let people share a text" }]}
          onChange={setKind}
        />
        {kind === "chat" && <PhoneField phone={phone} label="Your WhatsApp number" />}
        <label className="field">
          <span>{kind === "chat" ? "First message (optional)" : "Text to share"}</span>
          <textarea rows={3} maxLength={1000} value={message} onChange={(event) => setMessage(event.target.value)} />
        </label>
        {kind === "chat" && !message && (
          <div className="chips" role="group" aria-label="Example messages">
            {EXAMPLES.map((example) => <button key={example} type="button" onClick={() => setMessage(example)}>{example}</button>)}
          </div>
        )}
      </div>
      <div className="result">
        <h2>Your link</h2>
        <output className="result-code" data-empty={!link}>{link || (kind === "chat" ? "Type your number to get a link" : "Write a text to get a link")}</output>
        <div className="button-row">
          <CopyButton text={link} label="Copy link" className="action action-primary" />
          {link && <a className="button" href={link} target="_blank" rel="noopener noreferrer"><ExternalLink size={18} aria-hidden="true" /> Try it</a>}
        </div>
        <p className="option-note">For a website, copy it as a text link:</p>
        <CopyButton text={html} label="Copy HTML" />
      </div>
    </div>
  );
}
