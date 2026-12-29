import { baseUrl, siteName } from "@/lib/library";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Keep text containing HTML from closing the script element.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }}/>;
}

export function WebsiteData() {
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: baseUrl.href,
    inLanguage: "en-IN",
  }}/>;
}

type BreadcrumbProps = {
  section: "subjects" | "companies";
  name: string;
  slug: string;
};

export function BreadcrumbData({ section, name, slug }: BreadcrumbProps) {
  const sectionName = section === "subjects" ? "Subject library" : "Company study paths";
  const items = [
    { name: siteName, path: "/" },
    { name: sectionName, path: `/${section}` },
    { name, path: `/${section}/${slug}` },
  ];
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, baseUrl).href,
    })),
  }}/>;
}
