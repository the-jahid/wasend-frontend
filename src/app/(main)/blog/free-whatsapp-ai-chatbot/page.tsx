import Link from "next/link";
import { Note, PostPage, PostTable } from "@/components/blog/post-page";
import { blogPost } from "@/lib/blog";
import { postMetadata } from "@/lib/blog-metadata";
import { pricing, site, sources } from "@/lib/site";

const post = blogPost("free-whatsapp-ai-chatbot");
export const metadata = postMetadata(post);

export default function Page() {
  return (
    <PostPage
      post={post}
      heading="Free WhatsApp AI chatbots: what you really get"
      answer={`Most free WhatsApp AI chatbots are either a short trial or a free plan that leaves out WhatsApp or the AI. Of the six tools we checked in December 2026, ${site.name} gives you ${pricing.freeReplies} AI replies on WhatsApp with every feature, no credit card and no end date in days, then costs ${pricing.price} a month per agent for unlimited AI replies. WATI and respond.io offer 7-day trials. Chatling’s free plan doesn’t include WhatsApp, and Landbot’s doesn’t include AI chats. On the official WhatsApp API, Meta also charges for replies after the first 1,000 a month.`}
      sections={[
        {
          id: "six-tools",
          title: "What six tools give you for free",
          content: (
            <>
              <p>We make {site.name}. For the other five we read their pricing pages on 29 December 2026 and wrote down what they say.</p>
              <PostTable
                caption="Free offers of six WhatsApp chatbot tools"
                head={["Tool", "What’s free", "What’s missing or limited", "Paid price"]}
                rows={[
                  [site.name, `The first ${pricing.freeReplies} AI replies, with every feature`, "Not an official WhatsApp connection. No campaigns", `${pricing.price} a month per agent, unlimited AI replies`],
                  [<a key="c" href="https://chatling.ai/pricing">Chatling</a>, "200 AI credits a month", "WhatsApp isn’t in the free plan", "From $25 a month with WhatsApp and 1,750 AI credits"],
                  [<a key="l" href="https://landbot.io/pricing">Landbot</a>, "100 chats a month", "No AI chats, and WhatsApp needs a higher plan", "WhatsApp plan: €160 a month billed yearly"],
                  [<a key="w" href="https://www.wati.io/pricing/">WATI</a>, "7-day trial", "Ends after a week", "From $55 a month billed quarterly, plus message fees"],
                  [<a key="r" href="https://respond.io/pricing">respond.io</a>, "7-day trial, no card", "Ends after a week. No broadcasts in the trial", "From $79 a month billed yearly, plus WhatsApp fees"],
                  [<a key="a" href="https://aisensy.com/pricing/usd">AiSensy</a>, "500 AI messages for testing", "WhatsApp credits are paid separately", "AI Agent Builder: $50 a month with 1,000 AI messages"],
                ]}
              />
            </>
          ),
        },
        {
          id: "kinds-of-free",
          title: "The four kinds of “free”",
          content: (
            <>
              <ul>
                <li><b>Free for some days.</b> The clock runs even if you’re busy and nobody writes. Start it only when your prices and FAQs are ready.</li>
                <li><b>Free for some replies.</b> Nothing is used until a customer gets an answer, so it suits a quiet business.</li>
                <li><b>Free plan with a part missing.</b> Check two words on the pricing page: “WhatsApp” and “AI”. Both have to be in the free column.</li>
                <li><b>Free software you run yourself.</b> The code costs nothing. You still pay for a server and for the AI model, and you fix it when it breaks.</li>
              </ul>
              <Note>
                <p>Be careful with sites that offer a “free chatbot” as an app download from outside the app stores, or that ask for the six-digit code WhatsApp sends by SMS. That code gives someone your whole account. Linking a device never needs it.</p>
              </Note>
            </>
          ),
        },
        {
          id: "how-long",
          title: "How long free replies last",
          content: (
            <>
              <p>Count the AI’s answers, not your customers. A chat about one product often takes about four answers: the price, the size, delivery and payment. With that as the example:</p>
              <PostTable
                caption="How many days free replies last"
                head={["Customers a day", "AI replies a day", `${pricing.freeReplies} replies last`, "1,000 replies last"]}
                rows={[
                  ["5", "20", "20 days", "50 days"],
                  ["15", "60", "6 to 7 days", "16 to 17 days"],
                  ["40", "160", "2 to 3 days", "About 6 days"],
                ]}
              />
              <p>
                In {site.name}, several short messages sent in a row get one answer together, so “Hi”, “is the blue one” and “still available?” use one reply, not three.
              </p>
            </>
          ),
        },
        {
          id: "meta-1000",
          title: "Meta’s 1,000 free replies, explained",
          content: (
            <>
              <p>
                If you read about 1,000 free WhatsApp messages a month, that’s Meta’s allowance for businesses on its official API. <a href={sources.metaPricing}>Meta’s pricing page</a> says:
              </p>
              <ul>
                <li>Each business phone number gets 1,000 free service messages a month. A service message is an ordinary reply, not a template.</li>
                <li>Unused ones don’t carry over to the next month.</li>
                <li>From the 1,001st, Meta charges for each one, at a price that depends on the customer’s country.</li>
                <li>Without a payment method on file, replies beyond the free ones aren’t delivered.</li>
              </ul>
              <p>
                It covers Meta’s fee only. The chatbot platform and the AI are separate, so a “free” API chatbot still has a bill. The allowance doesn’t apply to
                Meta’s own AI agent on the API either, which Meta says costs about 4 to 5 US cents a message.
              </p>
            </>
          ),
        },
        {
          id: "after-free",
          title: "What 3,000 replies a month cost once it isn’t free",
          content: (
            <>
              <p>That’s about 100 answers a day, which a busy small shop can reach.</p>
              <PostTable
                caption="Monthly cost of 3,000 AI replies"
                head={["Way to do it", "Plan", "Message fees"]}
                rows={[
                  [site.name, `${pricing.price}`, "None"],
                  ["API platform with AI", "$50 to $79 for the entry plans above, plus extra AI credits if you run out", "Meta’s fee for 2,000 of the replies"],
                  ["Meta’s own AI agent on the API", "Your platform’s plan, if you use one", "About $120 to $150"],
                ]}
              />
              <p>The last row is Meta’s 4 to 5 cents multiplied by 3,000. For the second row, look up your customers’ country in Meta’s rate card, because the fee differs a lot between countries.</p>
            </>
          ),
        },
        {
          id: "use-them-well",
          title: "Get the most out of your free replies",
          content: (
            <>
              <ol>
                <li><b>Write the instructions first.</b> An AI that knows nothing uses up replies saying it doesn’t know. <Link href="/blog/whatsapp-ai-chatbot-prompt">This template</Link> covers what most businesses need.</li>
                <li><b>Send your own test messages.</b> Ten to fifteen are enough to find the wrong prices and missing facts.</li>
                <li><b>Then let real customers in,</b> and read every chat for the first few days.</li>
                <li><b>Write down each question it couldn’t answer.</b> Add those answers and the next hundred replies will be better.</li>
                <li><b>Decide with a number.</b> How many chats ended well without you? If it’s most of them, you know what the paid plan is worth.</li>
              </ol>
            </>
          ),
        },
      ]}
      faqs={[
        { q: "Is there a completely free WhatsApp AI chatbot?", a: "Not among the six tools we checked, if you want AI, WhatsApp and no limit together. Free software exists for people who can run their own server, but the AI model behind it still charges for use." },
        { q: "How can I create a WhatsApp chatbot for free?", a: `Sign up for a tool that includes WhatsApp and AI in its free offer, link your number and describe your business. ${site.name} gives ${pricing.freeReplies} AI replies that way, without a credit card. If you only need fixed texts, the greeting and away messages in the WhatsApp Business app are free.` },
        { q: "What happens after the free replies are used up?", a: `In ${site.name} you can carry on for ${pricing.price} a month per agent, with unlimited AI replies. If you don’t, your WhatsApp number and chats stay yours and you answer customers yourself.` },
        { q: "Is the WhatsApp Business app’s AI free?", a: "Meta decides that, and it only offers Meta Business Agent to select businesses in limited countries. If you see AI agent under Tools in your app, the setup screens show the terms that apply to you." },
        { q: "Is a free WhatsApp chatbot safe?", a: "Free or paid makes no difference to WhatsApp’s rules. What matters is how it connects. Tools that link by QR code are unofficial, and WhatsApp says it may ban accounts that use them. Tools on the official API don’t carry that particular risk." },
      ]}
      sources={[
        { label: "Meta: Pricing on the WhatsApp Business Platform", href: sources.metaPricing },
        { label: "Chatling: Pricing", href: "https://chatling.ai/pricing" },
        { label: "Landbot: Pricing", href: "https://landbot.io/pricing" },
        { label: "WATI: Pricing", href: "https://www.wati.io/pricing/" },
        { label: "respond.io: Pricing", href: "https://respond.io/pricing" },
        { label: "AiSensy: Pricing in USD", href: "https://aisensy.com/pricing/usd" },
        { label: "WhatsApp Help Center: About Meta Business Agent", href: sources.metaAgent },
        { label: "WhatsApp Help Center: About unofficial WhatsApp apps", href: sources.unofficialApps },
      ]}
      cta={{
        title: `Use your ${pricing.freeReplies} free AI replies`,
        text: "They include WhatsApp, the AI and every feature, and they don’t run out after a week. You don’t need a credit card or an API key to start.",
      }}
    />
  );
}
