import Script from "next/script";

import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/providers/lenis";
import { socialLinks } from "@/lib/social-links";
import {
  brandIdentity,
  founderIdentity,
} from "@/lib/brand-identity";

const dmSans = DM_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = brandIdentity.url;
const companyName = brandIdentity.name;
const companyEmail = brandIdentity.email;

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
        url: brandIdentity.logo,
        alt: "Syncora official brand logo",
      },
    ],
  },

  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: [brandIdentity.logo],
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

  "@id": brandIdentity.organizationId,

  name: companyName,

  url: siteUrl,

  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}${brandIdentity.logo}`,
  },

  description: brandIdentity.description,

  email: companyEmail,

  founder: {
    "@type": "Person",
    "@id": founderIdentity.personId,
    name: founderIdentity.name,
    url: founderIdentity.url,
    image: founderIdentity.image,
    jobTitle: founderIdentity.jobTitle,
  },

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

  subjectOf: {
    "@type": "AboutPage",
    "@id": `${siteUrl}/about#webpage`,
    url: `${siteUrl}/about`,
    name: "About Syncora",
  },
};

const websiteSchema = {
  "@type": "WebSite",

  "@id": brandIdentity.websiteId,

  name: companyName,

  url: siteUrl,

  description:
    "Official website of Syncora, an independent retail technology venture.",

  publisher: {
    "@id": brandIdentity.organizationId,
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

        <LenisProvider>
          {children}
        </LenisProvider>
              <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-Z73BBT4L57"
          strategy="afterInteractive"
        />
        <Script id="syncora-google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Z73BBT4L57');
          `}
        </Script>
      </body>
    </html>
  );
}
