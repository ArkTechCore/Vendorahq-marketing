
import type { Metadata } from "next";
import ProductPage from "@/components/product-page";

const pageUrl = "https://syncoranyc.com/products/kiosk";

const pageTitle =
  "Self-Service Kiosk & Ordering Software | SyncoraKiosk";

const pageDescription =
  "Explore SyncoraKiosk, self-service kiosk software designed for retail businesses, touchscreen customer ordering, and connected store operations.";

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },

  description: pageDescription,

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: "Syncora",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/brand/logo.jpeg",
        alt: "SyncoraKiosk self-service retail kiosk software",
      },
    ],
  },

  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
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
};

export default function KioskPage() {
  return <ProductPage productKey="kiosk" />;
}
