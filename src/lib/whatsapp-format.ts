/** WhatsApp's formatting signs: faq.whatsapp.com/539178204879377 */
export type Inline = string | { as: "bold" | "italic" | "strike" | "code"; children: Inline[] } | { as: "link"; href: string };
export type Block = { as: "text" | "quote" | "bullet" | "number"; marker?: string; children: Inline[] } | { as: "mono"; text: string };

const SIGNS = { "*": "bold", _: "italic", "~": "strike" } as const;
/** A sign only counts at the edge of a word, with no space on the inside. */
const INLINE = /`([^`\n]+)`|(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)\]}’”*_~])|(?<![\p{L}\p{N}*])\*(?![\s*])([^*\n]*[^\s*])\*(?![\p{L}\p{N}*])|(?<![\p{L}\p{N}_])_(?![\s_])([^_\n]*[^\s_])_(?![\p{L}\p{N}_])|(?<![\p{L}\p{N}~])~(?![\s~])([^~\n]*[^\s~])~(?![\p{L}\p{N}~])/gu;

function inline(text: string): Inline[] {
  const parts: Inline[] = [];
  let end = 0;
  for (const match of text.matchAll(INLINE)) {
    const [whole, code, link, bold, italic, strike] = match;
    if (match.index > end) parts.push(text.slice(end, match.index));
    if (code) parts.push({ as: "code", children: [code] });
    else if (link) parts.push({ as: "link", href: link });
    else parts.push({ as: SIGNS[whole[0] as keyof typeof SIGNS], children: inline(bold ?? italic ?? strike) });
    end = match.index + whole.length;
  }
  if (end < text.length) parts.push(text.slice(end));
  return parts;
}

/** What a message looks like once it's sent. */
export function readMessage(text: string): Block[] {
  return text.split(/(```[\s\S]+?```)/).flatMap((part, i): Block[] => {
    if (i % 2) return [{ as: "mono", text: part.slice(3, -3).replace(/^\n|\n$/g, "") }];
    if (!part) return [];
    // The line break next to a monospace block belongs to the block.
    const lines = part.replace(i ? /^\n/ : /^$/, "").replace(/\n$/, "").split("\n");
    return lines.map((line): Block => {
      const special = /^(?:(>) |([*-]) |(\d{1,2}\.) )(.+)$/.exec(line);
      if (!special) return { as: "text", children: inline(line) };
      const [, quote, bullet, number, rest] = special;
      return { as: quote ? "quote" : bullet ? "bullet" : "number", marker: number, children: inline(rest) };
    });
  });
}

/** Turns Markdown, which ChatGPT and other assistants write, into signs WhatsApp understands. */
export function fromMarkdown(markdown: string) {
  const code: string[] = [];
  // Code is put aside first, so nothing inside it changes. The marks are characters no keyboard types.
  const keep = (text: string) => `\ue000${code.push(text) - 1}\ue001`;
  return markdown
    .replace(/\r\n/g, "\n")
    .replace(/```[^\n`]*\n([\s\S]*?)\n?```/g, (_, body: string) => keep(`\`\`\`${body}\`\`\``))
    .replace(/`[^`\n]+`/g, keep)
    .replace(/^[ \t]*(?:[-*_][ \t]*){3,}$/gm, "")
    .replace(/^[ \t]*\|?[ \t]*:?-{2,}:?[ \t]*(?:\|[ \t]*:?-{2,}:?[ \t]*)*\|?[ \t]*\n?/gm, "")
    .replace(/^[ \t]*\|(.+)\|[ \t]*$/gm, (_, row: string) => row.split("|").map((cell) => cell.trim()).join(" | "))
    .replace(/!?\[([^\]\n]*)\]\((\S+?)(?:\s+"[^"]*")?\)/g, (_, label: string, url: string) => (!label || label === url ? url : `${label}: ${url}`))
    .replace(/^([ \t]*)[*+-][ \t]+/gm, "$1- ")
    .replace(/^#{1,6}[ \t]+(.+?)[ \t]*#*$/gm, (_, title: string) => `**${title.replace(/\*\*|__/g, "")}**`)
    .replace(/\*\*\*(\S(?:[^\n]*?\S)?)\*\*\*/g, "\ue002_$1_\ue002")
    .replace(/\*\*(\S(?:[^\n]*?\S)?)\*\*|(?<!\w)__(\S(?:[^\n]*?\S)?)__(?!\w)/g, (_, a?: string, b?: string) => `\ue002${a ?? b}\ue002`)
    .replace(/(?<![\w*])\*(?![\s*])([^*\n]*[^\s*])\*(?![\w*])/g, "_$1_")
    .replace(/~~(\S(?:[^\n]*?\S)?)~~/g, "~$1~")
    .replace(/\ue002/g, "*")
    .replace(/\\([\\`*_{}[\]()#+\-.!>~|])/g, "$1")
    .replace(/\ue000(\d+)\ue001/g, (_, index: string) => code[Number(index)])
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
