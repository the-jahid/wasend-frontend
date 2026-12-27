import { ALargeSmall, Globe, LayoutTemplate, Link2, ListChecks, MessageCircle, MessageSquarePlus, PanelBottom, QrCode, UsersRound, type LucideIcon } from "lucide-react";
import type { FreeToolSlug } from "@/lib/free-tools";

const icons: Record<FreeToolSlug, LucideIcon> = {
  "whatsapp-link-generator": Link2,
  "whatsapp-qr-code-generator": QrCode,
  "send-whatsapp-without-saving-number": MessageSquarePlus,
  "whatsapp-button-generator": PanelBottom,
  "whatsapp-country-code-finder": Globe,
  "whatsapp-number-validator": ListChecks,
  "whatsapp-text-formatter": ALargeSmall,
  "whatsapp-greeting-message-generator": MessageCircle,
  "whatsapp-message-template-generator": LayoutTemplate,
  "whatsapp-group-name-generator": UsersRound,
};

export function ToolIcon({ slug, size = 24 }: { slug: string; size?: number }) {
  const Component = icons[slug as FreeToolSlug];
  return <Component aria-hidden="true" size={size} strokeWidth={1.8} />;
}
