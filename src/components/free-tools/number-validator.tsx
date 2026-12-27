"use client";

import { Download, ExternalLink } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { checkNumbers, splitNumbers, type CheckedNumber } from "@/lib/number-list";
import { chatLink, type PhoneCountry } from "@/lib/phone";
import { usePhone } from "./phone-field";
import { Choices, CopyButton, saveFile } from "./ui";

const STATUS = { good: "Good", check: "Check", bad: "Won’t work", repeat: "Repeat" } as const;
type Filter = "all" | keyof typeof STATUS;
const SHOWN = 200;

function csv(rows: CheckedNumber[]) {
  const cell = (text: string) => (/[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text);
  // An apostrophe stops spreadsheets from running a pasted line that starts like a formula.
  const safe = (text: string) => cell(/^[=@]|^[+-](?![\d\s().-]+$)/.test(text) ? `'${text}` : text);
  const lines = rows.map((row) => [safe(row.input), STATUS[row.status], cell(row.international), row.digits, cell(row.country), cell(row.note)].join(","));
  return `\ufeff${["Original,Result,WhatsApp format,Digits only,Country,Note", ...lines].join("\r\n")}\r\n`;
}

export function NumberValidator({ countries }: { countries: PhoneCountry[] }) {
  const { country, choose } = usePhone(countries);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const later = useDeferredValue(text);
  const rows = useMemo(() => checkNumbers(splitNumbers(later), country), [later, country]);
  const count = (status: Filter) => (status === "all" ? rows.length : rows.filter((row) => row.status === status).length);
  const filters = (["all", "good", "check", "bad", "repeat"] as const).filter((status) => status === "all" || count(status));
  const shown = filter === "all" || !count(filter) ? rows : rows.filter((row) => row.status === filter);
  const usable = rows.filter(({ status }) => status === "good" || status === "check");

  return (
    <div className="options">
      <label className="field">
        <span>Phone numbers, one on each line</span>
        <textarea rows={6} value={text} placeholder={"+1 415 555 2671\n020 7946 0018\n98765 43210"} onChange={(event) => setText(event.target.value)} />
      </label>
      <label className="field field-short">
        <span>Numbers without a + code are from</span>
        <select value={country} onChange={(event) => choose(event.target.value)}>
          {countries.map(({ code, name, dial }) => <option key={code} value={code}>{name} (+{dial})</option>)}
        </select>
      </label>
      {rows.length > 0 && (
        <>
          <Choices
            label="Results"
            value={count(filter) ? filter : "all"}
            options={filters.map((status) => ({ value: status, label: `${status === "all" ? "All" : STATUS[status]} (${count(status).toLocaleString("en")})` }))}
            onChange={setFilter}
          />
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Checked numbers">
            <table className="sheet">
              <thead><tr><th scope="col">You pasted</th><th scope="col">Result</th><th scope="col">WhatsApp format</th><th scope="col">Country</th><th scope="col">Note</th><th scope="col">Test</th></tr></thead>
              <tbody>
                {shown.slice(0, SHOWN).map((row, i) => (
                  <tr key={i}>
                    <td>{row.input}</td>
                    <td><span className="status" data-status={row.status}>{STATUS[row.status]}</span></td>
                    <td>{row.international}</td>
                    <td>{row.country}</td>
                    <td>{row.note}</td>
                    <td>{row.digits && <a href={chatLink(row.digits)} target="_blank" rel="noopener noreferrer nofollow">Open <ExternalLink size={14} aria-hidden="true" /><span className="sr-only">a chat with {row.international}</span></a>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {shown.length > SHOWN && <p className="option-note">The first {SHOWN} are shown. The copy and the CSV hold all of them.</p>}
          <div className="button-row">
            <CopyButton text={usable.map(({ digits }) => `+${digits}`).join("\n")} label={`Copy ${usable.length.toLocaleString("en")} clean ${usable.length === 1 ? "number" : "numbers"}`} className="action action-primary" />
            <button type="button" className="button" onClick={() => saveFile(new Blob([csv(rows)], { type: "text/csv;charset=utf-8" }), "whatsapp-numbers.csv")}><Download size={18} aria-hidden="true" /> Download CSV</button>
          </div>
        </>
      )}
      <p className="option-note">This checks how a number is written, and not whether its owner uses WhatsApp. Only WhatsApp knows that, so use Open to test one.</p>
    </div>
  );
}
