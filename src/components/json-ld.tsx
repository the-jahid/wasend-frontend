import { faqs, features, pricing, site, steps } from "@/lib/site";

const { url } = site;

/** The company, for the home page and /about. Other pages point to it by its @id. */
export const organization = {
  "@type": "Organization",
  "@id": `${url}/#organization`,
  name: site.name,
  url,
  logo: { "@type": "ImageObject", url: `${url}${site.logoPath}` },
  description: site.summary,
  disambiguatingDescription: site.notToBeConfusedWith,
};

export function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": `${url}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: site.title,
        description: site.description,
        inLanguage: "en",
        isPartOf: { "@id": `${url}/#website` },
        about: { "@id": `${url}/#software` },
        primaryImageOfPage: { "@type": "ImageObject", url: `${url}/opengraph-image` },
        dateModified: site.lastUpdated,
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}/#software`,
        name: site.name,
        url,
        description: site.summary,
        disambiguatingDescription: site.notToBeConfusedWith,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "WhatsApp AI chatbot builder",
        operatingSystem: "Web browser",
        offers: {
          "@type": "Offer",
          price: pricing.monthly,
          priceCurrency: pricing.currency,
          description: `${pricing.price} per month per agent with unlimited AI replies. The first ${pricing.freeReplies} AI replies are free.`,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: pricing.monthly,
            priceCurrency: pricing.currency,
            unitCode: "MON",
            unitText: "month per agent",
          },
        },
        featureList: features.map((f) => `${f.title}: ${f.text}`),
        publisher: { "@id": `${url}/#organization` },
      },
      {
        "@type": "HowTo",
        "@id": `${url}/#howto`,
        name: "How to make a WhatsApp AI chatbot",
        description: "Set up a WhatsApp AI chatbot with Wasend in three steps, without code or the WhatsApp Business API.",
        step: steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.text,
          url: `${url}/#how-it-works`,
        })),
      },
      // Google stopped showing FAQ results in May 2026. This is for the other engines that read it.
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return <StructuredData data={graph} />;
}

export function StructuredData({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
