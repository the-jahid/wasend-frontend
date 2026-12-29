import Link from "next/link";
import { Note, PostPage, PostTable } from "@/components/blog/post-page";
import { blogPost } from "@/lib/blog";
import { postMetadata } from "@/lib/blog-metadata";
import { pricing, site, sources } from "@/lib/site";

const post = blogPost("easiest-way-to-make-a-whatsapp-ai-chatbot");
export const metadata = postMetadata(post);

export default function Page() {
  return (
    <PostPage
      post={post}
      heading="The easiest way to make a WhatsApp AI chatbot: 5 options compared"
      answer={`For a small business that wants AI to answer incoming messages, the easiest way is a no-code tool that links to your existing number, such as ${site.name}. You link the number with a code, describe your business in plain words and it starts answering, with no Meta API key, templates or code. If Meta Business Agent already appears in your WhatsApp Business app, that is just as easy and it’s official, but Meta only offers it to select businesses in limited countries. Choose a platform on the official WhatsApp Business API if you send campaigns or can’t risk your number.`}
      sections={[
        {
          id: "compare",
          title: "The five options side by side",
          content: (
            <>
              <p>We make {site.name}, which is the first option. We’ve listed its weak points along with everyone else’s, and linked the pages the facts come from.</p>
              <PostTable
                caption="Five ways to make a WhatsApp AI chatbot"
                head={["Option", "What you need", "Meta API key", "What it costs", "Best for"]}
                rows={[
                  [`1. Linked-device tool (${site.name})`, "Your phone and a description of your business", "No", `${pricing.freeReplies} AI replies free, then ${pricing.price} a month per agent`, "Answering customers on the number you already use"],
                  ["2. Meta Business Agent", "The WhatsApp Business app, and Meta offering it to you", "No", "Set by Meta", "Businesses that have it and want an official tool"],
                  ["3. WhatsApp API platform", "A business account with Meta and a number for the platform", "Handled during setup", "$50 to $79 a month for the entry plans we checked, plus Meta’s message fees", "Campaigns and larger teams"],
                  ["4. n8n or Make", "An automation account, a Meta app and an AI key", "Yes", "The tool, the AI and Meta’s message fees", "People who enjoy building workflows"],
                  ["5. Your own code", "A developer, a server and an AI key", "Yes, for the official route", "Developer time, hosting, AI and Meta’s message fees", "Products with unusual needs"],
                ]}
              />
            </>
          ),
        },
        {
          id: "linked-device",
          title: "1. A tool that links to your number",
          content: (
            <>
              <p>
                WhatsApp lets you connect up to four extra devices to your account. A linked-device chatbot is one of them, so there’s
                nothing to register with Meta. In {site.name} you type a pairing code or scan a QR code, write what the AI should know and test it
                from another phone. <Link href="/blog/whatsapp-ai-chatbot-without-meta-api-key">The full steps are in this guide</Link>.
              </p>
              <p><b>Good:</b> you keep your number and the app, there are no message fees, and the AI is included. It also takes orders, understands voice notes and calls you in when a customer needs a person.</p>
              <p><b>Not so good:</b> it isn’t approved by WhatsApp, which says it may ban accounts that link to unofficial apps. It also can’t send campaigns.</p>
            </>
          ),
        },
        {
          id: "meta-business-agent",
          title: "2. Meta’s own AI in WhatsApp Business",
          content: (
            <>
              <p>
                Open the WhatsApp Business app, tap Tools and look for “AI agent”. If it’s there, you can switch it on and it answers from your business
                profile, catalogue and website. This is Meta’s own feature, so it doesn’t count as an unofficial app.
              </p>
              <p><b>Good:</b> it’s official and built in, and it stops when you answer a customer yourself.</p>
              <p>
                <b>Not so good:</b> many businesses don’t have it yet, and it doesn’t support every language. <a href={sources.metaAgent}>Meta’s help page</a> also
                says that it collects the messages in those chats to improve its AI, and that turning it on disconnects your linked devices and may limit
                broadcast lists, greeting messages and away messages.
              </p>
            </>
          ),
        },
        {
          id: "api-platforms",
          title: "3. A platform on the official WhatsApp API",
          content: (
            <>
              <p>
                WATI, AiSensy, respond.io and similar platforms connect you to the WhatsApp Business API and add a shared inbox, campaigns and a chatbot. Prices we read on their own pages:
              </p>
              <PostTable
                caption="Prices of WhatsApp API platforms with AI"
                head={["Platform", "Plan", "AI included"]}
                rows={[
                  [<a key="w" href="https://www.wati.io/pricing/">WATI</a>, "Growth, $55 a month billed quarterly", "2,000 AI credits a month"],
                  [<a key="a" href="https://aisensy.com/pricing/usd">AiSensy</a>, "AI Agent Builder, $50 a month", "1,000 AI messages a month"],
                  [<a key="r" href="https://respond.io/pricing">respond.io</a>, "Starter, $79 a month billed yearly", "AI credits, depending on the plan"],
                ]}
              />
              <p>
                Meta’s fees come on top. Since 1 October 2026, <a href={sources.metaPricing}>Meta charges for ordinary replies too</a>, after the first 1,000 a month for each number.
              </p>
              <p><b>Good:</b> it’s the official connection, and you can message customers first with approved templates.</p>
              <p><b>Not so good:</b> there’s more to set up, templates need approval, and the bill has two or three parts.</p>
            </>
          ),
        },
        {
          id: "automation-tools",
          title: "4. n8n or Make with a ChatGPT key",
          content: (
            <>
              <p>
                This is what most “connect ChatGPT to WhatsApp” videos show. A workflow receives the message, sends it to an AI model and posts the answer back.
                n8n’s own WhatsApp connection asks for an access token and a business account ID, so <a href="https://docs.n8n.io/integrations/builtin/credentials/whatsapp/">you need a Meta developer account and a business portfolio</a> before you start.
              </p>
              <p><b>Good:</b> you can connect almost anything, and you choose the AI model.</p>
              <p>
                <b>Not so good:</b> you build the hard parts yourself. That means remembering earlier messages, waiting when someone sends three short ones in a
                row, handing over to a person, and noticing when the workflow has stopped.
              </p>
            </>
          ),
        },
        {
          id: "own-code",
          title: "5. Writing the code yourself",
          content: (
            <>
              <p>
                A developer can connect Meta’s Cloud API to any AI model. There are also free libraries that copy WhatsApp Web, but they’re as unofficial as any QR code tool, and
                keeping them running is your job.
              </p>
              <p><b>Good:</b> full control.</p>
              <p><b>Not so good:</b> the first working reply is the easy part. Servers, updates, voice notes, photos and an inbox for your team all come after it.</p>
            </>
          ),
        },
        {
          id: "how-to-choose",
          title: "How to choose in four questions",
          content: (
            <>
              <ol>
                <li><b>Do you need to message customers first, in bulk?</b> Then use an API platform. No linked-device tool should be used for that.</li>
                <li><b>Would a banned number stop your business?</b> Use Meta Business Agent or an API platform, or try a linked-device tool on a second number.</li>
                <li><b>Do you see “AI agent” under Tools in WhatsApp Business?</b> Try it. If its answers are good enough and it speaks your customers’ language, you may not need anything else.</li>
                <li><b>None of these?</b> Use a linked-device tool. It’s the least work for the most common job, which is answering people who write to you.</li>
              </ol>
              <Note>
                <p><b>Don’t run two at once.</b> If two AIs answer the same number, customers get two replies to every question. Switch one off before you test the other.</p>
              </Note>
            </>
          ),
        },
        {
          id: "easy-to-run",
          title: "Easy to start isn’t the same as easy to run",
          content: (
            <>
              <p>Whatever you pick, check how you would do these five things. You’ll do them far more often than the setup.</p>
              <ul>
                <li>Change a price, and see the new one in the next answer.</li>
                <li>Find the chat where the AI got something wrong.</li>
                <li>Take over one customer without stopping the AI for the rest.</li>
                <li>Find out that a customer is angry before they leave.</li>
                <li>See this month’s cost without a calculator.</li>
              </ul>
            </>
          ),
        },
      ]}
      faqs={[
        { q: "Can I make a WhatsApp AI chatbot without coding?", a: `Yes. Options 1, 2 and 3 on this page need no code. With ${site.name} you write instructions in plain language. n8n and Make don’t need much code either, but you have to understand how a workflow and an API fit together.` },
        { q: "How do I connect ChatGPT to WhatsApp Business?", a: `There’s no button for it in WhatsApp. You can connect an OpenAI key through n8n, Make or your own code, or use a tool with AI built in. ${site.name} includes the AI, so you don’t need a ChatGPT subscription or a key.` },
        { q: "Which option is best for a small business?", a: `If you mostly answer questions about prices, stock and opening hours, a linked-device tool such as ${site.name} is the least work, as long as you accept that it’s unofficial. If you send promotions or can’t risk the number, choose an official API platform.` },
        { q: "What is the cheapest WhatsApp AI chatbot?", a: `Your own code can be cheapest if your time is free. Among the ready-made tools on this page, ${site.name} is ${pricing.price} a month per agent with unlimited AI replies. The three API platforms in our table start at $50 to $79 a month, and Meta’s message fees are extra.` },
        { q: "Is Meta Business Agent the same as Meta AI?", a: "No. Meta AI is the assistant anyone can chat with in WhatsApp. Meta Business Agent answers customers for a business and is set up under Tools in the WhatsApp Business app." },
      ]}
      sources={[
        { label: "WhatsApp Help Center: About Meta Business Agent", href: sources.metaAgent },
        { label: "WhatsApp Help Center: About linked devices", href: "https://faq.whatsapp.com/378279804439436" },
        { label: "WhatsApp Help Center: About unofficial WhatsApp apps", href: sources.unofficialApps },
        { label: "Meta: Pricing on the WhatsApp Business Platform", href: sources.metaPricing },
        { label: "Meta: Get started with the WhatsApp Business Platform", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started" },
        { label: "n8n: WhatsApp Business Cloud credentials", href: "https://docs.n8n.io/integrations/builtin/credentials/whatsapp/" },
        { label: "WATI: Pricing", href: "https://www.wati.io/pricing/" },
        { label: "AiSensy: Pricing in USD", href: "https://aisensy.com/pricing/usd" },
        { label: "respond.io: Pricing", href: "https://respond.io/pricing" },
      ]}
      cta={{
        title: "Try the easy option first",
        text: `Link a number, describe your business and send it a question. The first ${pricing.freeReplies} AI replies are free, so you’ll know whether it suits you before you pay anything.`,
      }}
    />
  );
}
