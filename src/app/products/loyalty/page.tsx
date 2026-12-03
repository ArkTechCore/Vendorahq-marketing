
import type { Metadata } from "next";
import ProductPage from "@/components/product-page";

export const metadata: Metadata = {
  title: "SyncoraLoyalty - Customer Loyalty Software Coming Soon",
  description:
    "Discover SyncoraLoyalty by Syncora, an upcoming customer rewards and engagement solution for retail businesses.",
  alternates: {
    canonical: "/products/loyalty",
  },
  openGraph: {
    title: "SyncoraLoyalty | Coming Soon",
    description:
      "Learn about the upcoming SyncoraLoyalty customer rewards and engagement platform.",
    url: "https://syncoranyc.com/products/loyalty",
    type: "website",
  },
};

export default function LoyaltyPage() {
  return <ProductPage productKey="loyalty" />;
}
