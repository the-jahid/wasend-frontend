import Link from "next/link";
import { Note, PostPage, PostTable, Steps } from "@/components/blog/post-page";
import { blogPost } from "@/lib/blog";
import { postMetadata } from "@/lib/blog-metadata";
import { pricing, site, sources } from "@/lib/site";

const post = blogPost("can-whatsapp-ban-your-number-for-using-a-chatbot");
export const metadata = postMetadata(post);

export default function Page() {
  return (
    <PostPage
      post={post}
      heading="Can WhatsApp ban your number for using a chatbot?"
      answer={`Yes. WhatsApp says it may ban an account, for a time or for good, if it links to an unofficial app, and that automated and bulk messaging breaks its terms. That applies to chatbots that connect by QR code or pairing code, including ${site.name}. Chatbots on the official WhatsApp Business API don’t carry that risk, though they have message rules of their own. You can lower the risk by answering only people who write first, never sending bulk messages and using a second number, but you can’t remove it.`}
      sections={[
        {
          id: "what-whatsapp-says",
          title: "What WhatsApp actually says",
          content: (
            <>
              <p>We make a chatbot that links by code, so don’t take our word for it. Here is each rule in short, with a link to the WhatsApp page we read it on:</p>
              <PostTable
                caption="What WhatsApp’s help pages say about bans"
                head={["Subject", "What WhatsApp says"]}
                rows={[
                  [<a key="l" href="https://faq.whatsapp.com/378279804439436">Linking to unofficial apps</a>, "Linking your account to one can get it banned, for a time or for good. That holds even if the link was in the past."],
                  [<a key="a" href={sources.automatedMessaging}>Automated messages</a>, "WhatsApp isn’t meant for bulk or automated messaging, and both break its terms. It bans accounts for this and may take legal action over abuse."],
                  [<a key="b" href="https://faq.whatsapp.com/465883178708358">Why accounts are banned</a>, "For breaking the terms. Its examples are spam, scams and putting other users’ safety at risk."],
                  [<a key="m" href={sources.automatedMessaging}>Getting a lot of messages</a>, "This doesn’t get you banned, for example when a post or advert brings many people to your chat."],
                ]}
              />
              <p>So a busy inbox is fine. The risk comes from how your account is connected and what it sends.</p>
            </>
          ),
        },
        {
          id: "official-or-not",
          title: "Which chatbots are official and which aren’t",
          content: (
            <PostTable
              caption="Official and unofficial WhatsApp chatbots"
              head={["How it connects", "Official?", "Examples"]}
              rows={[
                ["The WhatsApp Business API", "Yes", "WATI, AiSensy, respond.io"],
                ["Built into the WhatsApp Business app", "Yes", "Meta Business Agent, greeting and away messages"],
                ["WhatsApp’s own Agents feature", "Yes, but only in limited countries so far", "Third-party agents that WhatsApp lets you add from inside the app"],
                ["Linked device, by QR code or pairing code", "No", `${site.name} and other tools that work without the API`],
                ["Changed versions of WhatsApp", "No", "GB WhatsApp, FM WhatsApp"],
              ]}
            />
          ),
        },
        {
          id: "ai-chatbot-ban",
          title: "Did Meta ban AI chatbots in 2026?",
          content: (
            <>
              <p>
                Not the kind that answers customers for a business. The change people write about is in the <a href="https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform">terms of the WhatsApp Business Platform</a>, Meta’s official API. It
                stops AI companies from offering a general assistant, such as ChatGPT, through that API when the AI is the main product. Exceptions apply in some countries.
              </p>
              <p>
                Meta’s own <a href={sources.metaPricing}>pricing documentation</a> describes businesses using third-party AI to answer customers as a normal case. That rule is about the
                official API, though. For a linked-device chatbot, the rules in the table above are the ones that matter.
              </p>
            </>
          ),
        },
        {
          id: "lower-the-risk",
          title: "9 habits that lower the risk",
          content: (
            <>
              <p>WhatsApp doesn’t publish a list of what triggers a ban. These habits follow from its rules, and none of them is a guarantee.</p>
              <ol>
                <li><b>Use a second number first.</b> Test there before you decide anything about your main one.</li>
                <li><b>Only answer people who write to you.</b> Don’t let software start chats with strangers.</li>
                <li><b>Never send bulk messages.</b> Not even once, and not even to old customers.</li>
                <li><b>Go easy on follow-ups.</b> One polite message in a chat the customer started is enough. In {site.name} you can run a preview and read each draft before anything is sent.</li>
                <li><b>Say it’s an AI.</b> People who feel tricked report chats.</li>
                <li><b>Offer a person early.</b> Set the AI to call you in when someone is upset or asks for a human.</li>
                <li><b>Stop when asked.</b> If a customer doesn’t want automatic answers, turn the AI off for that chat.</li>
                <li><b>Use the official WhatsApp app on your phone,</b> never a changed version of it.</li>
                <li><b>Use one tool at a time,</b> and log out of old linked devices you don’t recognise.</li>
              </ol>
            </>
          ),
        },
        {
          id: "prepare",
          title: "Prepare for the worst day before you link",
          content: (
            <>
              <p>
                WhatsApp says you can’t open your chat history or your backups while an account is banned. A backup in the cloud doesn’t help until the ban is lifted. So keep these somewhere else:
              </p>
              <ul>
                <li>Customer names and numbers, saved in your phone’s contacts or a spreadsheet.</li>
                <li>Open orders, with addresses and what has been paid.</li>
                <li>Another way to reach you, such as a phone number or email address, on your website, Instagram and Google profile.</li>
              </ul>
              <p>That’s sensible even if you never use a chatbot. Phones get lost too.</p>
            </>
          ),
        },
        {
          id: "if-banned",
          title: "What to do if your number is banned",
          content: (
            <>
              <Steps
                steps={[
                  { title: "Read the message in WhatsApp", text: <p>It tells you that the number can’t use WhatsApp and whether you can ask for a review.</p> },
                  { title: "Tap Request review", text: <p>WhatsApp says most reviews are finished within 24 hours. If there’s no such option, it says the ban is final.</p> },
                  { title: "Wait for the answer in the app", text: <p>Writing to WhatsApp in other ways, or from someone else’s account, doesn’t speed it up. Nobody else can lift a ban, so don’t pay a person or website that offers to.</p> },
                  { title: "Tell your customers where to find you", text: <p>Put your other number or email on your profiles and website the same day.</p> },
                  { title: "Change what caused it", text: <p>If you get the number back, log out of the unofficial tool before anything else. If you still want a chatbot on that number, move to the official API.</p> },
                ]}
              />
              <p>These steps come from <a href="https://faq.whatsapp.com/465883178708358">WhatsApp’s page about account bans</a>.</p>
            </>
          ),
        },
        {
          id: "your-number",
          title: "Should you link your number?",
          content: (
            <>
              <PostTable
                caption="Which chatbot connection suits which situation"
                head={["Your situation", "What we’d do"]}
                rows={[
                  ["The number is on your van, your menus and ten years of business cards", "Use the official API, or put the chatbot on a second number"],
                  ["You’re new, or most customers find you through a link you can change", "A linked-device tool is reasonable. Prepare as described above"],
                  ["You want to send offers to a customer list", "Use the official API only"],
                  ["You handle health, legal or money matters", "Use the official API, and ask someone who knows your privacy rules"],
                  ["It’s your private number", "Don’t link it. The AI would answer your family as well"],
                ]}
              />
              <p>
                Not sure which kind you need? <Link href="/blog/easiest-way-to-make-a-whatsapp-ai-chatbot">We compare five ways to make a WhatsApp chatbot</Link>, official ones
                included. If you go for a second number, <Link href="/blog/whatsapp-ai-chatbot-without-meta-api-key">here’s how to link it</Link>.
              </p>
              <Note>
                <p><b>One more thing to weigh up:</b> a linked device receives your messages, so any tool you link can process your chats. That’s how it answers them. Only link tools you trust, and check Linked devices on your phone now and then.</p>
              </Note>
            </>
          ),
        },
      ]}
      faqs={[
        { q: "Will I be banned for using auto-reply on WhatsApp?", a: "Not for the greeting and away messages in the WhatsApp Business app, because those are WhatsApp’s own features. Auto-reply apps and chatbots that connect without the official API are unofficial, and WhatsApp says accounts that link to them may be banned." },
        { q: "Is a WhatsApp ban permanent?", a: "It can be either. WhatsApp says bans may be temporary or permanent. If the app shows Request review, you can appeal. If it doesn’t, WhatsApp says the ban is final." },
        { q: "Is the official WhatsApp API completely safe from bans?", a: "It removes the risk of being an unofficial app. Meta can still limit or block a business that breaks its message rules, for example by sending offers people never agreed to." },
        { q: "Can I get my chats back after a ban?", a: "Only if the ban is lifted. WhatsApp says you can’t access your chat history or backups while the account is banned, so keep customer details and open orders somewhere else." },
        { q: `Has ${site.name} found a way around bans?`, a: `No, and nobody can promise that. ${site.name} answers people who write to you, doesn’t send bulk campaigns and stops when it finds it’s talking to another bot. Those choices lower the risk, but the connection is still unofficial.` },
      ]}
      sources={[
        { label: "WhatsApp Help Center: About linked devices", href: "https://faq.whatsapp.com/378279804439436" },
        { label: "WhatsApp Help Center: About unofficial WhatsApp apps", href: sources.unofficialApps },
        { label: "WhatsApp Help Center: Unauthorized use of automated or bulk messaging", href: sources.automatedMessaging },
        { label: "WhatsApp Help Center: About account bans", href: "https://faq.whatsapp.com/465883178708358" },
        { label: "Meta: Terms for the WhatsApp Business Platform", href: "https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform" },
        { label: "Meta: Pricing on the WhatsApp Business Platform", href: sources.metaPricing },
      ]}
      cta={{
        title: "Try it on a second number",
        text: `Put ${site.name} on a spare number and see how it handles your customers’ questions. The first ${pricing.freeReplies} AI replies are free, and you can unlink it from your phone at any time.`,
      }}
    />
  );
}
