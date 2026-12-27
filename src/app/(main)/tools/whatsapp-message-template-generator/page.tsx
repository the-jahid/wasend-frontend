import Link from "next/link";
import { TemplateBuilder } from "@/components/free-tools/template-builder";
import { ToolPage } from "@/components/free-tools/tool-page";
import { freeTool } from "@/lib/free-tools";
import { TEMPLATE_LIMITS } from "@/lib/message-template";
import { toolMetadata } from "@/lib/tool-metadata";

const tool = freeTool("whatsapp-message-template-generator");
export const metadata = toolMetadata(tool);

const DOCS = "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates";

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="WhatsApp message template generator"
      intro="Write a template for the WhatsApp Business API, see it as your customer will, and catch the mistakes that get templates turned down."
      app={<TemplateBuilder />}
      stepsTitle="How to create a WhatsApp message template"
      steps={[
        { title: "Start from an example", text: "Pick the one closest to your message, such as an order update or a reminder, and change the words." },
        { title: "Add variables and buttons", text: "A variable is a gap such as {{1}} that your system fills in for each customer. Give an example for each, so the reviewers understand it." },
        { title: "Submit it to Meta", text: "Paste the parts into WhatsApp Manager under Message templates, or send the JSON to the message_templates endpoint of your account." },
      ]}
      faqs={[
        { q: "What is a WhatsApp message template?", a: "It’s a message Meta has approved in advance. Businesses on the WhatsApp Business API need one to write to a customer first, or to write again more than 24 hours after the customer’s last message." },
        { q: "Do I need templates in the WhatsApp Business app?", a: "No. Templates are only for the API and the platforms built on it, such as WATI or Twilio. In the free app you write what you like, and saved answers are called quick replies." },
        { q: "Is my template utility or marketing?", a: "Utility is about something the customer already did or asked for: an order, a booking or an invoice. Anything that tries to sell, including a discount added to an order update, counts as marketing. Meta can move a template to marketing, which costs more." },
        { q: "Why was my template rejected?", a: "Common reasons are a variable at the start or end of the message, variables that skip a number, special characters inside a variable, too many variables for a short text, and wording that is identical to a template you already have. The generator checks for the first four kinds of mistake where it can." },
        { q: "What are the character limits?", a: `The header can have ${TEMPLATE_LIMITS.header} characters, the message ${TEMPLATE_LIMITS.body}, the footer ${TEMPLATE_LIMITS.footer} and each button label ${TEMPLATE_LIMITS.button}. A template can have up to ${TEMPLATE_LIMITS.buttons} buttons, of which ${TEMPLATE_LIMITS.links} can be links and ${TEMPLATE_LIMITS.phones} a phone number.` },
        { q: "Does an approved template mean I can message anyone?", a: "No. People have to agree to hear from you first. If many of them block or report your messages, Meta can pause the template and limit how many people you can write to." },
      ]}
    >
      <section>
        <h2>The parts of a template</h2>
        <table className="plain">
          <thead><tr><th scope="col">Part</th><th scope="col">Needed</th><th scope="col">Limit</th><th scope="col">Variables</th></tr></thead>
          <tbody>
            <tr><th scope="row">Header</th><td>No</td><td>{TEMPLATE_LIMITS.header} characters</td><td>One</td></tr>
            <tr><th scope="row">Message</th><td>Yes</td><td>{TEMPLATE_LIMITS.body} characters</td><td>Several</td></tr>
            <tr><th scope="row">Footer</th><td>No</td><td>{TEMPLATE_LIMITS.footer} characters</td><td>None</td></tr>
            <tr><th scope="row">Buttons</th><td>No</td><td>{TEMPLATE_LIMITS.buttons}, with {TEMPLATE_LIMITS.button} characters each</td><td>In links only</td></tr>
          </tbody>
        </table>
        <p>The limits are from Meta’s pages on <a href={`${DOCS}/components`}>template components</a> and <a href={`${DOCS}/template-review`}>template review</a>. Headers can also be a picture, a video or a document, which you add in WhatsApp Manager.</p>
      </section>
      <section>
        <h2>Writing one that gets approved</h2>
        <ul>
          <li>Say who you are and why you’re writing in the first line.</li>
          <li>Keep to one subject. An order update with an offer at the end is marketing.</li>
          <li>End with words, not with a variable. “Your code is {"{{1}}"}.” needs something after it.</li>
          <li>In marketing messages, add a button that lets people stop them.</li>
        </ul>
        <p>Only answering people who write to you first? Then you don’t need templates at all, and a <Link href="/tools/whatsapp-greeting-message-generator">greeting and quick replies</Link> may be enough.</p>
      </section>
    </ToolPage>
  );
}
