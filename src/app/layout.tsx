
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/providers/lenis";
import { socialLinks } from "@/lib/social-links";

const dmSans = DM_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const siteUrl = "https://syncoranyc.com";
const companyName = "Syncora";
const companyEmail = "yousufm@syncoranyc.com";

const siteTitle =
  "Syncora | Retail POS, Kiosk & Business Management Software";

const siteDescription =
  "Syncora develops connected retail technology for businesses across the United States, including point-of-sale software, self-service kiosks, inventory management, and upcoming customer loyalty solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s | Syncora",
  },

  description: siteDescription,

  applicationName: companyName,

  authors: [{ name: companyName }],
  creator: companyName,
  publisher: companyName,

  category: "Business Software",

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: companyName,
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: "/brand/logo.jpeg",
        alt: "Syncora official brand logo",
      },
    ],
  },

  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: ["/brand/logo.jpeg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

const organizationSchema = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,

  name: companyName,
  url: siteUrl,
  logo: `${siteUrl}/brand/logo.jpeg`,

  description:
    "Syncora is an independent retail technology venture developing connected point-of-sale, self-service kiosk, and retail business management software for businesses across the United States.",

  email: companyEmail,

  sameAs: [
    socialLinks.instagram,
    socialLinks.linkedin,
  ],

  areaServed: {
    "@type": "Country",
    name: "United States",
  },

  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: companyEmail,
      url: `${siteUrl}/contact`,
      areaServed: "US",
      availableLanguage: "English",
    },
    {
      "@type": "ContactPoint",
      contactType: "sales",
      url: socialLinks.whatsapp,
      availableLanguage: "English",
    },
  ],

  knowsAbout: [
    "Retail Technology",
    "Point-of-Sale Software",
    "Retail Management",
    "Inventory Management",
    "Self-Service Kiosks",
    "Customer Loyalty Software",
    "Business Management Software",
    "Multi-Location Retail Operations",
    "Retail SaaS",
  ],

  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Syncora Software Products",

    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: "SyncoraPOS",
        url: `${siteUrl}/products/pos`,
        description:
          "Retail point-of-sale and store management software.",
      },
      {
        "@type": "OfferCatalog",
        name: "SyncoraKiosk",
        url: `${siteUrl}/products/kiosk`,
        description:
          "Self-service retail kiosk software.",
      },
    ],
  },
};

const websiteSchema = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,

  name: companyName,
  url: siteUrl,

  description:
    "Official website of Syncora, an independent retail technology venture.",

  publisher: {
    "@id": `${siteUrl}/#organization`,
  },

  inLanguage: "en-US",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema,
      websiteSchema,
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${dmSans.className} antialiased w-full min-h-screen overflow-x-hidden`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
