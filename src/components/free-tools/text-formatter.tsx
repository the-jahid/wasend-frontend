"use client";

import { Bold, Code, Italic, List, ListOrdered, SquareCode, Strikethrough, TextQuote, type LucideIcon } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { fromMarkdown } from "@/lib/whatsapp-format";
import { MessageText } from "./message-bubble";
import { CopyButton } from "./ui";

type Style = { label: string; icon: LucideIcon; key?: string } & ({ around: string } | { before: (line: number) => string });

const STYLES: Style[] = [
  { label: "Bold", icon: Bold, key: "b", around: "*" },
  { label: "Italic", icon: Italic, key: "i", around: "_" },
  { label: "Crossed out", icon: Strikethrough, around: "~" },
  { label: "Code", icon: Code, around: "`" },
  { label: "Monospace", icon: SquareCode, around: "```" },
  { label: "Bullet list", icon: List, before: () => "- " },
  { label: "Numbered list", icon: ListOrdered, before: (line) => `${line + 1}. ` },
  { label: "Quote", icon: TextQuote, before: () => "> " },
];
const EXAMPLE = "*Weekend offer* 🎉\n\nAll lamps are _20% off_ until Sunday:\n- Table lamp ~$40~ *$32*\n- Floor lamp ~$90~ *$72*\n\n> Free delivery over $50\n\nReply with the one you like.";
const LOOKS_LIKE_MARKDOWN = /\*\*\S|^#{1,6} |\]\(https?:|^\|.+\|$/m;

export function TextFormatter() {
  const [text, setText] = useState(EXAMPLE);
  const area = useRef<HTMLTextAreaElement>(null);

  function apply(style: Style) {
    const box = area.current;
    if (!box) return;
    let { selectionStart: start, selectionEnd: end } = box;
    let inserted: string;
    let select: [number, number];
    if ("around" in style) {
      const { around } = style;
      // A space next to the sign would stop WhatsApp from reading it, so spaces stay outside.
      while (start < end && /\s/.test(text[start])) start++;
      while (end > start && /\s/.test(text[end - 1])) end--;
      const chosen = text.slice(start, end);
      // Each line needs its own signs, except in monospace, which spans lines.
      inserted = around === "```" || !chosen.includes("\n")
        ? `${around}${chosen}${around}`
        : chosen.split("\n").map((line) => (line.trim() ? line.replace(/^(\s*)(.*?)(\s*)$/, `$1${around}$2${around}$3`) : line)).join("\n");
      select = chosen ? [start, start + inserted.length] : [start + around.length, start + around.length];
    } else {
      start = text.lastIndexOf("\n", start - 1) + 1;
      const lineEnd = text.indexOf("\n", end);
      end = lineEnd < 0 ? text.length : lineEnd;
      let count = 0;
      inserted = text.slice(start, end).split("\n").map((line) => {
        const bare = line.replace(/^(?:[-*>]|\d{1,2}\.) /, "");
        return bare.trim() || start === end ? style.before(count++) + bare : line;
      }).join("\n");
      select = [start + inserted.length, start + inserted.length];
    }
    box.focus();
    box.setSelectionRange(start, end);
    // Typed in through the browser, so Ctrl+Z takes it back.
    if (!document.execCommand("insertText", false, inserted)) setText(text.slice(0, start) + inserted + text.slice(end));
    requestAnimationFrame(() => box.setSelectionRange(...select));
  }

  function onKey(event: KeyboardEvent) {
    if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
    const style = STYLES.find(({ key }) => key === event.key.toLowerCase());
    if (!style) return;
    event.preventDefault();
    apply(style);
  }

  return (
    <div className="split split-even">
      <div className="options">
        <div>
          <div className="toolbar" role="group" aria-label="Formatting">
            {STYLES.map((style) => (
              <button key={style.label} type="button" title={style.label} aria-label={style.label} onClick={() => apply(style)}><style.icon size={19} aria-hidden="true" /></button>
            ))}
          </div>
          <label className="field field-joined">
            <span className="sr-only">Your message</span>
            <textarea ref={area} rows={12} value={text} onChange={(event) => setText(event.target.value)} onKeyDown={onKey} />
          </label>
        </div>
        {LOOKS_LIKE_MARKDOWN.test(text) && (
          <div className="finder-number" role="status">
            <p>This looks like it came from ChatGPT or another AI. WhatsApp uses other signs.</p>
            <button type="button" className="button" onClick={() => setText(fromMarkdown(text))}>Convert it</button>
          </div>
        )}
        <div className="button-row">
          <CopyButton text={text} label="Copy text" className="action action-primary" />
          <button type="button" className="button" onClick={() => { setText(""); area.current?.focus(); }}>Clear</button>
        </div>
      </div>
      <div className="phone-screen">
        <h2 className="sr-only">Preview</h2>
        {text.trim() ? <div className="bubble"><MessageText text={text} /></div> : <p className="option-note">Your message shows here the way WhatsApp will display it.</p>}
      </div>
    </div>
  );
}
