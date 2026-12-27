import { socialCard } from "@/components/social-card";
import { freeTools } from "@/lib/free-tools";

/** The page that lists every tool. */
const HUB = { slug: "all", name: "Free WhatsApp tools", summary: `${freeTools.length} tools that run in your browser` };
const cards = [HUB, ...freeTools];

export async function GET(_request: Request, { params }: RouteContext<"/opengraph-image/tools/[slug]">) {
  const { slug } = await params;
  const card = cards.find((entry) => entry.slug === slug);
  if (!card) return new Response("Not found", { status: 404 });
  return socialCard({ title: card.name, line: card.summary, foot: "Free · No sign-up · No app" });
}
