import type { Metadata } from "next";
import { company } from "@/content/company";

export const siteUrl = company.url;

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${company.name}`, description, url: path, type: "website" },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#org`,
    name: company.name,
    slogan: company.tagline,
    url: siteUrl,
    logo: `${siteUrl}/logo-icon.svg`,
    email: company.email,
    telephone: company.people.map((p) => p.phone),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.line1}, ${company.address.line2}`,
      addressLocality: company.address.city,
      postalCode: company.address.postalCode,
      addressRegion: company.address.region,
      addressCountry: company.address.country,
    },
    openingHours: company.hoursSchema,
    areaServed: [...company.areas.map((a) => ({ "@type": "City", name: a })), { "@type": "Country", name: "India" }],
    founder: company.people.map((p) => ({ "@type": "Person", name: p.name, ...(p.role ? { jobTitle: p.role } : {}) })),
    ...(company.social.length ? { sameAs: company.social.map((s) => s.href) } : {}),
    identifier: [{ "@type": "PropertyValue", name: "Udyam (MSME) registration", value: company.registrations.msme }],
    description:
      "CRM and ERP software, business process automation, data analytics dashboards, restaurant management systems, custom software and websites for businesses in Mumbai, Thane and Navi Mumbai.",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${siteUrl}${it.path}` })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
