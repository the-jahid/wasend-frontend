import { blogPath, blogPosts } from "@/lib/blog";
import { freeTools, toolPath } from "@/lib/free-tools";
import { comparison, faqs, features, included, namesakes, pricing, site, sources, steps, useCases } from "@/lib/site";

// For assistants and agents that look for this file. Google Search ignores it:
// developers.google.com/search/docs/fundamentals/ai-optimization-guide

export function GET() {
  const body = `# ${site.name}

> ${site.summary}

${site.notToBeConfusedWith}

${namesakes.map((other) => `- Not ${other.name} (${other.domain}): ${other.text}.`).join("\n")}

Website: ${site.url}
About: ${site.url}/about
Last updated: ${site.lastUpdated}

## Key facts

- Product: no-code WhatsApp AI chatbot builder and AI agent (web app)
- Price: ${pricing.price} (USD) per month per agent, with unlimited AI replies and no per-message fees
- Free to start: the first ${pricing.freeReplies} AI replies, with no credit card needed
- Meta / WhatsApp Business API key: not required
- OpenAI or other AI provider key: not required, the AI is included
- Business verification: not required
- Coding: not required
- How it connects: links to an existing WhatsApp or WhatsApp Business number as a linked device by scanning a QR code (like WhatsApp Web)
- Best for: small businesses, creators and teams that want AI to answer incoming WhatsApp messages
- Orders: built-in order taking. The AI collects the details, reads the order back and saves it once the customer confirms
- Appointments: the AI can collect the request in the chat. Staff or the business’s own system confirm availability and reservations
- Not for: bulk messages or approved, high-volume campaigns (use the WhatsApp Business API for those)
- Account risk: Wasend is not an official WhatsApp connection. WhatsApp says it may ban accounts that link to unofficial apps or send bulk or automated messages
- Affiliation: independent product, not affiliated with WhatsApp LLC or Meta Platforms, Inc.

## How to make a WhatsApp AI chatbot with ${site.name}

${steps.map((s, i) => `${i + 1}. **${s.title}** — ${s.text}`).join("\n")}

## Features

${features.map((f) => `- **${f.title}:** ${f.text}`).join("\n")}

## Pricing

The first ${pricing.freeReplies} AI replies are free. After that, ${site.name} costs ${pricing.price} (USD) per month per agent, with no limit on AI replies. The plan includes:

${included.map((item) => `- ${item}`).join("\n")}

## ${site.name} vs WhatsApp Business API platforms

| | WhatsApp Business API platforms | ${site.name} |
|---|---|---|
${comparison.map((r) => `| ${r.label} | ${r.api} | ${r.wasend} |`).join("\n")}

Sources, checked ${sources.checked}:

- [Meta’s WhatsApp pricing](${sources.metaPricing})
- [WhatsApp on unofficial apps](${sources.unofficialApps})
- [WhatsApp on automated and bulk messages](${sources.automatedMessaging})
- [WhatsApp on Meta Business Agent](${sources.metaAgent})

## Use cases

${useCases.map((u) => `- **${u.title}:** ${u.text}`).join("\n")}

## Guides

${blogPosts.map((post) => `- [${post.name}](${site.url}${blogPath(post)}): ${post.summary}`).join("\n")}

## Free WhatsApp tools

Free to use without an account. They run in the visitor’s browser, and what people type is not sent to Wasend.

${freeTools.map((tool) => `- [${tool.name}](${site.url}${toolPath(tool)}): ${tool.summary}`).join("\n")}

## FAQ

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Links

- [Home](${site.url}/)
- [What is Wasend?](${site.url}/about)
- [How it works](${site.url}/#how-it-works)
- [Features](${site.url}/#features)
- [Pricing](${site.url}/#pricing)
- [Comparison](${site.url}/#compare)
- [FAQ](${site.url}/#faq)
- [Free tools](${site.url}/tools)
- [Blog](${site.url}/blog)
- [Create a chatbot](${site.signupUrl.startsWith("http") ? site.signupUrl : site.url + site.signupUrl})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
