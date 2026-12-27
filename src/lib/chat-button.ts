import { contrastWithWhite } from "./qr";

export type ButtonOptions = { link: string; label: string; look: "text" | "icon"; side: "right" | "left"; colour: string };

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** One link with its styles inside, so it works in any site builder and can't clash with the site's own CSS. */
export function buttonHtml({ link, label, look, side, colour }: ButtonOptions) {
  const words = escape(label.trim() || "Chat with us");
  const text = contrastWithWhite(colour) >= 3 ? "#ffffff" : "#111111";
  const icon = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 10h7M8.5 13.5h4.5"/></svg>`;
  const style = [
    "position:fixed",
    `${side}:20px`,
    "bottom:20px",
    "z-index:9999",
    "display:inline-flex",
    "align-items:center",
    "justify-content:center",
    "gap:10px",
    look === "icon" ? "width:60px" : "padding:0 22px 0 18px",
    look === "icon" ? "height:60px" : "height:54px",
    "box-sizing:border-box",
    "border-radius:30px",
    `background:${colour}`,
    `color:${text}`,
    "font:600 16px/1 system-ui,sans-serif",
    "text-decoration:none",
    "box-shadow:0 6px 20px rgba(0,0,0,.25)",
  ].join(";");
  return `<!-- WhatsApp chat button -->\n<a href="${escape(link)}" target="_blank" rel="noopener"${look === "icon" ? ` aria-label="${words}"` : ""} style="${style}">\n  ${icon}${look === "icon" ? "" : `\n  ${words}`}\n</a>`;
}
