import type { Overview } from "@/lib/overview";

// Made-up rows for pages with nothing in them yet (user ask 2026-12-27). One
// small bag shop runs through all of them. Phone numbers are from the 555-01xx
// block, which is reserved for fiction, so none belongs to a real person.

export type ExampleRow = {
  name: string;
  sub: string;
  chip: string;
  tone?: "solid" | "amber" | "rose";
  /** A chat, starting with the customer and taking turns. */
  messages?: string[];
  facts?: Array<[label: string, value: string]>;
};

export const exampleAgents: ExampleRow[] = [
  { name: "Shop assistant", sub: "Main shop · +1 202 555 0110", chip: "Live", facts: [["Prompt", "Answer questions about our bags, prices and delivery. Take the order when the customer is ready."], ["Knowledge bases", "2"], ["Take Order", "On"]] },
  { name: "Repairs desk", sub: "Repairs · +1 202 555 0126", chip: "Live", facts: [["Prompt", "Ask what is broken, ask for a photo and offer a drop-off time."], ["Knowledge bases", "1"], ["Take Order", "Off"]] },
  { name: "Weekend helper", sub: "No number linked", chip: "Paused", tone: "amber", facts: [["Prompt", "Tell customers we are closed and when we open again."], ["Knowledge bases", "0"], ["Take Order", "Off"]] },
];

export const exampleNumbers: ExampleRow[] = [
  { name: "Main shop", sub: "WhatsApp · +1 202 555 0110", chip: "Connected", facts: [["Answered by", "Shop assistant"], ["Last connected", "Today"]] },
  { name: "Repairs", sub: "WhatsApp · +1 202 555 0126", chip: "Connected", facts: [["Answered by", "Repairs desk"], ["Last connected", "Today"]] },
  { name: "Old phone", sub: "WhatsApp · +1 202 555 0138", chip: "Disconnected", tone: "amber", facts: [["Answered by", "No agent"], ["Last connected", "3 weeks ago"]] },
];

export const exampleKnowledgeBases: ExampleRow[] = [
  { name: "Products and prices", sub: "2 sources", chip: "Ready", facts: [["Text", "Price list"], ["File", "catalogue.pdf"]] },
  { name: "Delivery and returns", sub: "1 source", chip: "Ready", facts: [["Text", "Delivery takes 2 to 3 days. Returns are free for 14 days."]] },
  { name: "Opening hours", sub: "1 source", chip: "Indexing", tone: "amber", facts: [["Text", "Monday to Saturday, 9:00 to 18:00"]] },
];

export const exampleTools: ExampleRow[] = [
  { name: "check_stock", sub: "API Request", chip: "GET", facts: [["What it does", "Looks up how many of a product are left"], ["The agent fills in", "product"]] },
  { name: "book_repair", sub: "API Request", chip: "POST", facts: [["What it does", "Books a drop-off time for a repair"], ["The agent fills in", "name, day, time"]] },
];

export const exampleConversations: ExampleRow[] = [
  { name: "Sofia Marino", sub: "+1 202 555 0143 · 2 min ago", chip: "AI replied", messages: ["Hi, is the blue backpack still available?", "Hi Sofia! Yes, the blue one is in stock at $39. Would you like one?", "How long does delivery take?", "2 to 3 days. Shall I put one aside for you?"] },
  { name: "Tom Becker", sub: "+1 202 555 0157 · 18 min ago", chip: "Human needed", tone: "rose", messages: ["My zip broke after a week. I want my money back.", "I'm sorry about that, Tom. I've asked a colleague to look at your refund. They will write to you here."] },
  { name: "Emma Clarke", sub: "+1 202 555 0162 · 1 h ago", chip: "AI replied", messages: ["Can I order two of the small tote bags?", "Of course! Two small tote bags come to $48. What name and address should I use?", "Emma Clarke, 12 Lake Road", "Thank you, Emma. Your order is placed."] },
  { name: "Lucas Pereira", sub: "+1 202 555 0175 · 3 h ago", chip: "AI off", tone: "amber", messages: ["Are you open on Saturday?", "Yes, from 9:00 to 18:00. See you then!"] },
];

export const exampleOrders: ExampleRow[] = [
  { name: "#1048 · Emma Clarke", sub: "2 × Small tote bag · 1 h ago", chip: "New", tone: "solid", facts: [["Phone", "+1 202 555 0162"], ["Delivery address", "12 Lake Road"], ["Taken by", "Shop assistant"]] },
  { name: "#1047 · Aisha Khan", sub: "1 × Blue backpack · 5 h ago", chip: "Processing", tone: "amber", facts: [["Phone", "+1 202 555 0181"], ["Delivery address", "4 Mill Street"], ["Taken by", "Shop assistant"]] },
  { name: "#1046 · Marco Rossi", sub: "1 × Leather wallet · yesterday", chip: "Completed", facts: [["Phone", "+1 202 555 0194"], ["Delivery address", "Picked up in the shop"], ["Taken by", "Shop assistant"]] },
];

export const exampleGroups: ExampleRow[] = [
  { name: "VIP customers", sub: "48 members · Main shop", chip: "AI on", facts: [["When it answers", "When someone tags your number or replies to it"], ["Posting", "Can post"]] },
  { name: "Neighbourhood market", sub: "212 members · Main shop", chip: "AI off", tone: "amber", facts: [["When it answers", "Never, until you switch it on"], ["Posting", "Can post"]] },
];

export const exampleFollowUps: ExampleRow[] = [
  { name: "Lucas Pereira", sub: "Asked about a price yesterday, no order yet", chip: "Draft", messages: ["How much is the leather wallet?", "The leather wallet is $29.", "Thanks, let me think", "Hi Lucas! Do you still have questions about the leather wallet? Happy to help."] },
  { name: "Aisha Khan", sub: "Did not choose a pickup day", chip: "Sent", tone: "solid", messages: ["I'd like to pick it up myself", "Hi Aisha! Which day suits you for picking up your backpack?"] },
  { name: "Emma Clarke", sub: "Already ordered, so nothing is sent", chip: "Skipped", tone: "amber", facts: [["Why", "The customer's order is confirmed"]] },
];

/** Nothing has happened in the account in the last two weeks. */
export function isOverviewEmpty(data: Overview) {
  return (
    data.recent.length === 0 &&
    [data.replies, data.replies_prev, data.incoming, data.active_conversations, data.active_conversations_prev, data.new_contacts, data.new_contacts_prev, data.orders, data.orders_prev].every((n) => n === 0)
  );
}

/** A busy week on the account's own dates. */
export function exampleOverview(data: Overview): Overview {
  const replies = [38, 52, 47, 81, 64, 29, 57];
  const minutesAgo = [2, 18, 60, 180];
  const days = data.days.map((day, index) => ({ ...day, replies: replies[index % 7], incoming: replies[index % 7] - 4 }));
  const sum = (key: "replies" | "incoming") => days.reduce((total, day) => total + day[key], 0);
  return {
    ...data,
    days,
    replies: sum("replies"),
    replies_prev: 311,
    incoming: sum("incoming"),
    active_conversations: 46,
    active_conversations_prev: 41,
    new_contacts: 19,
    new_contacts_prev: 16,
    orders: 12,
    orders_prev: 9,
    recent: exampleConversations.map((row, index) => ({
      id: `example-${index}`,
      peer_name: row.name,
      peer_phone: null,
      ai_reply_enabled: row.chip === "AI replied",
      last_message_role: "assistant",
      last_message_at: new Date(Date.now() - minutesAgo[index] * 60_000).toISOString(),
      preview: row.messages?.at(-1) ?? null,
    })),
  };
}
