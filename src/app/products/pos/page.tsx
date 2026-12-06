
import type { Metadata } from "next";
import ProductPage from "@/components/product-page";

const pageUrl = "https://syncoranyc.com/products/pos";

const pageTitle =
  "Retail POS Software & Inventory Management | SyncoraPOS";

const pageDescription =
  "Discover SyncoraPOS, retail point-of-sale software designed for convenience stores and independent retailers, with checkout, inventory management, sales reporting, and store operations.";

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
        url: "/images/products/pos/platform-dashboard.png",
        alt: "SyncoraPOS retail point-of-sale and store management dashboard",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [
      "/images/products/pos/platform-dashboard.png",
    ],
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

export default function POSPage() {
  return <ProductPage productKey="pos" />;
}
