
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contact Syncora - Sales, Demos & Early Access",
  description:
    "Contact Syncora to ask about SyncoraPOS, SyncoraKiosk, product demonstrations, pricing, and early-access opportunities.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Syncora",
    description:
      "Connect with Syncora about retail software, product demos, and sales inquiries.",
    url: "https://syncoranyc.com/contact",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
