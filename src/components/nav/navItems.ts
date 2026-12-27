export type NavIconName =
  | "grid"
  | "phone"
  | "book"
  | "wrench"
  | "chat"
  | "message"
  | "groups"
  | "orders"
  | "follow-ups";

// The sidebar heading an item sits under. Overview sits above them, alone.
export type NavGroup = "Assistant" | "Customers";

export type NavItem = {
  label: string;
  icon: NavIconName;
  group?: NavGroup;
  href: string;
};

// The assistant and what it needs to answer first (user ask 2026-12-27), then
// the people writing in and what they ordered.
export const navItems: NavItem[] = [
  { label: "Overview", icon: "grid", href: "/dashboard/overview" },
  { label: "Chat Agents", icon: "chat", group: "Assistant", href: "/dashboard/chat" },
  { label: "Phone Numbers", icon: "phone", group: "Assistant", href: "/dashboard/phone-numbers" },
  { label: "Knowledge Base", icon: "book", group: "Assistant", href: "/dashboard/knowledge-base" },
  { label: "Tools", icon: "wrench", group: "Assistant", href: "/dashboard/tools" },
  // The account's whole chat inbox; the same threads are also readable per
  // agent in the editor's Conversation tab.
  { label: "Conversations", icon: "message", group: "Customers", href: "/dashboard/conversations" },
  // What the agents' Take Order tool has placed.
  { label: "Orders", icon: "orders", group: "Customers", href: "/dashboard/orders" },
  { label: "Follow-ups", icon: "follow-ups", group: "Customers", href: "/dashboard/follow-ups" },
  // The WhatsApp groups a number is in, each with its own AI switch.
  { label: "Groups", icon: "groups", group: "Customers", href: "/dashboard/groups" },
];

export const navGroups: Array<NavGroup | undefined> = [undefined, "Assistant", "Customers"];
