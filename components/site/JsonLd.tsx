import { contact } from "@/content/site";
import { SITE_URL } from "@/lib/site";

function Script({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** 給搜尋引擎的劇團資料（名稱、成立年、地址、社群帳號） */
export function OrganizationJsonLd() {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "PerformingGroup",
        name: "慾望劇團",
        alternateName: ["You Want Troupe", "慾望劇團 You Want"],
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
        foundingDate: "2004",
        email: contact.email,
        telephone: "+886-988-374052",
        address: {
          "@type": "PostalAddress",
          streetAddress: "安樂區基金一路208巷164弄20號3樓",
          addressLocality: "基隆市",
          postalCode: "204",
          addressCountry: "TW",
        },
        sameAs: [contact.facebook, contact.instagram, contact.youtube],
      }}
    />
  );
}

/** 麵包屑（作品頁） */
export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
      }}
    />
  );
}
