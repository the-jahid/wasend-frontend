export const messageKinds = [
  { value: "greeting", label: "Greeting" },
  { value: "away", label: "Away" },
  { value: "holiday", label: "Holiday" },
  { value: "quick", label: "Quick replies" },
] as const;
export type MessageKind = (typeof messageKinds)[number]["value"];

export const tones = [
  { value: "friendly", label: "Friendly" },
  { value: "professional", label: "Professional" },
  { value: "short", label: "Short" },
] as const;
export type Tone = (typeof tones)[number]["value"];

export type Details = {
  business: string;
  help: string;
  hours: string;
  back: string;
};

export type Written = { label: string; text: string };

type Write = (d: Details) => string;

// Every text also has to read well when a box is left empty, so the words around
// a detail only appear together with it.
const from = ({ business }: Details, before: string) => (business ? `${before}${business}` : "");

const greeting: Record<Tone, Write[]> = {
  friendly: [
    (d) => `Hi there! 👋 Thanks for ${d.business ? `messaging ${d.business}` : "your message"}. ${d.help ? `We can help with ${d.help}.` : "How can we help?"}\n\nTell us what you need and we’ll reply as soon as we can.`,
    (d) => `Hello and welcome${from(d, " to ")}! 😊\n\n${d.help ? `Ask us anything about ${d.help}.` : "Ask us anything."} ${d.hours ? `We answer messages ${d.hours}.` : "We usually answer quickly."}`,
    (d) => `Hey! You’ve reached ${d.business || "us"}. 🙌 What can we do for you today?${d.help ? `\n\nPeople often write to us about ${d.help}.` : ""}`,
  ],
  professional: [
    (d) => `Thank you for contacting ${d.business || "us"}. ${d.help ? `We can assist you with ${d.help}.` : "We will be glad to assist you."}\n\nPlease tell us how we can help, and a member of our team will reply shortly.`,
    (d) => `Welcome${from(d, " to ")}.\n\nTo help us answer faster, please send:\n1. Your name\n2. What you need\n3. When you need it${d.hours ? `\n\nOur team is available ${d.hours}.` : ""}`,
    (d) => `Good day, and thank you for your message.${from(d, " You are now in contact with ") ? `${from(d, " You are now in contact with ")}.` : ""} ${d.help ? `For ${d.help}, please share the details here.` : "Please share the details of your request here."} We will respond as soon as possible.`,
  ],
  short: [
    (d) => `Hi! Thanks for ${d.business ? `messaging ${d.business}` : "your message"}. How can we help?`,
    (d) => `Hello from ${d.business || "the team"}. ${d.help ? `Need help with ${d.help}?` : "What do you need?"} Just ask.`,
    (d) => `Welcome${from(d, " to ")}! Send us your question and we’ll get back to you.`,
  ],
};

const away: Record<Tone, Write[]> = {
  friendly: [
    (d) => `Hi! 👋 Thanks for your message. ${d.business || "Our team"} is closed right now${d.hours ? `, but we’re here ${d.hours}` : ""}.\n\nLeave your question and we’ll answer when we’re back.`,
    (d) => `You’ve caught us after hours! 🌙 ${d.hours ? `We’re open ${d.hours}.` : "We’ll be back soon."}\n\nTell us what you need${d.help ? `, whether it’s ${d.help},` : ""} and you’ll be first in line.`,
    (d) => `Thanks for writing${from(d, " to ")}! We’re away from the phone at the moment. Send us the details now, and we’ll pick it up as soon as we’re back. 😊`,
  ],
  professional: [
    (d) => `Thank you for contacting ${d.business || "us"}. Our office is currently closed.${d.hours ? ` Our working hours are ${d.hours}.` : ""}\n\nPlease leave your name and your question, and we will reply on the next working day.`,
    (d) => `Thank you for your message. We are not available at the moment${d.hours ? ` and will respond during our opening hours, ${d.hours}` : " and will respond as soon as we return"}.${from(d, "\n\nKind regards,\n")}`,
    (d) => `We have received your message and will answer it ${d.hours ? `when we reopen. ${d.business || "We"} ${d.business ? "is" : "are"} open ${d.hours}` : "as soon as our team is back"}.\n\nIf you wish to ${d.help ? `ask about ${d.help}` : "place a request"}, please include the details so that we can prepare our reply.`,
  ],
  short: [
    (d) => `We’re closed right now. ${d.hours ? `Open ${d.hours}.` : "Back soon."} Leave a message and we’ll reply.`,
    (d) => `Thanks for your message! ${d.business || "We"} ${d.business ? "is" : "are"} away. We’ll reply when we’re back${d.hours ? ` (${d.hours})` : ""}.`,
    () => "Got your message. We’re offline now and will answer as soon as we can.",
  ],
};

const holiday: Record<Tone, Write[]> = {
  friendly: [
    (d) => `Hi! 🎉 ${d.business || "Our team"} is taking a short break${d.back ? ` and will be back on ${d.back}` : ""}.\n\nLeave us a message and we’ll answer everyone when we return. Thanks for waiting!`,
    (d) => `Happy holidays${from(d, " from ")}! 🌟 We’re closed for now${d.back ? ` and open again on ${d.back}` : ""}. Send your question and we’ll get to it first thing.`,
  ],
  professional: [
    (d) => `Thank you for your message. ${d.business || "Our office"} is closed for the holidays${d.back ? ` and will reopen on ${d.back}` : ""}.\n\nMessages will be answered in the order we received them once we return.`,
    (d) => `Please note that we are closed for the holidays${d.back ? ` until ${d.back}` : ""}. Orders and requests sent during this time will be handled when we reopen.${from(d, "\n\nKind regards,\n")}`,
  ],
  short: [
    (d) => `We’re on holiday${d.back ? ` until ${d.back}` : ""}. We’ll reply when we’re back!`,
    (d) => `Closed for the holidays.${d.back ? ` Back on ${d.back}.` : ""} Leave a message.`,
  ],
};

/** The label is the shortcut to save each reply under. */
const quick: Record<Tone, [string, Write][]> = {
  friendly: [
    ["/hours", (d) => `We’re open ${d.hours || "[days and times]"}. Come and see us any time in between! 😊`],
    ["/price", () => "Thanks for asking! The price is [price], and that includes [what’s included]. Would you like one?"],
    ["/address", () => "You’ll find us at [address]. 📍 Here’s the map: [link]"],
    ["/delivery", () => "Yes, we deliver! 🚚 It costs [amount] and takes about [time]. What’s your address?"],
    ["/pay", () => "You can pay by [ways to pay]. Send us a screenshot when it’s done and we’ll get started."],
    ["/thanks", (d) => `Thank you so much! 💙 It was a pleasure${d.business ? `. Everyone at ${d.business} says hi` : ""}.`],
  ],
  professional: [
    ["/hours", (d) => `Our opening hours are ${d.hours || "[days and times]"}.`],
    ["/price", () => "Thank you for your interest. The price is [price], including [what’s included]. Please let us know if you would like to go ahead."],
    ["/address", () => "Our address is [address]. You can open it on the map here: [link]"],
    ["/delivery", () => "We deliver to [areas]. Delivery costs [amount] and takes [time]. Please send us your full address to confirm."],
    ["/pay", () => "We accept [ways to pay]. Please send proof of payment here, and we will confirm your order."],
    ["/thanks", (d) => `Thank you for choosing ${d.business || "us"}. Please contact us here if you need anything else.`],
  ],
  short: [
    ["/hours", (d) => `Open ${d.hours || "[days and times]"}.`],
    ["/price", () => "It’s [price]. Want one?"],
    ["/address", () => "We’re at [address]: [link]"],
    ["/delivery", () => "Delivery is [amount], about [time]. Your address?"],
    ["/pay", () => "Pay by [ways to pay], then send the receipt here."],
    ["/thanks", () => "Thank you! See you soon."],
  ],
};

export function writeMessages(kind: MessageKind, tone: Tone, details: Details): Written[] {
  const d = Object.fromEntries(Object.entries(details).map(([key, value]) => [key, value.trim().replace(/[.\s]+$/, "")])) as Details;
  if (kind === "quick") return quick[tone].map(([label, write]) => ({ label, text: write(d) }));
  return { greeting, away, holiday }[kind][tone].map((write, i) => ({ label: `Option ${i + 1}`, text: write(d).replace(/ {2,}/g, " ") }));
}
