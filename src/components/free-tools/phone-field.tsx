"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { readNumber, type PhoneCountry, type ReadNumber } from "@/lib/phone";

/** Starts with the visitor's own country, unless they have chosen one by then. */
export function usePhone(countries: PhoneCountry[]) {
  const [country, setCountry] = useState("US");
  const [text, setText] = useState("");
  const chosen = useRef(false);

  useEffect(() => {
    let wanted = true;
    async function findCountry() {
      const answer = await fetch("/api/geo").then((response) => response.json() as Promise<{ country: string | null }>).catch(() => null);
      const guess = answer?.country ?? new Intl.Locale(navigator.language).region;
      if (wanted && !chosen.current && countries.some(({ code }) => code === guess)) setCountry(guess!);
    }
    void findCountry();
    return () => { wanted = false; };
  }, [countries]);

  const number = useMemo(() => readNumber(text, country), [text, country]);
  return {
    countries,
    country,
    text,
    number,
    choose: (code: string) => { chosen.current = true; setCountry(code); },
    type: (value: string) => {
      setText(value);
      // A pasted number with its own code settles the country.
      const found = /^\s*(?:\+|00)/.test(value) ? readNumber(value, country).country : null;
      if (found) { chosen.current = true; setCountry(found); }
    },
  };
}

export function PhoneField({ phone, label = "WhatsApp number" }: { phone: ReturnType<typeof usePhone>; label?: string }) {
  const { countries, country, text, number, choose, type } = phone;
  const selected = countries.find(({ code }) => code === country);
  return (
    <div className="phone">
      <div className="phone-row">
        <label className="field">
          <span>Country</span>
          <select value={country} onChange={(event) => choose(event.target.value)} autoComplete="off">
            {countries.map(({ code, name, dial }) => <option key={code} value={code}>{name} (+{dial})</option>)}
          </select>
        </label>
        <label className="field">
          <span>{label}</span>
          <input
            type="tel"
            inputMode="tel"
            autoComplete="off"
            value={text}
            placeholder={selected?.local}
            aria-describedby="phone-note"
            onChange={(event) => type(event.target.value)}
          />
        </label>
      </div>
      <p id="phone-note" className="option-note" role="status"><PhoneNote number={number} /></p>
    </div>
  );
}

function PhoneNote({ number: { digits, international, problem } }: { number: ReadNumber }) {
  if (problem) return digits ? <>{international}. {problem}</> : problem;
  if (digits) return <>WhatsApp will open <b>{international}</b></>;
  return "Type it the way you’d dial it at home, or paste it with its + code.";
}
