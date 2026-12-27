import Link from "next/link";
import { QrGenerator } from "@/components/free-tools/qr-generator";
import { ToolPage } from "@/components/free-tools/tool-page";
import { freeTool } from "@/lib/free-tools";
import { phoneCountries } from "@/lib/phone-countries";
import { toolMetadata } from "@/lib/tool-metadata";

const tool = freeTool("whatsapp-qr-code-generator");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="WhatsApp QR code generator"
      intro="Make a QR code that opens a WhatsApp chat, group or channel when someone scans it. Add your logo and colour, and download it ready to print."
      app={<QrGenerator countries={phoneCountries} />}
      stepsTitle="How to make a WhatsApp QR code"
      steps={[
        { title: "Say what it should open", text: "Type your number for a chat with you, or paste the invite link of a group, community or channel." },
        { title: "Choose how it looks", text: "Pick a style and a dark colour. A few words under the code, such as “Order here”, tell people why to scan it." },
        { title: "Download and test it", text: "Use the PNG for screens and social media and the SVG for a print shop. Scan it with two different phones first." },
      ]}
      faqs={[
        { q: "Does the QR code expire?", a: "No. It holds a normal WhatsApp link, and there’s no service in between that could switch it off. A code for a group stops working only when an admin resets the invite link." },
        { q: "Can I change the number later without printing again?", a: "No. The number is drawn into the code, so a new number needs a new code. If you expect to change it, let the code open a page on your website and put your WhatsApp link there." },
        { q: "How do I make a QR code for a WhatsApp group?", a: "Open the group, tap its name, then Invite to group via link, and copy the link. Choose “A group or channel link” here and paste it. Anyone who scans the code can ask to join or join directly, depending on the group’s settings." },
        { q: "Is this the same code as the one in my WhatsApp app?", a: "It does a similar job. The code in the app adds you as a contact and always looks the same. This one opens the chat, can start with a message, and can have your logo and colours." },
        { q: "How small can I print it?", a: "Two centimetres wide is a safe minimum for something people hold, like a business card. For a poster, divide the distance by ten: a code that is scanned from two metres away should be about 20 cm wide." },
        { q: "Why does my phone not scan it?", a: "The usual reasons are a light colour, a long first message printed small, glare from a laminated sheet, or a missing white border. Go back to a dark colour, shorten the message, and keep the white space around the code." },
      ]}
    >
      <section>
        <h2>PNG or SVG?</h2>
        <table className="plain">
          <thead><tr><th scope="col">Use</th><th scope="col">Best file</th></tr></thead>
          <tbody>
            <tr><th scope="row">Social media, documents, menus you print yourself</th><td>PNG, 1600 pixels wide</td></tr>
            <tr><th scope="row">Stickers, signs, packaging, a print shop</th><td>SVG, sharp at any size</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>First messages that save time</h2>
        <p>Each place where you put a code can have its own first message. You then see at once where the person is and what they need:</p>
        <ul>
          <li>On a restaurant table: “Hi, I’m at table 4”</li>
          <li>On a product box: “Hi, I need help with my coffee machine”</li>
          <li>In a shop window: “Hi, I saw your window. Are you open tomorrow?”</li>
          <li>On an estate agent’s sign: “Hi, I’d like to view 14 Hill Street”</li>
        </ul>
        <p>For a place where people can tap instead of scan, use the <Link href="/tools/whatsapp-link-generator">link generator</Link>.</p>
      </section>
    </ToolPage>
  );
}
