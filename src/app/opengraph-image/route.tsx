import { socialCard } from "@/components/social-card";
import { pricing } from "@/lib/site";

export function GET() {
  return socialCard({
    title: "WhatsApp AI Chatbot Builder",
    line: `No code · No API · ${pricing.freeReplies} AI replies free`,
    foot: "Scan a QR code and let AI answer your customers on WhatsApp",
  });
}
