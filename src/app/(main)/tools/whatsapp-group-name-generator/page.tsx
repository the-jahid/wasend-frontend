import Link from "next/link";
import { GroupNameGenerator } from "@/components/free-tools/group-name-generator";
import { ToolPage } from "@/components/free-tools/tool-page";
import { freeTool } from "@/lib/free-tools";
import { GROUP_NAME_LIMIT } from "@/lib/group-names";
import { toolMetadata } from "@/lib/tool-metadata";

const tool = freeTool("whatsapp-group-name-generator");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="WhatsApp group name generator"
      intro="Find a name your group will want to keep. Choose who it’s for, add a word of your own, and copy the one that makes you smile."
      app={<GroupNameGenerator />}
      stepsTitle="How to name a WhatsApp group"
      steps={[
        { title: "Choose the kind of group", text: "Friends, family, cousins, work and the rest each have their own list." },
        { title: "Add something of yours", text: "A surname, a street, a team or a year turns a general name into one that is only yours." },
        { title: "Copy it into WhatsApp", text: "Open the group, tap its name at the top, then the pencil, and paste. Everybody in the group sees the new name." },
      ]}
      faqs={[
        { q: "How long can a WhatsApp group name be?", a: `Up to ${GROUP_NAME_LIMIT} characters, and an emoji can count as more than one. The chat list on a phone only has room for the beginning, so put the important word first.` },
        { q: "Who can change the group name?", a: "By default every member can. An admin can limit this to admins in the group’s settings, under Group permissions." },
        { q: "Can two groups have the same name?", a: "Yes. WhatsApp doesn’t check whether a name is taken. If you’re in several groups called Family, a different icon or an emoji in front helps you tell them apart." },
        { q: "How do I use bold or fancy letters in a group name?", a: "WhatsApp’s own bold signs don’t work in names. Special letters from other alphabets do, but screen readers and search may not recognise them. An emoji at the start or end does the job more safely." },
        { q: "What should I call a business group?", a: "Use your business name and what people get, such as “Rosa Bakery Early Orders”. A joke name is fun for staff, but customers need to see at once why they’re in the group." },
      ]}
    >
      <section>
        <h2>Names for a group of 3 or 4 friends</h2>
        <p>Small groups suit names that count. For three: Three’s a Crowd, Triple Trouble, The Tricycle, Third Wheel Included, Two Drivers One Map. For four: The Fourcast, Four Get It, Square Meal, Table for Four, The Fantastic Bore.</p>
      </section>
      <section>
        <h2>What makes a name stick</h2>
        <ul>
          <li><b>An inside joke.</b> The best names come from something that happened. Scroll back through your chat for a line everyone remembers.</li>
          <li><b>Two or three words.</b> They show in full in the chat list and in notifications.</li>
          <li><b>Nothing you’d hide.</b> The name appears on lock screens, so think of the person whose boss is next to them.</li>
          <li><b>A date, if it ends.</b> “Goa March 2027” tells everyone when they can leave without hurting anyone’s feelings.</li>
        </ul>
      </section>
      <section>
        <h2>Ready to invite people?</h2>
        <p>Copy the group’s invite link and turn it into a <Link href="/tools/whatsapp-qr-code-generator">QR code</Link> for a poster, a classroom or a wedding table.</p>
      </section>
    </ToolPage>
  );
}
