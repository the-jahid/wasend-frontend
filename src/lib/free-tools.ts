/**
 * The free tools at /tools. The hub, the sitemap, llms.txt, the footer, the social
 * images and each page's metadata all read from this list, so a new tool needs an
 * entry here, an icon in tool-icon.tsx and a page in app/(main)/tools.
 *
 * All of them are small jobs around WhatsApp itself: links, numbers and messages.
 * The owner has some of the same tools on another site, so the texts here must
 * stay different from the ones there.
 */
export const toolGroups = [
  { id: "links", title: "Links and chats", text: "Help people reach you on WhatsApp, or reach someone yourself." },
  { id: "numbers", title: "Phone numbers", text: "Write a number the way WhatsApp needs it." },
  { id: "messages", title: "Messages and names", text: "Words that are ready to copy into WhatsApp." },
] as const;

export type FreeTool = {
  slug: string;
  /** Short name, for links and breadcrumbs. */
  name: string;
  /** The search result title. " | Wasend" is added after it. */
  title: string;
  /** The search result description. */
  description: string;
  /** One line under the name in lists. */
  summary: string;
  group: (typeof toolGroups)[number]["id"];
  /** schema.org applicationCategory */
  category: "UtilitiesApplication" | "BusinessApplication";
  keywords: readonly string[];
  updated: string;
};

export const freeTools = [
  {
    slug: "whatsapp-link-generator",
    name: "WhatsApp link generator",
    title: "WhatsApp Link Generator With a Ready Message",
    description: "Make a wa.me link that opens a WhatsApp chat with your number, with a first message already typed. Copy it for Instagram, Google or your website. Free.",
    summary: "Make a wa.me link to your number, with a first message already typed.",
    group: "links",
    category: "UtilitiesApplication",
    keywords: ["whatsapp link generator", "whatsapp link generator with message", "wa.me link generator", "create whatsapp link", "whatsapp link for instagram"],
    updated: "2026-12-27",
  },
  {
    slug: "whatsapp-qr-code-generator",
    name: "WhatsApp QR code generator",
    title: "WhatsApp QR Code Generator With Logo, Free",
    description: "Create a WhatsApp QR code for your number, group or channel. Add your logo, colour and a caption, then download a PNG or SVG to print. It never expires.",
    summary: "Make a code for your number, group or channel, with your logo and colour.",
    group: "links",
    category: "UtilitiesApplication",
    keywords: ["whatsapp qr code generator", "whatsapp qr code generator with logo", "whatsapp qr code generator free", "whatsapp group qr code", "whatsapp business qr code generator"],
    updated: "2026-12-27",
  },
  {
    slug: "send-whatsapp-without-saving-number",
    name: "Send without saving the number",
    title: "Send WhatsApp Message Without Saving Number",
    description: "Open a WhatsApp chat with any number without adding it to your contacts. Type or paste the number, add a message, and tap Open chat. No app to install.",
    summary: "Open a chat with any number, without adding it to your contacts.",
    group: "links",
    category: "UtilitiesApplication",
    keywords: ["send whatsapp message without saving number", "whatsapp direct message", "whatsapp without saving contact", "whatsapp direct chat", "open whatsapp chat with number"],
    updated: "2026-12-27",
  },
  {
    slug: "whatsapp-button-generator",
    name: "WhatsApp button generator",
    title: "WhatsApp Button Generator for Any Website",
    description: "Build a floating WhatsApp chat button for your website and copy the HTML. Choose the colour, corner and words. No plugin, no script, no sign-up.",
    summary: "Build a floating chat button for your website and copy the HTML.",
    group: "links",
    category: "UtilitiesApplication",
    keywords: ["whatsapp button generator", "whatsapp button for website html", "whatsapp floating button for website", "whatsapp chat button code", "whatsapp widget generator"],
    updated: "2026-12-27",
  },
  {
    slug: "whatsapp-country-code-finder",
    name: "WhatsApp country code finder",
    title: "WhatsApp Country Code Finder and Full List",
    description: "Find the WhatsApp country code for any country, or see which country a number is from. Includes how to write the number, and a list of every code.",
    summary: "Find any country’s code, or see where a number is from.",
    group: "numbers",
    category: "UtilitiesApplication",
    keywords: ["whatsapp country code", "whatsapp country code list", "whatsapp country code finder", "whatsapp number country check", "whatsapp international number format"],
    updated: "2026-12-27",
  },
  {
    slug: "whatsapp-number-validator",
    name: "WhatsApp number validator",
    title: "WhatsApp Number Validator: Check a List Free",
    description: "Paste one phone number or a whole list. See which are written correctly for WhatsApp, fix the country codes, remove repeats, and copy or download the result.",
    summary: "Check and clean a list of numbers, and remove the repeats.",
    group: "numbers",
    category: "UtilitiesApplication",
    keywords: ["whatsapp number validator", "whatsapp number validator free", "whatsapp number validator bulk", "whatsapp number format checker", "phone number formatter whatsapp"],
    updated: "2026-12-27",
  },
  {
    slug: "whatsapp-text-formatter",
    name: "WhatsApp text formatter",
    title: "WhatsApp Text Formatter: Bold, Lists, Quotes",
    description: "Format WhatsApp text with buttons for bold, italic, lists and quotes, and see how it will look. Also converts text from ChatGPT, so the ** signs disappear.",
    summary: "Add bold, lists and quotes with a preview, or fix text from ChatGPT.",
    group: "messages",
    category: "UtilitiesApplication",
    keywords: ["whatsapp text formatter", "whatsapp text formatting", "whatsapp bold text", "whatsapp markdown converter", "chatgpt to whatsapp formatting"],
    updated: "2026-12-27",
  },
  {
    slug: "whatsapp-greeting-message-generator",
    name: "WhatsApp greeting message generator",
    title: "WhatsApp Greeting Message Generator, Samples",
    description: "Write a WhatsApp Business greeting, away or holiday message, or a set of quick replies. Add your business name and hours, pick a tone, and copy the result.",
    summary: "Greeting, away and holiday messages, and quick replies for a business.",
    group: "messages",
    category: "BusinessApplication",
    keywords: ["whatsapp greeting message generator", "whatsapp greeting message for business", "whatsapp away message", "whatsapp auto reply message sample", "whatsapp quick reply message sample"],
    updated: "2026-12-27",
  },
  {
    slug: "whatsapp-message-template-generator",
    name: "WhatsApp template generator",
    title: "WhatsApp Message Template Generator (JSON)",
    description: "Build a WhatsApp message template with a header, variables and buttons. See it as a chat, check it against Meta’s format rules, and copy the text or JSON.",
    summary: "Build an API message template and check it against Meta’s rules.",
    group: "messages",
    category: "BusinessApplication",
    keywords: ["whatsapp message template generator", "whatsapp template generator", "whatsapp template builder", "whatsapp message template for business", "whatsapp message template api"],
    updated: "2026-12-27",
  },
  {
    slug: "whatsapp-group-name-generator",
    name: "WhatsApp group name generator",
    title: "WhatsApp Group Name Generator: 200+ Ideas",
    description: "Find a WhatsApp group name for friends, family, cousins, work, school or customers. Add your own word or an emoji, and copy the one you like.",
    summary: "Names for friends, family, work and more, with your own word in them.",
    group: "messages",
    category: "UtilitiesApplication",
    keywords: ["whatsapp group name generator", "whatsapp group name ideas", "whatsapp group names for friends", "whatsapp group name for family", "whatsapp group name for cousins"],
    updated: "2026-12-27",
  },
] as const satisfies readonly FreeTool[];

export type FreeToolSlug = (typeof freeTools)[number]["slug"];

export function freeTool(slug: FreeToolSlug): FreeTool {
  return freeTools.find((tool) => tool.slug === slug)!;
}

export const toolPath = (tool: Pick<FreeTool, "slug">) => `/tools/${tool.slug}`;

export const toolsHub = {
  title: "Free WhatsApp Tools Online: No App, No Sign-Up",
  description: `${freeTools.length} free WhatsApp tools: link and QR code generator, chat without saving a number, website button, country codes, number checker, text formatter and more.`,
} as const;
