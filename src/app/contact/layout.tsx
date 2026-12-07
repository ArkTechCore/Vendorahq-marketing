import type { Metadata } from "next";
import type { ReactNode } from "react";
import { brandIdentity } from "@/lib/brand-identity";
const pageUrl = `${brandIdentity.url}/contact`;
const pageTitle =
  "Contact Syncora | Retail POS Demos, Sales & Early Access";
const pageDescription =
  "Contact Syncora to discuss retail POS software, self-service kiosks, product demonstrations, hardware, pricing, and early-access opportunities.";
export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: brandIdentity.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: brandIdentity.logo,
        alt: "Contact Syncora retail software team",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
    images: [brandIdentity.logo],
  },
  robots: {
    index: true,
    follow: true,
  },
};
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageTitle,
      description: pageDescription,
      inLanguage: "en-US",
      isPartOf: {
        "@id": brandIdentity.websiteId,
      },
      about: {
        "@id": brandIdentity.organizationId,
      },
      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: brandIdentity.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact Syncora",
          item: pageUrl,
        },
      ],
    },
  ],
};
export default function ContactLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />
      {children}
    </>
  );
}