import Link from "next/link";
import { NumberValidator } from "@/components/free-tools/number-validator";
import { ToolPage } from "@/components/free-tools/tool-page";
import { freeTool } from "@/lib/free-tools";
import { phoneCountries } from "@/lib/phone-countries";
import { toolMetadata } from "@/lib/tool-metadata";

const tool = freeTool("whatsapp-number-validator");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="WhatsApp number validator"
      intro="Paste one number or a whole column from a spreadsheet. You’ll see which ones are written correctly, and get them back in the format WhatsApp needs."
      app={<NumberValidator countries={phoneCountries} />}
      stepsTitle="How to check phone numbers for WhatsApp"
      steps={[
        { title: "Paste the numbers", text: "Put one on each line, or separate them with commas. Copying a column from Excel or Google Sheets works as it is." },
        { title: "Choose the home country", text: "It’s used for numbers that have no + code. Numbers that already have one keep their own country." },
        { title: "Take the clean list", text: "Repeats and broken numbers are left out of the copy. The CSV keeps every line, with a note on what’s wrong." },
      ]}
      faqs={[
        { q: "Can this tell me if a number is on WhatsApp?", a: "No, and be careful with sites that say they can. WhatsApp offers no public way to look that up, and tools that try it in bulk can get the account they use banned. This validator checks that the number can exist and is written correctly. To test one, click Open and see whether WhatsApp finds it." },
        { q: "What does each result mean?", a: "Good means the number has the right length and belongs to a range in use, usually mobile. Check means it could work, but it’s a landline or an unusual range. Won’t work means it’s too short, too long or has an unknown code. Repeat means it’s already higher up in the list." },
        { q: "Can a landline be on WhatsApp?", a: "Yes, but only with the WhatsApp Business app or platform, which can send the code by a phone call. That’s why landlines are marked Check and not Good." },
        { q: "How many numbers can I check at once?", a: "There’s no fixed limit. Several thousand take a second or two on a normal computer. The table shows the first 200, and the copy and CSV include all of them." },
        { q: "Are my customers’ numbers uploaded?", a: "No. The check runs in your browser, using a copy of the numbering rules that is part of the page. Nothing you paste is sent or saved." },
        { q: "Why does Excel show my numbers as 9.19877E+11?", a: "Excel treats long numbers as amounts and shortens them. Select the column, choose the Text or Number format with no decimals, and copy it again. If the last digits have turned into zeros, they’re lost, and you need the original file." },
      ]}
    >
      <section>
        <h2>The format WhatsApp expects</h2>
        <table className="plain">
          <thead><tr><th scope="col">Where</th><th scope="col">How to write it</th></tr></thead>
          <tbody>
            <tr><th scope="row">Phone contacts</th><td>+44 7400 123456, with or without spaces</td></tr>
            <tr><th scope="row">wa.me links</th><td>447400123456, only digits</td></tr>
            <tr><th scope="row">CRM and API lists</th><td>+447400123456, a plus sign and no spaces</td></tr>
          </tbody>
        </table>
        <p>If you’re not sure which country a number belongs to, use the <Link href="/tools/whatsapp-country-code-finder">country code finder</Link>.</p>
      </section>
      <section>
        <h2>Before you message a list</h2>
        <p>A clean list isn’t the same as a list of people who want to hear from you. WhatsApp asks businesses to get permission first, and people who block or report you put your number at risk. Remove anyone who never agreed, and tell the others how to stop your messages.</p>
      </section>
    </ToolPage>
  );
}
