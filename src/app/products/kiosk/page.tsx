
import type { Metadata } from "next";
import ProductPage from "@/components/product-page";

export const metadata: Metadata = {
  title: "SyncoraKiosk - Self-Service Retail Kiosk Software",
  description:
    "Explore SyncoraKiosk by Syncora, a self-service retail kiosk solution designed for customer ordering and streamlined store operations.",
  alternates: {
    canonical: "/products/kiosk",
  },
  openGraph: {
    title: "SyncoraKiosk | Self-Service Kiosk Software",
    description:
      "Discover SyncoraKiosk, self-service kiosk technology from Syncora.",
    url: "https://syncoranyc.com/products/kiosk",
    type: "website",
  },
};

export default function KioskPage() {
  return <ProductPage productKey="kiosk" />;
}
