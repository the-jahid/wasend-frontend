import { socialCard } from "@/components/social-card";
import { blogPosts } from "@/lib/blog";

/** The page that lists every post. */
const HUB = { slug: "all", name: "WhatsApp AI chatbot guides", summary: "How to make one, what it costs and what the rules say" };
const cards = [HUB, ...blogPosts];

export async function GET(_request: Request, { params }: RouteContext<"/opengraph-image/blog/[slug]">) {
  const { slug } = await params;
  const card = cards.find((entry) => entry.slug === slug);
  if (!card) return new Response("Not found", { status: 404 });
  return socialCard({ title: card.name, line: card.summary, foot: "Wasend guides" });
}
