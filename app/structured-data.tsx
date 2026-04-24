import { siteConfig } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteConfig.url}/#profile`,
      url: siteConfig.url,
      name: siteConfig.title,
      description: siteConfig.longDescription,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      mainEntity: { "@id": `${siteConfig.url}/#person` },
      about: { "@id": `${siteConfig.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      url: siteConfig.url,
      jobTitle: siteConfig.jobTitle,
      description: siteConfig.longDescription,
      image: siteConfig.image,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      sameAs: siteConfig.sameAs,
      knowsAbout: siteConfig.knowsAbout,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nairobi",
        addressCountry: "Kenya",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "work",
          email: siteConfig.email,
          telephone: siteConfig.phone,
          url: siteConfig.url,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${siteConfig.url}/#services`,
      name: "Software engineering and systems architecture",
      description:
        "Software engineering, systems architecture, founding engineer support, backend, web, and mobile product development, fintech integrations, API design, and startup MVP delivery.",
      provider: { "@id": `${siteConfig.url}/#person` },
      areaServed: "Worldwide",
      audience: [
        { "@type": "Audience", audienceType: "Startup founders" },
        { "@type": "Audience", audienceType: "Product teams" },
        { "@type": "Audience", audienceType: "Fintech teams" },
      ],
      serviceType: [
        "Founding engineer support",
        "Senior software engineering",
        "Systems architecture",
        "Backend platform engineering",
        "Web platform engineering",
        "Mobile app engineering",
        "API and integration engineering",
      ],
    },
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
