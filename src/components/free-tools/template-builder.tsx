"use client";

import { ExternalLink, Phone, Plus, Reply, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { fillIn, TEMPLATE_LIMITS, templateJson, templateLanguages, templateName, templateProblems, templateStarters, variablesIn, type Template, type TemplateButton } from "@/lib/message-template";
import { MessageText } from "./message-bubble";
import { Choices, CopyButton } from "./ui";

const BUTTON_KINDS = [
  { type: "QUICK_REPLY", label: "Quick reply", icon: Reply },
  { type: "URL", label: "Website link", icon: ExternalLink },
  { type: "PHONE_NUMBER", label: "Phone call", icon: Phone },
] as const;

export function TemplateBuilder() {
  const [draft, setDraft] = useState<Template>({ ...templateStarters[0].template, language: "en" });
  const [starter, setStarter] = useState(templateStarters[0].label);
  const body = useRef<HTMLTextAreaElement>(null);
  const change = (next: Partial<Template>) => setDraft((now) => ({ ...now, ...next }));
  const changeButton = (index: number, next: Partial<TemplateButton>) => change({ buttons: draft.buttons.map((button, i) => (i === index ? { ...button, ...next } : button)) });
  const { buttons, samples } = draft;
  const problems = templateProblems(draft);
  const count = (type: TemplateButton["type"]) => buttons.filter((button) => button.type === type).length;
  const canAdd = (type: TemplateButton["type"]) =>
    buttons.length < TEMPLATE_LIMITS.buttons && (type !== "URL" || count(type) < TEMPLATE_LIMITS.links) && (type !== "PHONE_NUMBER" || count(type) < TEMPLATE_LIMITS.phones);
  const variables = [
    ...(variablesIn(draft.header).length ? [{ key: "header", label: "Header {{1}}" }] : []),
    ...variablesIn(draft.body).map((number) => ({ key: String(number), label: `Message {{${number}}}` })),
  ];

  function addVariable() {
    const box = body.current;
    const at = box?.selectionStart ?? draft.body.length;
    const variable = `{{${Math.max(0, ...variablesIn(draft.body)) + 1}}}`;
    change({ body: draft.body.slice(0, at) + variable + draft.body.slice(at) });
    requestAnimationFrame(() => { box?.focus(); box?.setSelectionRange(at + variable.length, at + variable.length); });
  }

  const left = (text: string, limit: number) => <small>{text.length} of {limit}</small>;
  return (
    <div className="split split-even">
      <div className="options">
        <Choices
          label="Start from an example"
          value={starter}
          options={templateStarters.map(({ label }) => ({ value: label, label }))}
          onChange={(label) => { setStarter(label); setDraft({ ...templateStarters.find((entry) => entry.label === label)!.template, language: draft.language }); }}
        />
        <div className="field-pair">
          <label className="field">
            <span>Type</span>
            <select value={draft.category} onChange={(event) => change({ category: event.target.value as Template["category"] })}>
              <option value="UTILITY">Utility</option>
              <option value="MARKETING">Marketing</option>
            </select>
          </label>
          <label className="field">
            <span>Language</span>
            <select value={draft.language} onChange={(event) => change({ language: event.target.value })}>
              {templateLanguages.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        </div>
        <label className="field"><span>Name</span><input type="text" value={draft.name} onChange={(event) => change({ name: templateName(event.target.value) })} /></label>
        <label className="field"><span>Header (optional) {left(draft.header, TEMPLATE_LIMITS.header)}</span><input type="text" value={draft.header} onChange={(event) => change({ header: event.target.value })} /></label>
        <div>
          <label className="field"><span>Message {left(draft.body, TEMPLATE_LIMITS.body)}</span><textarea ref={body} rows={7} value={draft.body} onChange={(event) => change({ body: event.target.value })} /></label>
          <button type="button" className="text-button" onClick={addVariable}>Add a variable</button>
        </div>
        {variables.length > 0 && (
          <fieldset className="samples">
            <legend>Examples for the reviewers</legend>
            {variables.map(({ key, label }) => (
              <label key={key} className="field"><span>{label}</span><input type="text" value={samples[key] ?? ""} onChange={(event) => change({ samples: { ...samples, [key]: event.target.value } })} /></label>
            ))}
          </fieldset>
        )}
        <label className="field"><span>Footer (optional) {left(draft.footer, TEMPLATE_LIMITS.footer)}</span><input type="text" value={draft.footer} onChange={(event) => change({ footer: event.target.value })} /></label>
        <div className="template-buttons">
          <p className="options-heading">Buttons</p>
          {buttons.map((button, i) => (
            <div key={i} className="template-button">
              <label className="field"><span>{BUTTON_KINDS.find(({ type }) => type === button.type)!.label}</span><input type="text" value={button.text} maxLength={TEMPLATE_LIMITS.button} onChange={(event) => changeButton(i, { text: event.target.value })} /></label>
              {button.type !== "QUICK_REPLY" && (
                <label className="field"><span>{button.type === "URL" ? "Link" : "Number"}</span><input type={button.type === "URL" ? "url" : "tel"} value={button.value} placeholder={button.type === "URL" ? "https://" : "+44"} onChange={(event) => changeButton(i, { value: event.target.value })} /></label>
              )}
              <button type="button" className="button" aria-label={`Remove the button ${button.text}`} onClick={() => change({ buttons: buttons.filter((_, j) => j !== i) })}><Trash2 size={18} aria-hidden="true" /></button>
            </div>
          ))}
          <div className="chips">
            {BUTTON_KINDS.map(({ type, label }) => (
              <button key={type} type="button" disabled={!canAdd(type)} onClick={() => change({ buttons: [...buttons, { type, text: "", value: "" }] })}><Plus size={16} aria-hidden="true" /> {label}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="result result-sticky">
        <div className="phone-screen phone-screen-short">
          <div className="bubble">
            {draft.header && <p><b>{fillIn(draft.header, () => samples.header ?? "")}</b></p>}
            <MessageText text={fillIn(draft.body, (number) => samples[number] ?? "")} />
            {draft.footer && <small>{draft.footer}</small>}
          </div>
          {buttons.map(({ type, text }, i) => {
            const { icon: Icon } = BUTTON_KINDS.find((kind) => kind.type === type)!;
            return <span key={i} className="bubble-button"><Icon size={16} aria-hidden="true" /> {text || "Button"}</span>;
          })}
        </div>
        <div role="status">
          {problems.length ? (
            <>
              <h2>Fix before you submit</h2>
              <ul className="problems">{problems.map((problem) => <li key={problem}>{problem}</li>)}</ul>
            </>
          ) : <p className="option-note">This follows Meta’s format rules. Its reviewers still decide.</p>}
        </div>
        <div className="button-row">
          <CopyButton text={templateJson(draft)} label="Copy as JSON" className="action action-primary" />
          <CopyButton text={[draft.header, draft.body, draft.footer].filter(Boolean).join("\n\n")} label="Copy text" />
        </div>
      </div>
    </div>
  );
}
