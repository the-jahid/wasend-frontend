import { encode } from "uqr";

export type QrOptions = {
  text: string;
  shape: "square" | "rounded" | "dots";
  colour: string;
  centre: "none" | "chat" | "logo";
  /** A data URL, so the finished file needs nothing else. */
  logo: string;
  caption: string;
};

const UNIT = 10;
/** Scanners need four empty squares round the code. */
const QUIET = 4;
/** How much of the width the middle picture takes. High error correction fills in what it hides. */
const CENTRE = 0.24;

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** One of the three big corner squares scanners look for. */
function corner(x: number, y: number, round: number) {
  const at = (inset: number) => `x="${(x + inset) * UNIT}" y="${(y + inset) * UNIT}"`;
  return `<rect ${at(0.5)} width="${6 * UNIT}" height="${6 * UNIT}" rx="${round * 2}" fill="none" stroke="currentColor" stroke-width="${UNIT}"/><rect ${at(2)} width="${3 * UNIT}" height="${3 * UNIT}" rx="${round}" fill="currentColor"/>`;
}

export function qrSvg({ text, shape, colour, centre, logo, caption }: QrOptions) {
  const picture = centre === "chat" || (centre === "logo" && logo);
  const { data, size } = encode(text, { ecc: picture ? "H" : "M", border: 0 });
  const hole = picture ? Math.ceil(size * CENTRE) + ((Math.ceil(size * CENTRE) + size) % 2) : 0;
  const from = (size - hole) / 2;
  const isCorner = (x: number, y: number) => (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
  const inHole = (x: number, y: number) => x >= from && x < from + hole && y >= from && y < from + hole;

  let path = "";
  data.forEach((row, y) => {
    row.forEach((dark, x) => {
      if (!dark || isCorner(x, y) || inHole(x, y)) return;
      const [left, top] = [x * UNIT, y * UNIT];
      // Every shape runs clockwise. Where two overlap, opposite directions would leave a hole.
      if (shape === "square") path += `M${left} ${top}h${UNIT}v${UNIT}h-${UNIT}z`;
      else {
        const radius = shape === "dots" ? 4.9 : 5;
        path += `M${left + 5 - radius} ${top + 5}a${radius} ${radius} 0 1 1 ${radius * 2} 0a${radius} ${radius} 0 1 1 -${radius * 2} 0`;
        // Neighbours are joined, so rounded codes read as shapes and not as loose dots.
        if (shape === "rounded") {
          if (row[x + 1] && !isCorner(x + 1, y) && !inHole(x + 1, y)) path += `M${left + 5} ${top}h${UNIT}v${UNIT}h-${UNIT}z`;
          if (data[y + 1]?.[x] && !isCorner(x, y + 1) && !inHole(x, y + 1)) path += `M${left} ${top + 5}h${UNIT}v${UNIT}h-${UNIT}z`;
        }
      }
    });
  });

  const round = shape === "square" ? 0 : 8;
  const margin = QUIET * UNIT;
  const inner = size * UNIT;
  const width = inner + margin * 2;
  const words = caption.trim();
  const letter = Math.min(width * 0.085, (inner * 1.7) / Math.max(1, words.length));
  const height = width + (words ? letter * 1.5 : 0);
  const start = from * UNIT;
  const span = hole * UNIT;
  const pad = span * 0.1;
  const middle = !picture ? "" : centre === "logo"
    ? `<image href="${escape(logo)}" x="${start + pad}" y="${start + pad}" width="${span - pad * 2}" height="${span - pad * 2}" preserveAspectRatio="xMidYMid meet"/>`
    // A plain speech bubble. WhatsApp's own logo is a trademark.
    : `<g transform="translate(${start + pad} ${start + pad}) scale(${(span - pad * 2) / 24})" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.2-1.3A10 10 0 1 0 12 2z"/><path d="M7.5 9.5h9M7.5 13.5h6" stroke="white" stroke-width="1.9" stroke-linecap="round"/></g>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" color="${colour}"><rect width="100%" height="100%" fill="white"/><g transform="translate(${margin} ${margin})"><path d="${path}" fill="currentColor"/>${corner(0, 0, round)}${corner(size - 7, 0, round)}${corner(0, size - 7, round)}${middle}</g>${words ? `<text x="${width / 2}" y="${width - margin * 0.35 + letter * 0.7}" text-anchor="middle" font-family="system-ui, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-weight="700" font-size="${letter}" fill="currentColor">${escape(words)}</text>` : ""}</svg>`;
  return { svg, width, height };
}

function luminance(colour: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const value = parseInt(colour.slice(i, i + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** From 1 (the same) to 21 (black on white). */
export const contrastWithWhite = (colour: string) => 1.05 / (luminance(colour) + 0.05);

/** Links WhatsApp makes for chats, groups, channels, communities and catalogues. */
export function isWhatsAppLink(text: string) {
  try {
    const { protocol, hostname } = new URL(text);
    return protocol === "https:" && /^(?:wa\.me|(?:[a-z]+\.)?whatsapp\.com)$/i.test(hostname);
  } catch {
    return false;
  }
}
