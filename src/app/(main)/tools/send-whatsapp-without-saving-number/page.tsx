import Link from "next/link";
import { DirectChat } from "@/components/free-tools/direct-chat";
import { ToolPage } from "@/components/free-tools/tool-page";
import { freeTool } from "@/lib/free-tools";
import { phoneCountries } from "@/lib/phone-countries";
import { toolMetadata } from "@/lib/tool-metadata";

const tool = freeTool("send-whatsapp-without-saving-number");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="Send a WhatsApp message without saving the number"
      intro="Write to somebody once without adding them to your contacts. Enter their number, and the chat opens in WhatsApp."
      app={<DirectChat countries={phoneCountries} />}
      stepsTitle="How to message a number you haven’t saved"
      steps={[
        { title: "Paste the number", text: "Spaces, dashes and brackets don’t matter. If it has no + code, choose the country it’s from." },
        { title: "Write a message, or don’t", text: "What you write here is waiting in the text box when the chat opens. You can still change it there." },
        { title: "Tap Open chat", text: "WhatsApp opens on your phone or computer. If you’d rather stay in the browser, choose Use WhatsApp Web." },
      ]}
      faqs={[
        { q: "Can I do this without any website?", a: "Yes. In WhatsApp, send the number to yourself as a message and tap it, then choose to chat with it. You can also type https://wa.me/ and the full number into your browser. This page is quicker when the number has no country code." },
        { q: "Does it work on iPhone, Android and a computer?", a: "Yes. On a phone it opens the WhatsApp app. On a computer it opens the desktop app if you have it, and WhatsApp Web otherwise." },
        { q: "Will the other person know I didn’t save them?", a: "WhatsApp doesn’t tell them. They see your number, or your profile name next to it if they haven’t saved you either. Your profile picture may be hidden from them, depending on your privacy settings." },
        { q: "WhatsApp says the phone number isn’t on WhatsApp. Why?", a: "Either the person doesn’t use WhatsApp, or the number is incomplete. Check the country first, because a wrong country code is the most common mistake." },
        { q: "Can I send to many numbers at once?", a: "No. Each chat opens one at a time, and you press send yourself. WhatsApp bans accounts that send bulk messages to people who didn’t ask for them." },
        { q: "Is the number stored anywhere?", a: "Not by us. It stays in your browser until you close the page. The chat itself stays in your WhatsApp until you delete it." },
      ]}
    >
      <section>
        <h2>When it’s handy</h2>
        <ul>
          <li>Sending your location to a driver or a delivery person.</li>
          <li>Asking a seller about something in an online ad.</li>
          <li>Answering a missed call with a message.</li>
          <li>Sending a customer a receipt, without filling your address book.</li>
        </ul>
      </section>
      <section>
        <h2>If the chat doesn’t open</h2>
        <p>Look at the number under the box. It should start with the right country code, with no 0 after it. The <Link href="/tools/whatsapp-country-code-finder">country code finder</Link> shows how numbers from each country are written. If you have a whole list to check, use the <Link href="/tools/whatsapp-number-validator">number validator</Link>.</p>
        <p>On a phone, some apps open links in their own small browser, and that can stop WhatsApp from starting. Open this page in Chrome or Safari instead.</p>
      </section>
    </ToolPage>
  );
}
