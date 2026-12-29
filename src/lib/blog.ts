/**
 * The guides at /blog. The blog page, the sitemap, llms.txt, the footer, the social
 * images and each page's metadata all read from this list, so a new post needs an
 * entry here and a page in app/(main)/blog.
 *
 * The owner's other sites have posts on nearby subjects. Don't copy sentences from
 * them: search engines tend to show only one copy of the same text.
 */
export type BlogPost = {
  slug: string;
  /** Short name, for links and breadcrumbs. */
  name: string;
  /** The search result title. " | Wasend" is added after it. */
  title: string;
  /** The search result description. */
  description: string;
  /** One line under the name in lists. */
  summary: string;
  keywords: readonly string[];
  published: string;
  /** Change it only when the text has really been checked again. */
  updated: string;
};

export const blogPosts = [
  {
    slug: "whatsapp-ai-chatbot-without-meta-api-key",
    name: "Make a WhatsApp AI chatbot without a Meta API key",
    title: "WhatsApp AI Chatbot Without a Meta API Key: How To",
    description: "Make a WhatsApp AI chatbot without a Meta API key, code or business verification. Link your number, describe your business and test it, step by step.",
    summary: "Link the number you already use, describe your business and test it, step by step.",
    keywords: ["whatsapp ai chatbot without meta api key", "whatsapp chatbot without api", "how to make whatsapp ai chatbot", "how to create whatsapp chatbot", "whatsapp bot without business api"],
    published: "2026-12-29",
    updated: "2026-12-29",
  },
  {
    slug: "easiest-way-to-make-a-whatsapp-ai-chatbot",
    name: "The easiest way to make a WhatsApp AI chatbot",
    title: "Easiest Way to Make a WhatsApp AI Chatbot: 5 Options",
    description: "Five ways to put AI on WhatsApp, from a QR code to writing your own code. See what each one needs, what it costs and which is easiest for a small business.",
    summary: "Five ways to put AI on WhatsApp, with what each one needs and costs.",
    keywords: ["easiest way to make whatsapp chatbot", "whatsapp ai chatbot builder", "how to add ai to whatsapp business", "how to connect chatgpt to whatsapp business", "whatsapp chatbot for small business"],
    published: "2026-12-29",
    updated: "2026-12-29",
  },
  {
    slug: "free-whatsapp-ai-chatbot",
    name: "Free WhatsApp AI chatbots: what you really get",
    title: "Free WhatsApp AI Chatbot: What You Really Get",
    description: "What “free” means on six WhatsApp AI chatbot tools, how long 400 or 1,000 free replies last, and what you pay afterwards. Prices checked in December 2026.",
    summary: "What “free” means on six tools, how long it lasts and what you pay after it.",
    keywords: ["free whatsapp ai chatbot", "how to create whatsapp chatbot free", "whatsapp business ai chatbot free", "whatsapp ai agent free", "whatsapp ai chatbot price"],
    published: "2026-12-29",
    updated: "2026-12-29",
  },
  {
    slug: "can-whatsapp-ban-your-number-for-using-a-chatbot",
    name: "Can WhatsApp ban your number for using a chatbot?",
    title: "Can WhatsApp Ban Your Number for Using a Chatbot?",
    description: "Yes, it can. What WhatsApp’s own pages say about chatbots and unofficial apps, how to lower the risk, and what to do if your number is banned.",
    summary: "What WhatsApp’s rules say, how to lower the risk and what to do after a ban.",
    keywords: ["can whatsapp ban your number", "whatsapp chatbot ban", "is whatsapp chatbot safe", "whatsapp ai chatbot policy", "whatsapp unofficial api ban"],
    published: "2026-12-29",
    updated: "2026-12-29",
  },
  {
    slug: "whatsapp-ai-chatbot-prompt",
    name: "A WhatsApp AI chatbot prompt you can copy",
    title: "WhatsApp AI Chatbot Prompt: A Template to Copy",
    description: "Copy a prompt template for a WhatsApp AI chatbot, see it filled in for a real kind of business, and send 12 test messages before customers do.",
    summary: "A template to fill in, a finished example and 12 messages to test it with.",
    keywords: ["whatsapp ai chatbot prompt", "whatsapp ai agent prompt", "how to train whatsapp ai chatbot", "ai chatbot prompt for business", "whatsapp chatbot instructions"],
    published: "2026-12-29",
    updated: "2026-12-29",
  },
] as const satisfies readonly BlogPost[];

export type BlogSlug = (typeof blogPosts)[number]["slug"];

export const blogPath = ({ slug }: { slug: string }) => `/blog/${slug}`;

export function blogPost(slug: BlogSlug): BlogPost {
  return blogPosts.find((post) => post.slug === slug)!;
}

/** For the sitemap and the blog page. */
export const blogUpdated: string = blogPosts.map((post) => post.updated).sort().at(-1)!;

export const blogHub = {
  title: "WhatsApp AI Chatbot Guides for Small Businesses",
  description: "Plain guides to WhatsApp AI chatbots: how to make one without the API, what it costs, what WhatsApp’s rules say and what to tell the AI.",
} as const;

export const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
