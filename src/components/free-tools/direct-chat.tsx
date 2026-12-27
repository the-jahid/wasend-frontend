"use client";

import { MessageCircle, Monitor } from "lucide-react";
import { useState } from "react";
import { chatLink, type PhoneCountry } from "@/lib/phone";
import { PhoneField, usePhone } from "./phone-field";

export function DirectChat({ countries }: { countries: PhoneCountry[] }) {
  const phone = usePhone(countries);
  const [message, setMessage] = useState("");
  const { digits } = phone.number;
  const text = message.trim();
  const web = `https://web.whatsapp.com/send?phone=${digits}${text ? `&text=${encodeURIComponent(text)}` : ""}`;
  return (
    <div className="options direct">
      <PhoneField phone={phone} label="Their number" />
      <label className="field">
        <span>Message (optional)</span>
        <textarea rows={3} maxLength={2000} value={message} onChange={(event) => setMessage(event.target.value)} />
      </label>
      <div className="button-row">
        {digits ? (
          <>
            <a className="action action-primary" href={chatLink(digits, message)} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true" /> Open chat</a>
            <a className="button" href={web} target="_blank" rel="noopener noreferrer"><Monitor size={18} aria-hidden="true" /> Use WhatsApp Web</a>
          </>
        ) : <button type="button" className="action action-primary" disabled><MessageCircle size={19} aria-hidden="true" /> Open chat</button>}
      </div>
      <p className="option-note">Nothing is sent until you press send in WhatsApp.</p>
    </div>
  );
}
