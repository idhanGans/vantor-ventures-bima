import Script from "next/script";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Vantor Ventures",
    url: "https://vantorventures.com",
    description: "Premium media buying and entertainment ecosystem",
    sameAs: [
      "https://linkedin.com/company/vantorventures",
      "https://twitter.com/vantorventures",
    ],
  };

  return (
    <Script
      id="organization-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const itemList = items.map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: item.name,
    item: item.url,
  }));

  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: itemList,
  };

  return (
    <Script
      id={`breadcrumb-${items.length}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url?: string;
}) {
  const data: Record<string, string> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
  };

  if (url) data.url = url;

  return (
    <Script
      id={`service-${name}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const StructuredData = null;

export default StructuredData;
