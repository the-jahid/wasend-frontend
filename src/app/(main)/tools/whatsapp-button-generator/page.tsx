import Link from "next/link";
import { ButtonGenerator } from "@/components/free-tools/button-generator";
import { ToolPage } from "@/components/free-tools/tool-page";
import { freeTool } from "@/lib/free-tools";
import { phoneCountries } from "@/lib/phone-countries";
import { toolMetadata } from "@/lib/tool-metadata";

const tool = freeTool("whatsapp-button-generator");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="WhatsApp button generator"
      intro="Design a chat button that floats in the corner of your website, see it live, and copy a few lines of HTML that work anywhere."
      app={<ButtonGenerator countries={phoneCountries} />}
      stepsTitle="How to add a WhatsApp button to your website"
      steps={[
        { title: "Enter your number", text: "This is the number visitors will write to. Add a first message if you’d like to know they came from your website." },
        { title: "Pick the look", text: "Choose the words, the colour and the corner. The preview shows the real button on an example page." },
        { title: "Paste the code", text: "Copy it and paste it just before </body>, or into the custom code box of your site builder. It then shows on every page." },
      ]}
      faqs={[
        { q: "Is the button free, and does it carry any branding?", a: "It’s free, with no logo, no link back to us and no limit on visitors. The code is yours once you’ve copied it, and it works even if this page disappears." },
        { q: "Will it slow my website down?", a: "No. It’s one link with a small drawing inside, under 2 KB in total. It loads no script, no font and no cookie, so it doesn’t need to be added to your cookie banner." },
        { q: "What is the WhatsApp button colour code?", a: "The green WhatsApp uses is #25D366. Choose Other and enter it if you want the button to match the app, or use your own brand colour. The text switches between white and black so it stays readable." },
        { q: "Can I show the button only on phones?", a: "Yes, with one extra line of CSS on your site. It isn’t usually needed, because on a computer the same button opens WhatsApp Desktop or WhatsApp Web." },
        { q: "The button covers something on my page. What can I do?", a: "Choose the other corner, or change bottom:20px in the code to a bigger number, such as bottom:90px. That moves it above a cookie banner or a shopping cart bar." },
        { q: "Can I use WhatsApp’s logo on it?", a: "WhatsApp has its own brand rules for that, so this button has a plain speech bubble. You can swap the drawing for the official logo if you follow those rules." },
      ]}
    >
      <section>
        <h2>Where to paste the code</h2>
        <table className="plain">
          <thead><tr><th scope="col">Your site</th><th scope="col">Where it goes</th></tr></thead>
          <tbody>
            <tr><th scope="row">WordPress</th><td>A Custom HTML block in the footer template part or widget area</td></tr>
            <tr><th scope="row">Shopify</th><td>Online Store, Themes, Edit code, then theme.liquid, just before &lt;/body&gt;</td></tr>
            <tr><th scope="row">Wix</th><td>Settings, Custom Code, placed at the end of the body on all pages</td></tr>
            <tr><th scope="row">Squarespace</th><td>Code Injection, in the Footer box</td></tr>
            <tr><th scope="row">Your own HTML</th><td>Before &lt;/body&gt; in the file every page shares</td></tr>
          </tbody>
        </table>
        <p>Menus move and some plans don’t allow custom code. If you can’t find the box, search your site builder’s help for “custom code”.</p>
      </section>
      <section>
        <h2>After people start writing</h2>
        <p>A button brings questions at any hour. Set up a <Link href="/tools/whatsapp-greeting-message-generator">greeting and an away message</Link>, so visitors know when you’ll answer.</p>
        <p>If you want a plain text link instead of a button, use the <Link href="/tools/whatsapp-link-generator">link generator</Link>.</p>
      </section>
    </ToolPage>
  );
}
