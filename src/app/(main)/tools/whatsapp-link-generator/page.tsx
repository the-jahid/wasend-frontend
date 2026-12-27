import Link from "next/link";
import { LinkGenerator } from "@/components/free-tools/link-generator";
import { ToolPage } from "@/components/free-tools/tool-page";
import { freeTool } from "@/lib/free-tools";
import { phoneCountries } from "@/lib/phone-countries";
import { toolMetadata } from "@/lib/tool-metadata";

const tool = freeTool("whatsapp-link-generator");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="WhatsApp link generator"
      intro="Get a short link that opens a WhatsApp chat with you. Add the first message, so a customer only has to press send."
      app={<LinkGenerator countries={phoneCountries} />}
      stepsTitle="How to create a WhatsApp link"
      steps={[
        { title: "Type your number", text: "Choose your country and write the number as you would at home. The link gets the country code by itself." },
        { title: "Add a first message", text: "It’s optional, but it tells you what the person wants. “Hi, I saw the blue lamp on Instagram” is better than “Hi”." },
        { title: "Copy the link and try it", text: "Open it once yourself to check that the chat is yours. Then put it wherever people find you." },
      ]}
      faqs={[
        { q: "What does a WhatsApp link look like?", a: "It’s https://wa.me/ followed by the full number with its country code, using digits only. For a UK number that is https://wa.me/447400123456. There’s no plus sign, no spaces, no brackets and no 0 in front." },
        { q: "How do I add a message to the link?", a: "Put ?text= after the number, followed by the message, with spaces and symbols written as codes such as %20. The generator does this for you, including line breaks and emoji." },
        { q: "Does the link stop working after a while?", a: "No. The wa.me address belongs to WhatsApp and stays valid as long as the number has a WhatsApp account. If you change your number, make a new link." },
        { q: "Can people see my number?", a: "Yes. The number is part of the link, and it shows in the chat as well. Use a business number if you don’t want to share your private one." },
        { q: "Can one link open a chat with several people?", a: "No, each link opens one number. For a team, share one business number and answer it from several linked devices, or give every person a link of their own." },
        { q: "What if someone doesn’t have WhatsApp?", a: "They see a WhatsApp page that offers the app to download. Keep a phone number or email address next to the link for them." },
      ]}
    >
      <section>
        <h2>Where to put your WhatsApp link</h2>
        <ul>
          <li><b>Instagram:</b> Edit profile, then Links. Use a first message that names Instagram, so you know where people come from.</li>
          <li><b>Google Business Profile:</b> add it as your chat link, or as the booking or order link if you don’t see a chat option.</li>
          <li><b>Email signature:</b> turn the words “Message me on WhatsApp” into the link instead of pasting the address.</li>
          <li><b>Printed things:</b> nobody types a long link from paper, so use a <Link href="/tools/whatsapp-qr-code-generator">WhatsApp QR code</Link>.</li>
          <li><b>Your website:</b> a <Link href="/tools/whatsapp-button-generator">floating chat button</Link> stays in view while people scroll.</li>
        </ul>
      </section>
      <section>
        <h2>A link for sharing a text</h2>
        <p>Choose “Let people share a text” to make a link without a number. WhatsApp then shows the person their own contacts and groups, with your text ready to send. It suits invitations, event details and “tell a friend” buttons.</p>
        <p>Both kinds of link are described in <a href="https://faq.whatsapp.com/5913398998672934">WhatsApp’s help page on click to chat</a>.</p>
      </section>
    </ToolPage>
  );
}
