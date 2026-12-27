import Link from "next/link";
import { TextFormatter } from "@/components/free-tools/text-formatter";
import { ToolPage } from "@/components/free-tools/tool-page";
import { freeTool } from "@/lib/free-tools";
import { toolMetadata } from "@/lib/tool-metadata";

const tool = freeTool("whatsapp-text-formatter");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="WhatsApp text formatter"
      intro="Write a message with bold, lists and quotes, and see it the way WhatsApp will show it. Paste in an answer from ChatGPT, and one click fixes its signs."
      app={<TextFormatter />}
      stepsTitle="How to format text for WhatsApp"
      steps={[
        { title: "Write or paste your text", text: "Start with the example to see what’s possible, or press Clear and use your own words." },
        { title: "Select words and press a button", text: "Bold, italic and the others go around the words you select. Lists and quotes apply to whole lines." },
        { title: "Copy it into a chat", text: "The signs, such as the stars around bold words, disappear when the message is sent." },
      ]}
      faqs={[
        { q: "How do I write bold text in WhatsApp?", a: "Put one star on each side of the words: *like this*. There can’t be a space between the star and the word. On a phone you can also select the text and choose Bold from the menu." },
        { q: "Why does text from ChatGPT show ** in WhatsApp?", a: "ChatGPT writes Markdown, where bold has two stars on each side and headings start with #. WhatsApp uses one star and has no headings. Paste the text here and press Convert it to change the bold, headings, lists, links and tables." },
        { q: "Can I underline text in WhatsApp?", a: "WhatsApp has no underline. Use bold or italic to make something stand out." },
        { q: "Can I change the text size or colour?", a: "No. Everyone sees messages in the size and colours they have set on their own phone. Short lines, blank lines between ideas and one bold line per message do more for reading than size would." },
        { q: "Why does my formatting not work?", a: "Most often there’s a space just inside the signs, or a letter directly outside them, as in pre*bold*. Signs also stop at the end of a line, so each line needs its own. The preview shows you which part isn’t picked up." },
        { q: "Can I combine bold and italic?", a: "Yes. Put one inside the other: *_both_*. You can add ~ for crossed out as well." },
      ]}
    >
      <section>
        <h2>All WhatsApp formatting codes</h2>
        <table className="plain">
          <thead><tr><th scope="col">Style</th><th scope="col">Type this</th></tr></thead>
          <tbody>
            <tr><th scope="row"><b>Bold</b></th><td><code>*text*</code></td></tr>
            <tr><th scope="row"><i>Italic</i></th><td><code>_text_</code></td></tr>
            <tr><th scope="row"><s>Crossed out</s></th><td><code>~text~</code></td></tr>
            <tr><th scope="row">Monospace</th><td><code>```text```</code></td></tr>
            <tr><th scope="row">Code inside a line</th><td><code>`text`</code></td></tr>
            <tr><th scope="row">Bullet list</th><td><code>- text</code> or <code>* text</code></td></tr>
            <tr><th scope="row">Numbered list</th><td><code>1. text</code></td></tr>
            <tr><th scope="row">Quote</th><td><code>&gt; text</code></td></tr>
          </tbody>
        </table>
        <p>These come from <a href="https://faq.whatsapp.com/539178204879377">WhatsApp’s page on formatting messages</a>.</p>
      </section>
      <section>
        <h2>Formatting that helps people answer</h2>
        <p>For a price list, put each item on its own line and only the price in bold. For an order, use a numbered list, so the customer can write “number 2 is wrong”. For a reply to a long message, quote the line you’re answering.</p>
        <p>Need the words as well? The <Link href="/tools/whatsapp-greeting-message-generator">greeting message generator</Link> has texts for a business to start from.</p>
      </section>
    </ToolPage>
  );
}
