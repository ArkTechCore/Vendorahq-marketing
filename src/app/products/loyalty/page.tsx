
import type { Metadata } from "next";
import ProductPage from "@/components/product-page";

const pageUrl = "https://syncoranyc.com/products/loyalty";

const pageTitle =
  "Retail Customer Loyalty & Rewards Software | SyncoraLoyalty";

const pageDescription =
  "Discover SyncoraLoyalty, an upcoming retail customer loyalty platform designed around customer rewards, engagement, and a dedicated mobile experience. Register your interest.";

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
        alt: "SyncoraLoyalty upcoming customer rewards and loyalty platform",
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

export default function LoyaltyPage() {
  return <ProductPage productKey="loyalty" />;
}
