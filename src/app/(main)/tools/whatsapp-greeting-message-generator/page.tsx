import Link from "next/link";
import { MessageWriter } from "@/components/free-tools/message-writer";
import { ToolPage } from "@/components/free-tools/tool-page";
import { freeTool } from "@/lib/free-tools";
import { toolMetadata } from "@/lib/tool-metadata";

const tool = freeTool("whatsapp-greeting-message-generator");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="WhatsApp greeting message generator"
      intro="Get the automatic messages a business needs: a welcome for new customers, an away message for the evening, a holiday notice and quick replies."
      app={<MessageWriter />}
      stepsTitle="How to set a greeting message on WhatsApp Business"
      steps={[
        { title: "Write it here", text: "Choose the kind of message and the tone, and fill in your details. Every option changes as you type." },
        { title: "Open the setting", text: "In the WhatsApp Business app, go to Tools, then Greeting message, and turn on Send greeting message." },
        { title: "Paste it and choose who gets it", text: "Tap the message to replace it. Under Recipients, pick everyone, or only people who aren’t in your address book. Then tap Save." },
      ]}
      faqs={[
        { q: "When does WhatsApp send the greeting message?", a: "When a customer writes to you for the first time, and again when they write after 14 days without any messages. Somebody who wrote last week doesn’t get it a second time." },
        { q: "What is the difference between a greeting and an away message?", a: "A greeting welcomes someone new at any hour. An away message goes out at times you set: always, on a schedule, or outside your business hours. You can have both switched on." },
        { q: "How do I set an away message for after hours only?", a: "First add your opening hours to your business profile. Then go to Tools, Away message, Schedule, and choose Outside of business hours. That option stays hidden until your hours are filled in." },
        { q: "How do quick replies work?", a: "You save an answer once with a shortcut, such as /price. In a chat, type / and pick it from the list. The app stores up to 50 of them. Change the words in square brackets before you save." },
        { q: "Why is my greeting message not being sent?", a: "Check that it’s switched on, that the phone is online, and that the person isn’t left out under Recipients. When you test it, use a number that hasn’t written to you in the last 14 days." },
        { q: "Is there a greeting message in the normal WhatsApp app?", a: "No. Greeting messages, away messages and quick replies are part of the free WhatsApp Business app." },
      ]}
    >
      <section>
        <h2>What a good greeting says</h2>
        <ol className="tool-list">
          <li>Who they’ve reached, so they know the number is right.</li>
          <li>What you can help with, in a few words.</li>
          <li>What to send you, such as a date, a size or a photo.</li>
          <li>When a person will answer.</li>
        </ol>
        <p>Leave out anything that changes often, such as prices. A greeting is easy to forget, and an old price in it causes arguments.</p>
      </section>
      <section>
        <h2>Six quick replies to start with</h2>
        <p>Most businesses get the same questions again and again: opening hours, price, address, delivery and how to pay. Save those five and a thank-you, and you’ve covered a large part of the typing. The Quick replies option above writes all six.</p>
        <p>To add bold words or a list, take the text to the <Link href="/tools/whatsapp-text-formatter">text formatter</Link>.</p>
      </section>
      <section>
        <h2>Where automatic messages stop</h2>
        <p>A greeting says hello, but it can’t answer the question that comes next. Everyone gets the same text, whatever they asked. If you want each question answered, you need a person or an <Link href="/#features">AI agent that knows your business</Link>.</p>
      </section>
    </ToolPage>
  );
}
