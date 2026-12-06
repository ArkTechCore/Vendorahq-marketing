
"use client";

import Badge from "@/components/badge";
import Card from "@/components/card";
import SlideEffect from "@/components/slide-effect";
import TextRevealEffect from "@/components/text-reveal-effect";
import {
  Monitor,
  Touchpad,
  Gift,
  ShieldCheck,
  Layers3,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const products = [
  {
    name: "SyncoraPOS",
    description: "Retail POS & store management",
    icon: Monitor,
    href: "/products/pos",
  },
  {
    name: "SyncoraKiosk",
    description: "Self-service ordering software",
    icon: Touchpad,
    href: "/products/kiosk",
  },
  {
    name: "SyncoraLoyalty",
    description: "Customer loyalty — coming soon",
    icon: Gift,
    href: "/products/loyalty",
  },
];

export default function Features4() {
  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      className="mx-auto space-y-8 scroll-mt-24 text-center lg:space-y-10"
    >
      <SlideEffect>
        <Badge number={4} text="THE SYNCORA ECOSYSTEM" />
      </SlideEffect>

      <h2
        id="ecosystem-heading"
        className="bg-gradient-to-b from-black to-black/60 bg-clip-text text-3xl font-medium text-transparent md:text-5xl lg:text-header"
      >
        <TextRevealEffect>
          One Connected Retail Software Ecosystem.
        </TextRevealEffect>
      </h2>

      <SlideEffect className="mx-auto max-w-3xl text-sm leading-relaxed lg:text-base">
        Syncora brings together retail point-of-sale
        software, self-service kiosk technology, and
        upcoming customer loyalty solutions under one
        connected technology ecosystem. Designed around
        the needs of independent retailers and growing
        businesses across the United States.
      </SlideEffect>

      <SlideEffect direction="top" isSpring={false}>
        <Card className="space-y-8">
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-primary">
              <Layers3 size={32} aria-hidden="true" />
            </div>

            <h3 className="text-2xl font-semibold text-black">
              Syncora
            </h3>

            <p className="text-sm">
              Connected Retail Technology Ecosystem
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {products.map((product) => {
              const Icon = product.icon;

              return (
                <Link
                  key={product.name}
                  href={product.href}
                  aria-label={`Explore ${product.name}: ${product.description}`}
                  className="group flex flex-col items-center gap-3 rounded-2xl border border-black/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#6ECE9D] hover:shadow-md"
                >
                  <Icon
                    size={30}
                    className="text-black"
                    aria-hidden="true"
                  />

                  <h4 className="font-semibold text-black">
                    {product.name}
                  </h4>

                  <p className="text-xs">
                    {product.description}
                  </p>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#26845D]">
                    Learn More
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </Card>
      </SlideEffect>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SlideEffect direction="right" isSpring={false}>
          <Card className="h-full text-left">
            <ShieldCheck
              className="mb-4 text-primary"
              size={30}
              aria-hidden="true"
            />

            <h3 className="text-xl font-medium text-black">
              Security-Conscious Retail Architecture
            </h3>

            <p className="text-sm leading-relaxed">
              Designed around merchant data isolation,
              role-based permissions, auditability,
              and verified payment workflows.
              Security-conscious architecture guides
              the development of the Syncora ecosystem.
            </p>
          </Card>
        </SlideEffect>

        <SlideEffect direction="left" isSpring={false}>
          <Card className="h-full text-left">
            <Layers3
              className="mb-4 text-primary"
              size={30}
              aria-hidden="true"
            />

            <h3 className="text-xl font-medium text-black">
              Built for Growing Retail Operations
            </h3>

            <p className="text-sm leading-relaxed">
              A growing collection of retail software
              products focused on checkout, inventory
              management, self-service ordering, business
              reporting, and future customer engagement
              solutions.
            </p>
          </Card>
        </SlideEffect>
      </div>

      <SlideEffect>
        <Link
          href="/contact?type=sales"
          className="inline-flex items-center gap-2 font-medium text-[#26845D] transition-opacity hover:opacity-70"
        >
          Find the Right Solution for Your Business
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </SlideEffect>
    </section>
  );
}
