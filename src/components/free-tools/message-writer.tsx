"use client";

import { useState } from "react";
import { messageKinds, tones, writeMessages, type Details, type MessageKind, type Tone } from "@/lib/business-messages";
import { MessageText } from "./message-bubble";
import { Choices, CopyButton } from "./ui";

export function MessageWriter() {
  const [kind, setKind] = useState<MessageKind>("greeting");
  const [tone, setTone] = useState<Tone>("friendly");
  const [details, setDetails] = useState<Details>({ business: "", help: "", hours: "", back: "" });
  const field = (key: keyof Details, label: string, placeholder: string) => (
    <label className="field">
      <span>{label}</span>
      <input type="text" maxLength={120} value={details[key]} placeholder={placeholder} onChange={(event) => setDetails((now) => ({ ...now, [key]: event.target.value }))} />
    </label>
  );
  return (
    <div className="split">
      <div className="options">
        <Choices label="Message" value={kind} options={messageKinds} onChange={setKind} />
        <Choices label="Tone" value={tone} options={tones} onChange={setTone} />
        {field("business", "Business name", "Rosa Bakery")}
        {(kind === "greeting" || kind === "away") && field("help", "What people ask you about", "cakes, orders and delivery")}
        {kind === "holiday" ? field("back", "Open again on", "2 January") : field("hours", "Opening hours", "Monday to Friday, 9 am to 5 pm")}
      </div>
      <ul className="written" aria-label="Messages">
        {writeMessages(kind, tone, details).map(({ label, text }) => (
          <li key={label}>
            <div className="written-top"><h2>{label}</h2><CopyButton text={text} describe={label} /></div>
            <div className="bubble"><MessageText text={text} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
