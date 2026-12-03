
import type { Metadata } from "next";
import ProductPage from "@/components/product-page";

export const metadata: Metadata = {
  title: "SyncoraPOS - Retail Point of Sale Software",
  description:
    "Explore SyncoraPOS by Syncora. Retail point-of-sale software for checkout, inventory management, sales reporting, and daily store operations.",
  alternates: {
    canonical: "/products/pos",
  },
  openGraph: {
    title: "SyncoraPOS | Retail Point of Sale Software",
    description:
      "Discover SyncoraPOS, retail POS software for checkout, inventory, reporting, and store operations.",
    url: "https://syncoranyc.com/products/pos",
    type: "website",
  },
};

export default function POSPage() {
  return <ProductPage productKey="pos" />;
}
