
"use client";

import Badge from "@/components/badge";
import Card from "@/components/card";
import SlideEffect from "@/components/slide-effect";
import {
  Touchpad,
  ShoppingCart,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    title: "Self-Service Ordering Experience",
    description:
      "Give customers a dedicated touchscreen interface to browse available products and interact with your store's self-service ordering experience.",
    icon: Touchpad,
  },
  {
    title: "Connected Retail & Checkout Workflows",
    description:
      "Extend the Syncora retail ecosystem with kiosk-based shopping and checkout experiences designed around modern business operations.",
    icon: ShoppingCart,
  },
];

export default function Features2() {
  return (
    <section
      id="kiosk"
      aria-labelledby="kiosk-features-heading"
      className="mx-auto space-y-8 scroll-mt-24 text-center lg:space-y-10"
    >
      <SlideEffect>
        <Badge number={2} text="SYNCORAKIOSK" />
      </SlideEffect>

      <SlideEffect>
        <h2
          id="kiosk-features-heading"
          className="bg-gradient-to-b from-black to-black/60 bg-clip-text text-3xl font-medium text-transparent md:text-5xl lg:text-header"
        >
          Self-Service Kiosk Software, Reimagined.
        </h2>
      </SlideEffect>

      <SlideEffect className="mx-auto max-w-3xl text-sm lg:text-base">
        SyncoraKiosk brings connected self-service
        ordering technology to modern retail businesses.
        Designed to complement SyncoraPOS, it helps
        merchants create convenient customer experiences
        through dedicated kiosk interfaces.
      </SlideEffect>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <SlideEffect
              key={feature.title}
              direction={index === 0 ? "right" : "left"}
              isSpring={false}
              className="h-full"
            >
              <Card className="flex h-full flex-col items-center text-center">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/20 text-black">
                  <Icon
                    size={40}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-xl font-medium text-black md:text-title">
                  {feature.title}
                </h3>

                <p className="max-w-md text-sm leading-relaxed">
                  {feature.description}
                </p>

                <ArrowRight
                  className="mt-4 text-primary"
                  size={22}
                  aria-hidden="true"
                />
              </Card>
            </SlideEffect>
          );
        })}
      </div>

      <SlideEffect>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link
            href="/products/kiosk"
            className="inline-flex items-center gap-2 font-medium text-black hover:opacity-70"
          >
            Explore SyncoraKiosk
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

          <Link
            href="/contact?type=demo&product=SyncoraKiosk"
            className="inline-flex items-center gap-2 font-medium text-[#26845D] hover:opacity-70"
          >
            Request a Kiosk Demo
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </SlideEffect>
    </section>
  );
}
