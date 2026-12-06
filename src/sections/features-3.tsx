
"use client";

import Badge from "@/components/badge";
import Card from "@/components/card";
import SlideEffect from "@/components/slide-effect";
import {
  Gift,
  Smartphone,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    title: "Retail Customer Rewards",
    description:
      "A planned customer loyalty experience to help merchants recognize and reward returning customers.",
    icon: Gift,
  },
  {
    title: "Dedicated Loyalty Mobile App",
    description:
      "An upcoming customer-facing application for interacting with participating Syncora merchants.",
    icon: Smartphone,
  },
  {
    title: "Customer Engagement",
    description:
      "Our vision is to help retailers build stronger customer relationships through connected loyalty and rewards experiences.",
    icon: HeartHandshake,
  },
];

export default function Features3() {
  return (
    <section
      id="loyalty"
      aria-labelledby="loyalty-features-heading"
      className="mx-auto space-y-8 scroll-mt-24 text-center lg:space-y-10"
    >
      <SlideEffect>
        <Badge number={3} text="COMING SOON" />
      </SlideEffect>

      <SlideEffect>
        <h2
          id="loyalty-features-heading"
          className="bg-gradient-to-b from-black to-black/60 bg-clip-text text-3xl font-medium text-transparent md:text-5xl lg:text-header"
        >
          SyncoraLoyalty — Customer Rewards & Loyalty
        </h2>
      </SlideEffect>

      <SlideEffect className="mx-auto max-w-3xl text-sm lg:text-base">
        The next step in the Syncora ecosystem:
        an upcoming retail customer loyalty platform
        designed to connect merchants and their customers
        through rewards, engagement, and a dedicated
        mobile experience.
      </SlideEffect>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <SlideEffect
              key={feature.title}
              direction="top"
              delay={index * 0.15}
              isSpring={false}
              className="h-full"
            >
              <Card className="flex h-full flex-col items-center text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20 text-black">
                  <Icon size={30} aria-hidden="true" />
                </div>

                <h3 className="text-xl font-medium text-black">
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
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link
            href="/products/loyalty"
            className="inline-flex items-center gap-2 font-medium text-black hover:opacity-70"
          >
            Discover SyncoraLoyalty
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

          <Link
            href="/contact?type=early-access&product=SyncoraLoyalty"
            className="inline-flex items-center gap-2 font-medium text-[#26845D] hover:opacity-70"
          >
            Register Your Interest
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </SlideEffect>
    </section>
  );
}
