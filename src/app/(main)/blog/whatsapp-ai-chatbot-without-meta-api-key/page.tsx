import Link from "next/link";
import { Note, PostPage, PostTable, Steps } from "@/components/blog/post-page";
import { blogPost } from "@/lib/blog";
import { postMetadata } from "@/lib/blog-metadata";
import { pricing, site, sources } from "@/lib/site";

const post = blogPost("whatsapp-ai-chatbot-without-meta-api-key");
export const metadata = postMetadata(post);

export default function Page() {
  return (
    <PostPage
      post={post}
      heading="How to make a WhatsApp AI chatbot without a Meta API key"
      answer={`You can make a WhatsApp AI chatbot without a Meta API key by using a tool that joins your number as a linked device, the way WhatsApp Web does. ${site.name} works like this: you create an account, link your number with a pairing code or QR code, and describe your business in plain words. The AI then answers new messages. You don’t need a Meta developer account, business verification, message templates, code or an OpenAI key. The first ${pricing.freeReplies} AI replies are free, then it’s ${pricing.price} a month per agent. The catch is that this isn’t an official WhatsApp connection, and WhatsApp may ban accounts that link to unofficial apps.`}
      sections={[
        {
          id: "why-a-key",
          title: "What the API key is for, and why you can skip it",
          content: (
            <>
              <p>
                An API key (Meta calls it an access token) lets software send messages through the WhatsApp Business Platform.
                That is Meta’s official system for companies. To get a permanent one, <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started">Meta’s setup guide</a> takes you through:
              </p>
              <ul>
                <li>registering as a Meta developer and creating an app</li>
                <li>a business portfolio and a WhatsApp Business account</li>
                <li>adding a phone number to that account</li>
                <li>creating a “system user”, giving it access to the app and generating its token</li>
              </ul>
              <p>
                After that you still need the chatbot itself: something that receives each message, asks an AI for an answer and sends it back.
              </p>
              <p>
                There is a second way in. WhatsApp lets you link extra devices to your account, up to four at a time, so you can
                chat from a computer. A linked-device chatbot takes one of those places. It sees new messages and
                answers them from your number, and no key is involved.
              </p>
            </>
          ),
        },
        {
          id: "before-you-start",
          title: "What to have ready",
          content: (
            <>
              <ul>
                <li><b>A phone with WhatsApp or WhatsApp Business</b>, signed in to the number the AI should answer.</li>
                <li><b>Your business facts in one note.</b> Prices, opening hours, delivery areas, payment methods, and the ten questions customers ask most.</li>
                <li><b>A second phone, or a friend,</b> to send test messages from another number.</li>
              </ul>
              <p>
                Think about which number you link. The AI answers everyone who writes to it privately, so on your personal number it
                would also answer your family. A separate business number is better. If losing the number would hurt your
                business, start with a spare one and read <Link href="/blog/can-whatsapp-ban-your-number-for-using-a-chatbot">what WhatsApp’s rules say about bans</Link> first.
              </p>
            </>
          ),
        },
        {
          id: "steps",
          title: "Make the chatbot in 6 steps",
          content: (
            <>
              <Steps
                steps={[
                  {
                    title: "Create your account",
                    text: <p>Sign up at {site.name}. There’s no card to enter. An agent is already waiting in your dashboard under Chat Agents.</p>,
                  },
                  {
                    title: "Link your WhatsApp number",
                    text: (
                      <>
                        <p>Open the agent. You can link it in two ways:</p>
                        <ul>
                          <li><b>Pairing code:</b> type your number with its country code and press Get code. You get eight characters to enter on your phone.</li>
                          <li><b>QR code:</b> point your phone’s camera at the code on your computer screen.</li>
                        </ul>
                        <p>
                          On your phone, open WhatsApp and go to Settings (iPhone) or the ⋮ menu (Android), then Linked devices, then Link a device.
                          For the pairing code, choose “Link with phone number instead”.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Pause it while you write",
                    text: <p>The agent goes live as soon as the number connects, and it doesn’t know your business yet. Press Pause at the top of its page, and Activate when you’ve finished step 5.</p>,
                  },
                  {
                    title: "Describe your business",
                    text: (
                      <p>
                        Paste your note into the system prompt. Write as you would to a new employee: who you are, what you sell, what
                        it costs and how to talk to customers. If you’d rather not start from a blank page, use our <Link href="/blog/whatsapp-ai-chatbot-prompt">prompt template</Link>.
                      </p>
                    ),
                  },
                  {
                    title: "Add files and rules",
                    text: (
                      <p>
                        Put long price lists and FAQs in the Knowledge Base as PDF, Word, CSV or text files. Add your website address under
                        Web Search. Then open Human Intervention and say when a person should take over, for example “when someone asks for a refund”.
                      </p>
                    ),
                  },
                  {
                    title: "Test it from another phone",
                    text: <p>Activate the agent and write to it as a customer would. Ask for a price, ask something it can’t know, and send a voice note. Correct the prompt where an answer is wrong, then ask again.</p>,
                  },
                ]}
              />
              <p>From then on, each chat shows up under Conversations. You can answer there or on your phone, and switch the AI off for one customer without stopping it for the others.</p>
            </>
          ),
        },
        {
          id: "linking-problems",
          title: "If the number won’t link",
          content: (
            <PostTable
              caption="Common linking problems and what to do"
              head={["What you see", "Why", "What to do"]}
              rows={[
                ["The pairing code is refused", "Codes stop working after about two and a half minutes, and a new code cancels the old one", "Ask for a new code with WhatsApp already open on the Linked devices screen"],
                ["No code arrives, or it’s for another number", "The number was typed without its country code, or with a digit wrong", <>Write the number in full, such as +44 7400 123456. Our <Link href="/tools/whatsapp-country-code-finder">country code finder</Link> shows the right form</>],
                ["You’re on the phone you want to link", "A phone can’t scan its own screen", "Use the pairing code"],
                ["WhatsApp says you can’t link more devices", "Four devices are linked already", "Log out of one you no longer use, under Linked devices"],
                ["It worked, then disconnected", "WhatsApp logs out linked devices after 30 days of inactivity, and turning on Meta Business Agent disconnects them all", "Open WhatsApp on your phone at least every two weeks, and link again if needed"],
              ]}
            />
          ),
        },
        {
          id: "what-you-give-up",
          title: "What you give up without the official API",
          content: (
            <>
              <PostTable
                caption="Linked device compared with the official API"
                head={["", "Linked device", "Official API"]}
                rows={[
                  ["Meta API key", "Not needed", "Needed. Some platforms handle it for you"],
                  ["Approved by WhatsApp", "No", "Yes"],
                  ["Risk from being unofficial", "WhatsApp may ban the number", "None, but its message rules still apply"],
                  ["Meta’s message fees", "None", "Charged for templates, and for replies after the first 1,000 a month per number"],
                  ["Campaigns to many contacts", "No. Don’t try it", "Yes, with approved templates"],
                  ["Your phone app", "Works as before", "Depends on how the number is set up"],
                ]}
              />
              <Note>
                <p>
                  <b>Before you link your main number:</b> WhatsApp says it may ban an account, for a time or for good, if it links
                  to an unofficial app or website. That covers every chatbot that connects by QR code or pairing code without WhatsApp’s approval, ours included.
                </p>
              </Note>
            </>
          ),
        },
        {
          id: "when-to-use-the-api",
          title: "When you should get the API key after all",
          content: (
            <>
              <p>Use the official API, directly or through a platform such as WATI or respond.io, if any of these is true:</p>
              <ul>
                <li>You want to send offers or reminders to a list of customers.</li>
                <li>Your business would stop if the number were banned.</li>
                <li>A client, bank or regulator needs you to use an official channel.</li>
                <li>Many agents answer the same number, and you need roles and reports.</li>
              </ul>
              <p>If you only want incoming questions answered, the key is a lot of setup for that job. <Link href="/blog/easiest-way-to-make-a-whatsapp-ai-chatbot">We compare five ways to do it here</Link>.</p>
            </>
          ),
        },
      ]}
      faqs={[
        { q: "Can I use my existing WhatsApp number?", a: "Yes. A linked-device chatbot works with the number you already have, in the regular WhatsApp app or WhatsApp Business. Your chats stay on your phone and you can still answer people yourself." },
        { q: "Do I need an OpenAI or ChatGPT API key?", a: `Not with ${site.name}. The AI is part of the service. If you build your own chatbot with code or an automation tool, you need a key from an AI provider and pay for what you use.` },
        { q: "Do I need WhatsApp Business, or is the normal app enough?", a: "The normal app is enough. WhatsApp Business is still worth having, because it adds a business profile, a catalogue and labels, and it’s free to download." },
        { q: "Does my phone have to stay on?", a: "No. Linked devices keep working while your phone is off or offline. Open WhatsApp on the phone at least every two weeks so they stay connected." },
        { q: "How do I remove the chatbot from my number?", a: `Open WhatsApp, go to Linked devices, tap the device and choose Log out. The AI stops answering at once. If you only want a break, press Pause on the agent in ${site.name}.` },
        { q: "Is it against WhatsApp’s rules?", a: "WhatsApp’s help pages say that linking your account to unofficial apps breaks its Terms of Service, and that bulk and automated messaging does too. Accounts can be banned for it. If you can’t accept that risk, use the official API." },
      ]}
      sources={[
        { label: "Meta: Get started with the WhatsApp Business Platform", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started" },
        { label: "Meta: Pricing on the WhatsApp Business Platform", href: sources.metaPricing },
        { label: "WhatsApp Help Center: About linked devices", href: "https://faq.whatsapp.com/378279804439436" },
        { label: "WhatsApp Help Center: How to link a device with a phone number", href: "https://faq.whatsapp.com/1324084875126592" },
        { label: "WhatsApp Help Center: About unofficial WhatsApp apps", href: sources.unofficialApps },
        { label: "WhatsApp Help Center: Unauthorized use of automated or bulk messaging", href: sources.automatedMessaging },
        { label: "WhatsApp Help Center: About Meta Business Agent", href: sources.metaAgent },
      ]}
      cta={{
        title: "Make your WhatsApp AI chatbot now",
        text: `Have your prices and opening hours ready, link a number and ask it a question. The first ${pricing.freeReplies} AI replies are free, and there’s no API key or credit card to find.`,
      }}
    />
  );
}
