"use client";

import { useState } from "react";
import { buttonHtml, type ButtonOptions } from "@/lib/chat-button";
import { chatLink, type PhoneCountry } from "@/lib/phone";
import { PhoneField, usePhone } from "./phone-field";
import { Choices, CopyButton } from "./ui";

const COLOURS = [
  { value: "#0b4fe8", label: "Blue" },
  { value: "#111827", label: "Black" },
  { value: "#d92a5a", label: "Pink" },
  { value: "custom", label: "Other" },
];

/** A made-up page behind the real button, so people see it where it will sit. */
const page = (button: string) => `<!doctype html><meta name="viewport" content="width=device-width"><style>body{margin:0;padding:26px;font:16px system-ui;background:#fff}div{border-radius:8px;background:#e8eef9}</style><div style="width:44%;height:24px"></div><div style="height:130px;margin:20px 0;background:#d6e1f5"></div><div style="height:12px;margin:10px 0"></div><div style="width:88%;height:12px;margin:10px 0"></div><div style="width:62%;height:12px"></div>${button}`;

export function ButtonGenerator({ countries }: { countries: PhoneCountry[] }) {
  const phone = usePhone(countries);
  const [message, setMessage] = useState("");
  const [colour, setColour] = useState("#0b4fe8");
  const [other, setOther] = useState("#7a1fd1");
  const [design, setDesign] = useState<Pick<ButtonOptions, "label" | "look" | "side">>({ label: "", look: "text", side: "right" });
  const change = (next: Partial<typeof design>) => setDesign((current) => ({ ...current, ...next }));
  const { digits } = phone.number;
  const html = buttonHtml({ ...design, colour: colour === "custom" ? other : colour, link: chatLink(digits, message) });

  return (
    <div className="split split-even">
      <div className="options">
        <PhoneField phone={phone} label="Your WhatsApp number" />
        <label className="field">
          <span>First message (optional)</span>
          <input type="text" maxLength={200} value={message} placeholder="Hi, I have a question" onChange={(event) => setMessage(event.target.value)} />
        </label>
        <Choices label="Button" value={design.look} options={[{ value: "text", label: "Icon and words" }, { value: "icon", label: "Icon only" }]} onChange={(look) => change({ look })} />
        <label className="field">
          <span>{design.look === "icon" ? "Name for screen readers" : "Words"}</span>
          <input type="text" maxLength={40} value={design.label} placeholder="Chat with us" onChange={(event) => change({ label: event.target.value })} />
        </label>
        <Choices label="Corner" value={design.side} options={[{ value: "right", label: "Bottom right" }, { value: "left", label: "Bottom left" }]} onChange={(side) => change({ side })} />
        <Choices label="Colour" value={colour} options={COLOURS} onChange={setColour} />
        {colour === "custom" && <label className="field"><span>Choose a colour</span><input type="color" value={other} onChange={(event) => setOther(event.target.value)} /></label>}
      </div>
      <div className="result">
        <iframe className="site-preview" title="Preview of the button on a website" srcDoc={page(html)} sandbox="" />
        <label className="field">
          <span>Code for your website</span>
          <textarea className="code-box" rows={6} readOnly value={digits ? html : "Type your number to get the code"} onFocus={(event) => event.target.select()} />
        </label>
        <CopyButton text={digits ? html : ""} label="Copy code" className="action action-primary" />
      </div>
    </div>
  );
}
