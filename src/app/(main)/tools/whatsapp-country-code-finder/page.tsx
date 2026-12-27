import Link from "next/link";
import { CountryCodeFinder } from "@/components/free-tools/country-code-finder";
import { ToolPage } from "@/components/free-tools/tool-page";
import { freeTool } from "@/lib/free-tools";
import { phoneCountries } from "@/lib/phone-countries";
import { toolMetadata } from "@/lib/tool-metadata";

const tool = freeTool("whatsapp-country-code-finder");
export const metadata = toolMetadata(tool);

const code = (country: string) => `+${phoneCountries.find((entry) => entry.code === country)!.dial}`;

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="WhatsApp country code finder"
      intro="Search for a country to get its code, or paste a number to see where it’s from. You’ll also see how to write it so that WhatsApp finds the person."
      app={<CountryCodeFinder countries={phoneCountries} />}
      stepsTitle="How to add a country code on WhatsApp"
      steps={[
        { title: "Find the code", text: "Type the country, or the first digits of the number after the plus sign." },
        { title: "Drop the first 0", text: "Most countries put a 0 in front when people call each other at home. WhatsApp doesn’t use it. The finder tells you what to leave out." },
        { title: "Save the whole number", text: "In your contacts, write a plus sign, the code and the rest. Then open WhatsApp and refresh the contact list." },
      ]}
      faqs={[
        { q: "How do I know which country a WhatsApp number is from?", a: "Look at the digits after the plus sign, or paste the number above. The code shows where the number was registered. The person may live or travel somewhere else, and a scammer can use a number from any country." },
        { q: "What is the WhatsApp country code for the USA and Canada?", a: `Both use ${code("US")}, followed by the 10-digit number. Several Caribbean countries share it too, and the three digits after the 1 tell them apart.` },
        { q: "What is the WhatsApp country code for India?", a: `It’s ${code("IN")}. A mobile number written 098765 43210 at home becomes +91 98765 43210 on WhatsApp.` },
        { q: "What is the WhatsApp country code for the UK?", a: `It’s ${code("GB")}. Leave out the 0, so 07400 123456 becomes +44 7400 123456.` },
        { q: "Why does WhatsApp not find a contact from abroad?", a: "The number was probably saved without its country code, or with the 0 still in it. Edit the contact so that it starts with a plus sign. If the number is right, the person may not use WhatsApp." },
        { q: "Do I write + or 00?", a: "Use the plus sign. It works on every phone and network, while 00 is only how some countries dial abroad. In a wa.me link you write neither, only the digits." },
      ]}
    >
      <section>
        <h2>Countries with an extra rule</h2>
        <ul>
          <li><b>Argentina:</b> put a 9 between +54 and the area code, and take out the 15.</li>
          <li><b>Mexico:</b> <a href="https://faq.whatsapp.com/1294841057948784">WhatsApp says</a> to put a 1 after +52, even though calls no longer need it.</li>
          <li><b>Italy:</b> landline numbers keep their 0. Mobile numbers start with 3 and never had one.</li>
          <li><b>Russia and Kazakhstan:</b> both use +7. Replace the 8 that people dial first.</li>
        </ul>
      </section>
      <section>
        <h2>WhatsApp country code list</h2>
        <p>All {phoneCountries.length} countries and territories with a phone code. The numbers are examples, so please don’t message them.</p>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Country codes">
          <table className="plain rates">
            <thead><tr><th scope="col">Country</th><th scope="col">Code</th><th scope="col">Dialled at home</th><th scope="col">On WhatsApp</th></tr></thead>
            <tbody>
              {phoneCountries.map((country) => (
                <tr key={country.code}>
                  <th scope="row">{country.name}</th>
                  <td>+{country.dial}</td>
                  <td>{country.local}</td>
                  <td>{country.international}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>To check many numbers in one go, paste them into the <Link href="/tools/whatsapp-number-validator">number validator</Link>.</p>
      </section>
    </ToolPage>
  );
}
