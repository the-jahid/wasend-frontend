/** Limits and rules from Meta's template documentation, read on 27 December 2026. */
export const TEMPLATE_LIMITS = { name: 512, header: 60, body: 1024, footer: 60, button: 40, buttons: 10, links: 2, phones: 1 } as const;

export type TemplateButton = { type: "QUICK_REPLY" | "URL" | "PHONE_NUMBER"; text: string; value: string };
export type Template = {
  name: string;
  category: "UTILITY" | "MARKETING";
  language: string;
  header: string;
  body: string;
  footer: string;
  buttons: TemplateButton[];
  /** Example values, by variable number. The header's own variable is under "header". */
  samples: Record<string, string>;
};

export const templateLanguages = [
  { value: "en", label: "English" },
  { value: "en_US", label: "English (US)" },
  { value: "en_GB", label: "English (UK)" },
  { value: "es", label: "Spanish" },
  { value: "es_MX", label: "Spanish (Mexico)" },
  { value: "pt_BR", label: "Portuguese (Brazil)" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "it", label: "Italian" },
  { value: "hi", label: "Hindi" },
  { value: "bn", label: "Bengali" },
  { value: "ur", label: "Urdu" },
  { value: "ar", label: "Arabic" },
  { value: "id", label: "Indonesian" },
  { value: "tr", label: "Turkish" },
] as const;

const VARIABLE = /\{\{(\d+)\}\}/g;
export const variablesIn = (text: string) => [...new Set([...text.matchAll(VARIABLE)].map((match) => Number(match[1])))].sort((a, b) => a - b);
export const templateName = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+/, "").slice(0, TEMPLATE_LIMITS.name);
/** Shows a variable as its example, or as it is written while there is none. */
export const fillIn = (text: string, sample: (variable: string) => string) => text.replace(VARIABLE, (whole, number: string) => sample(number) || whole);

/** What Meta would turn down, in plain words. */
export function templateProblems({ name, header, body, footer, buttons, samples }: Template) {
  const problems: string[] = [];
  const over = (label: string, text: string, limit: number) => {
    if (text.length > limit) problems.push(`${label} is ${text.length - limit} characters too long.`);
  };
  if (!name) problems.push("Give the template a name.");
  if (!body.trim()) problems.push("Write the message text. It’s the only part every template needs.");
  over("The header", header, TEMPLATE_LIMITS.header);
  over("The message", body, TEMPLATE_LIMITS.body);
  over("The footer", footer, TEMPLATE_LIMITS.footer);

  const numbers = variablesIn(body);
  if (numbers.some((number, i) => number !== i + 1)) problems.push("Number the variables in order: {{1}}, then {{2}}, with none left out.");
  if (/^\s*\{\{\d+\}\}|\{\{\d+\}\}\s*$/.test(body)) problems.push("The message can’t start or end with a variable. Add a word or a full stop.");
  if (/\{\{(?!\d+\}\})|(?<!\{\{\d+)\}\}/.test(`${header}${body}`)) problems.push("A variable is written the wrong way. It should look like {{1}}.");
  if (variablesIn(header).length > 1 || (variablesIn(header).length === 1 && variablesIn(header)[0] !== 1)) problems.push("The header can hold one variable, and it has to be {{1}}.");
  if (/[*_~`]/.test(header)) problems.push("The header can’t have formatting signs such as * or _.");
  if (/\{\{/.test(footer)) problems.push("The footer can’t have variables.");
  if (numbers.some((number) => !samples[number]?.trim()) || (variablesIn(header).length && !samples.header?.trim())) problems.push("Add an example for every variable. Meta’s reviewers need them.");
  const words = body.replace(VARIABLE, "").split(/\s+/).filter(Boolean).length;
  if (numbers.length && words < numbers.length * 3) problems.push("There are many variables for such a short message. Add more words around them.");

  for (const { type, text, value } of buttons) {
    if (!text.trim()) problems.push("Every button needs a label.");
    over(`The button “${text}”`, text, TEMPLATE_LIMITS.button);
    if (type === "URL" && !/^https?:\/\/\S+\.\S+/.test(value)) problems.push(`The link for “${text || "the button"}” should start with https://`);
    if (type === "PHONE_NUMBER" && !/^\+?\d{7,20}$/.test(value.replace(/[\s()-]/g, ""))) problems.push(`Add a phone number with its country code for “${text || "the button"}”.`);
  }
  return [...new Set(problems)];
}

/** The body of the request that creates the template: POST /{account id}/message_templates */
export function templateJson({ name, category, language, header, body, footer, buttons, samples }: Template) {
  const numbers = variablesIn(body);
  const components: object[] = [];
  if (header.trim()) {
    components.push({ type: "HEADER", format: "TEXT", text: header.trim(), ...(variablesIn(header).length ? { example: { header_text: [samples.header ?? ""] } } : {}) });
  }
  components.push({ type: "BODY", text: body.trim(), ...(numbers.length ? { example: { body_text: [numbers.map((number) => samples[number] ?? "")] } } : {}) });
  if (footer.trim()) components.push({ type: "FOOTER", text: footer.trim() });
  if (buttons.length) {
    // Meta wants quick replies side by side, not mixed in with the other buttons.
    const ordered = [...buttons.filter(({ type }) => type === "QUICK_REPLY"), ...buttons.filter(({ type }) => type !== "QUICK_REPLY")];
    components.push({
      type: "BUTTONS",
      buttons: ordered.map(({ type, text, value }) => ({
        type,
        text: text.trim(),
        ...(type === "URL" ? { url: value.trim() } : type === "PHONE_NUMBER" ? { phone_number: value.replace(/[^\d+]/g, "") } : {}),
      })),
    });
  }
  return JSON.stringify({ name: name.replace(/_+$/, ""), language, category, components }, null, 2);
}

type Starter = { label: string; template: Omit<Template, "language"> };
const reply = (text: string): TemplateButton => ({ type: "QUICK_REPLY", text, value: "" });

export const templateStarters: Starter[] = [
  {
    label: "Order confirmed",
    template: {
      name: "order_confirmed", category: "UTILITY", header: "Your order is confirmed", footer: "",
      body: "Hi {{1}}, thank you for your order.\n\nOrder number: {{2}}\nTotal: {{3}}\n\nWe’ll message you again when it’s on its way.",
      buttons: [reply("Change my order")], samples: { 1: "Sara", 2: "10452", 3: "$48.00" },
    },
  },
  {
    label: "Out for delivery",
    template: {
      name: "out_for_delivery", category: "UTILITY", header: "", footer: "",
      body: "Hi {{1}}, your order {{2}} is out for delivery and should arrive today between {{3}}. Please keep your phone nearby.",
      buttons: [{ type: "URL", text: "Track my order", value: "https://example.com/track" }], samples: { 1: "Sara", 2: "10452", 3: "2 pm and 4 pm" },
    },
  },
  {
    label: "Appointment reminder",
    template: {
      name: "appointment_reminder", category: "UTILITY", header: "Appointment reminder", footer: "",
      body: "Hello {{1}}, this is a reminder of your appointment on {{2}} at {{3}}. Please let us know if you can come.",
      buttons: [reply("I’ll be there"), reply("Change the time")], samples: { 1: "Omar", 2: "Monday 11 January", 3: "10:30" },
    },
  },
  {
    label: "Payment due",
    template: {
      name: "payment_due", category: "UTILITY", header: "", footer: "",
      body: "Hello {{1}}, invoice {{2}} for {{3}} is due on {{4}}. If you’ve already paid, you can ignore this message.",
      buttons: [{ type: "URL", text: "See the invoice", value: "https://example.com/invoice" }], samples: { 1: "Omar", 2: "INV-207", 3: "$120.00", 4: "15 January" },
    },
  },
  {
    label: "Offer",
    template: {
      name: "weekend_offer", category: "MARKETING", header: "A treat for the weekend", footer: "Tap Stop offers to hear from us less.",
      body: "Hi {{1}}! Until {{2}}, you get {{3}} off everything in our shop. Show this message at the till, or use the button to order online.",
      buttons: [reply("Stop offers"), { type: "URL", text: "Shop now", value: "https://example.com/shop" }], samples: { 1: "Sara", 2: "Sunday evening", 3: "20%" },
    },
  },
  {
    label: "Back in stock",
    template: {
      name: "back_in_stock", category: "MARKETING", header: "", footer: "",
      body: "Good news, {{1}}! The {{2}} you asked about is back in stock. We can hold one for you until {{3}} if you’d like.",
      buttons: [reply("Hold one for me"), reply("No, thanks")], samples: { 1: "Sara", 2: "blue ceramic lamp", 3: "Friday" },
    },
  },
];
