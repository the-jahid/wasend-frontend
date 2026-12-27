import Link from "next/link";
import { StructuredData } from "@/components/json-ld";
import { ToolIcon } from "@/components/free-tools/tool-icon";
import { breadcrumbData, Breadcrumbs, ProductPitch } from "@/components/free-tools/tool-page";
import { freeTools, toolGroups, toolPath, toolsHub } from "@/lib/free-tools";
import { site } from "@/lib/site";
import { hubMetadata } from "@/lib/tool-metadata";

export const metadata = hubMetadata;

export default function ToolsHub() {
  return (
    <main id="main" className="tool-main">
      <header className="wrap tool-head">
        <Breadcrumbs />
        <h1>Free WhatsApp tools</h1>
        <p>
          Links, QR codes, country codes and messages for WhatsApp. There’s nothing to install and no sign-up, and what you type
          stays in your browser.
        </p>
      </header>
      <div className="wrap hub">
        {toolGroups.map((group) => (
          <section key={group.id} aria-labelledby={`group-${group.id}`}>
            <div>
              <h2 id={`group-${group.id}`}>{group.title}</h2>
              <p>{group.text}</p>
            </div>
            <ul>
              {freeTools.filter((tool) => tool.group === group.id).map((tool) => (
                <li key={tool.slug}>
                  <Link href={toolPath(tool)}>
                    <ToolIcon slug={tool.slug} />
                    <span><strong>{tool.name}</strong><small>{tool.summary}</small></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="wrap"><ProductPitch /></div>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${site.url}/tools#page`,
              url: `${site.url}/tools`,
              name: toolsHub.title,
              description: toolsHub.description,
              inLanguage: "en",
              isPartOf: { "@id": `${site.url}/#website` },
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: freeTools.length,
                itemListElement: freeTools.map((tool, i) => ({ "@type": "ListItem", position: i + 1, name: tool.name, url: `${site.url}${toolPath(tool)}` })),
              },
            },
            breadcrumbData([{ name: "Home", path: "/" }, { name: "Free tools", path: "/tools" }]),
          ],
        }}
      />
    </main>
  );
}
