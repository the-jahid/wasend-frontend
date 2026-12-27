"use client";

import { Search } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { readNumber, tidyNumber, type PhoneCountry } from "@/lib/phone";
import { CopyButton } from "./ui";

/** Names people type that differ from the official ones. */
const ALIASES: Record<string, string> = {
  AE: "uae emirates dubai abu dhabi", CD: "drc zaire", CI: "ivory coast", CZ: "czech republic", GB: "uk britain england scotland wales northern ireland",
  KR: "south korea", LA: "laos", MK: "macedonia", MM: "burma", NL: "holland", PS: "palestine", RU: "russia", SA: "ksa saudi", SY: "syria", SZ: "swaziland",
  TL: "east timor", TR: "turkey", US: "usa america united states", VA: "vatican", VN: "vietnam", ZA: "rsa", CV: "cape verde",
};
const MOST = 8;
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function CountryCodeFinder({ countries }: { countries: PhoneCountry[] }) {
  const [query, setQuery] = useState("");
  const search = useDeferredValue(query.trim());

  const { matches, number } = useMemo(() => {
    const start = countries.filter(({ code }) => ["US", "IN", "GB", "BR"].includes(code));
    if (!search) return { matches: start, number: null };
    if (/^[+\d\s().-]+$/.test(tidyNumber(search))) {
      const digits = tidyNumber(search).replace(/^00/, "+").replace(/\D/g, "");
      if (!digits) return { matches: start, number: null };
      const whole = digits.length > 4 ? readNumber(`+${digits}`, "US") : null;
      const byCode = countries.filter(({ dial }) => (digits.length > 4 ? digits.startsWith(dial) : dial.startsWith(digits)));
      const sorted = byCode.sort((a, b) =>
        Number(b.code === whole?.country) - Number(a.code === whole?.country) || a.dial.length - b.dial.length || Number(b.main) - Number(a.main));
      return { matches: whole?.country ? sorted.slice(0, 1) : sorted, number: whole };
    }
    const words = plain(search);
    const rank = ({ code, name }: PhoneCountry) => {
      const title = plain(name);
      if (title === words || code.toLowerCase() === words || ALIASES[code]?.split(" ").includes(words)) return 0;
      if (title.startsWith(words)) return 1;
      return title.includes(words) || ALIASES[code]?.includes(words) ? 2 : 3;
    };
    return { matches: countries.filter((country) => rank(country) < 3).sort((a, b) => rank(a) - rank(b)), number: null };
  }, [countries, search]);

  return (
    <div className="finder">
      <label className="field field-big">
        <span>Country, code or phone number</span>
        <span className="search-box">
          <Search size={20} aria-hidden="true" />
          <input type="search" autoComplete="off" value={query} placeholder="Kenya, +254 or +254 712 123456" onChange={(event) => setQuery(event.target.value)} />
        </span>
      </label>
      {number?.digits && (
        <div className="finder-number" role="status">
          <p>This number on WhatsApp: <b>{number.international}</b></p>
          <CopyButton text={number.international} label="Copy number" />
        </div>
      )}
      {!matches.length && <p className="option-note" role="status">No country found. Try the English name, or the code from the start of the number.</p>}
      <ul className="codes" aria-label="Country codes">
        {matches.slice(0, MOST).map(({ code, name, dial, trunk, local, international }) => (
          <li key={code}>
            <div className="code-top">
              <div><h2>{name}</h2><p className="code-dial">+{dial}</p></div>
              <CopyButton text={`+${dial}`} describe={`the code for ${name}`} />
            </div>
            <dl>
              <div><dt>Dialled at home</dt><dd>{local}</dd></div>
              <div><dt>On WhatsApp</dt><dd>{international}</dd></div>
            </dl>
            <p className="option-note">{howToWrite(code, trunk)}</p>
          </li>
        ))}
      </ul>
      {matches.length > MOST && <p className="option-note">{matches.length - MOST} more match. Keep typing to narrow it down.</p>}
    </div>
  );
}

function howToWrite(code: string, trunk: string) {
  if (code === "AR") return "Put a 9 after +54, and leave out the 0 and the 15.";
  if (code === "MX") return "Put a 1 after +52. WhatsApp asks for it even though calls no longer need it.";
  if (code === "IT" || code === "SM" || code === "VA") return "Mobile numbers have no 0 in front, so add the code and nothing else changes.";
  if (trunk && trunk !== "1") return `Leave out the ${trunk} at the start, then add the code.`;
  return "Add the code in front. The rest of the number stays the same.";
}
