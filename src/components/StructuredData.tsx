import { ORGANIZATION, SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

const SERVICES = [
  "Metadata Intelligence",
  "Data Governance",
  "AML/CFT Compliance",
  "Regulatory Compliance Consulting",
  "Digital Forensics",
];

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: ORGANIZATION.name,
    legalName: ORGANIZATION.legalName,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    logo: ORGANIZATION.logo,
    image: ORGANIZATION.logo,
    telephone: ORGANIZATION.telephone,
    email: ORGANIZATION.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: ORGANIZATION.address.streetAddress,
      addressLocality: ORGANIZATION.address.addressLocality,
      addressCountry: ORGANIZATION.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: ORGANIZATION.geo.latitude,
      longitude: ORGANIZATION.geo.longitude,
    },
    hasMap: ORGANIZATION.mapUrl,
    sameAs: [ORGANIZATION.mapUrl],
    areaServed: [
      { "@type": "City", name: "Lagos" },
      { "@type": "Country", name: "Nigeria" },
      { "@type": "Place", name: "Africa" },
    ],
    knowsAbout: [
      ...SERVICES,
      "CAC compliance",
      "Bureau of Public Procurement (BPP) compliance",
      "NSITF registration",
      "PENCOM pension compliance",
      "Industrial Training Fund (ITF) compliance",
      "SCUML registration",
      "Nigeria Revenue Service tax compliance",
      "Nigeria Data Protection Act compliance",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Compliance and Data Governance Services",
      itemListElement: SERVICES.map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          provider: { "@type": "Organization", name: SITE_NAME },
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
