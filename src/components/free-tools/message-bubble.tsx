import { Fragment } from "react";
import { readMessage, type Inline } from "@/lib/whatsapp-format";

function Words({ parts }: { parts: Inline[] }) {
  return parts.map((part, i) => {
    if (typeof part === "string") return <Fragment key={i}>{part}</Fragment>;
    if (part.as === "link") return <span key={i} className="bubble-link">{part.href}</span>;
    const Tag = ({ bold: "b", italic: "i", strike: "s", code: "code" } as const)[part.as];
    return <Tag key={i}><Words parts={part.children} /></Tag>;
  });
}

/** A message the way WhatsApp shows it, with its formatting signs applied. */
export function MessageText({ text }: { text: string }) {
  return readMessage(text).map((block, i) => {
    if (block.as === "mono") return <pre key={i}>{block.text}</pre>;
    const { as, marker, children } = block;
    if (as === "quote") return <blockquote key={i}><Words parts={children} /></blockquote>;
    return (
      <p key={i} data-list={as === "bullet" || as === "number"}>
        {as === "bullet" && <span aria-hidden="true">•</span>}
        {as === "number" && <span>{marker}</span>}
        <span>{children.length ? <Words parts={children} /> : "\u00a0"}</span>
      </p>
    );
  });
}
