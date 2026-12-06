
"use client";

import Badge from "@/components/badge";
import Card from "@/components/card";
import SlideEffect from "@/components/slide-effect";
import TextRevealEffect from "@/components/text-reveal-effect";
import {
  Store,
  ShieldCheck,
  Layers3,
  Workflow,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const principles = [
  {
    title: "Built for Retail Businesses",
    description:
      "We design retail software around the everyday needs of independent retailers, convenience stores, and growing businesses, from point-of-sale checkout to store management.",
    icon: Store,
  },
  {
    title: "Security-Conscious by Design",
    description:
      "Our architecture emphasizes role-based access controls, merchant data separation, auditability, and verified payment workflows.",
    icon: ShieldCheck,
  },
  {
    title: "Connected Retail Software",
    description:
      "SyncoraPOS, SyncoraKiosk, and our upcoming SyncoraLoyalty platform form a growing technology ecosystem designed around connected retail operations.",
    icon: Layers3,
  },
  {
    title: "Practical Business Workflows",
    description:
      "We focus on reducing operational complexity through clear interfaces, connected checkout processes, inventory management, and practical retail workflows.",
    icon: Workflow,
  },
];

export default function Testimonials() {
  return (
    <section
      id="why-syncora"
      aria-labelledby="why-syncora-heading"
      className="mx-auto space-y-8 scroll-mt-24 text-center lg:space-y-10"
    >
      <SlideEffect>
        <Badge number={5} text="WHY SYNCORA" />
      </SlideEffect>

      <h2
        id="why-syncora-heading"
        className="bg-gradient-to-b from-black to-black/60 bg-clip-text text-3xl font-medium text-transparent md:text-5xl lg:text-header"
      >
        <TextRevealEffect>
          Why Syncora Is Built for Retail.
        </TextRevealEffect>
      </h2>

      <SlideEffect className="mx-auto max-w-3xl text-sm leading-relaxed lg:text-base">
        Syncora is focused on building modern, practical
        retail technology for businesses across the
        United States. Our approach combines point-of-sale
        software, self-service solutions, and connected
        business workflows around the needs of merchants
        and the customers they serve.
      </SlideEffect>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {principles.map((principle, index) => {
          const Icon = principle.icon;

          return (
            <SlideEffect
              key={principle.title}
              direction={index % 2 === 0 ? "right" : "left"}
              isSpring={false}
              className="h-full"
            >
              <Card className="h-full text-left">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-black">
                  <Icon
                    size={25}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-xl font-medium text-black">
                  {principle.title}
                </h3>

                <p className="text-sm leading-relaxed">
                  {principle.description}
                </p>
              </Card>
            </SlideEffect>
          );
        })}
      </div>

      <SlideEffect>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 font-medium text-black transition-opacity hover:opacity-70"
          >
            Learn More About Syncora
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

          <Link
            href="/contact?type=demo"
            className="inline-flex items-center gap-2 font-medium text-[#26845D] transition-opacity hover:opacity-70"
          >
            Request a Demo
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </SlideEffect>
    </section>
  );
}
