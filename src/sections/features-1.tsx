
"use client";

import Badge from "@/components/badge";
import Card from "@/components/card";
import SlideEffect from "@/components/slide-effect";
import {
  Monitor,
  CreditCard,
  Package,
  BarChart3,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    title: "Retail Point-of-Sale Checkout",
    description:
      "A streamlined point-of-sale interface designed for everyday retail transactions and efficient checkout workflows.",
    icon: Monitor,
  },
  {
    title: "Integrated Payment Workflows",
    description:
      "Designed for provider-managed payment terminals and verified transaction processing.",
    icon: CreditCard,
  },
  {
    title: "Retail Inventory Management",
    description:
      "Manage products, stock movements, and inventory workflows from a connected retail software platform.",
    icon: Package,
  },
  {
    title: "Sales Reporting & Business Analytics",
    description:
      "Review sales activity and operational information to better understand your retail business.",
    icon: BarChart3,
  },
];

export default function Features1() {
  return (
    <section
      id="features"
      aria-labelledby="pos-features-heading"
      className="mx-auto space-y-8 scroll-mt-24 text-center lg:space-y-10"
    >
      <SlideEffect>
        <Badge number={1} text="SYNCORAPOS" />
      </SlideEffect>

      <SlideEffect>
        <h2
          id="pos-features-heading"
          className="bg-gradient-to-b from-black to-black/60 bg-clip-text text-3xl font-medium text-transparent md:text-5xl lg:text-header"
        >
          SyncoraPOS — Retail Point-of-Sale Software
        </h2>
      </SlideEffect>

      <SlideEffect className="mx-auto max-w-3xl text-sm leading-relaxed lg:text-base">
        Connected retail POS software designed for
        convenience stores, independent retailers,
        and growing retail businesses. Bring checkout,
        inventory management, payment workflows, and
        store operations together in one platform.
      </SlideEffect>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <SlideEffect
              key={feature.title}
              direction={index % 2 === 0 ? "right" : "left"}
              isSpring={false}
              className="h-full"
            >
              <Card className="h-full text-left">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-black">
                  <Icon size={25} aria-hidden="true" />
                </div>

                <h3 className="text-xl font-medium text-black md:text-title">
                  {feature.title}
                </h3>

                <p className="text-sm leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </SlideEffect>
          );
        })}
      </div>

      <SlideEffect>
        <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-black">
          <ShieldCheck
            size={19}
            className="text-primary"
            aria-hidden="true"
          />
          Designed around payment verification,
          merchant data separation, and access controls
        </div>
      </SlideEffect>

      <SlideEffect>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link
            href="/products/pos"
            className="inline-flex items-center gap-2 font-medium text-black hover:opacity-70"
          >
            Explore SyncoraPOS
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

          <Link
            href="/contact?type=demo&product=SyncoraPOS"
            className="inline-flex items-center gap-2 font-medium text-[#26845D] hover:opacity-70"
          >
            Request a POS Demo
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </SlideEffect>
    </section>
  );
}
