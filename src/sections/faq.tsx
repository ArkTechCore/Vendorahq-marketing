
"use client";

import SlideEffect from "@/components/slide-effect";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is Syncora?",
    answer:
      "Syncora is a retail technology brand developing connected software solutions for businesses across the United States. Its ecosystem includes SyncoraPOS, SyncoraKiosk, and the upcoming SyncoraLoyalty platform.",
  },
  {
    question: "What is SyncoraPOS retail POS software?",
    answer:
      "SyncoraPOS is point-of-sale software designed for retail operations, including checkout, inventory management, sales reporting, store management, and payment terminal integration.",
    href: "/products/pos",
    linkText: "Explore SyncoraPOS",
  },
  {
    question: "What types of businesses is SyncoraPOS designed for?",
    answer:
      "SyncoraPOS is designed around the operational needs of independent retailers, convenience stores, and growing retail businesses. Businesses can contact Syncora to discuss their specific requirements and deployment options.",
  },
  {
    question: "What is SyncoraKiosk self-service software?",
    answer:
      "SyncoraKiosk is a self-service software solution designed to provide customers with a dedicated touchscreen experience for browsing products and interacting with supported ordering workflows.",
    href: "/products/kiosk",
    linkText: "Explore SyncoraKiosk",
  },
  {
    question: "Does SyncoraPOS include inventory management?",
    answer:
      "SyncoraPOS is designed to support product management, stock movements, and retail inventory workflows alongside checkout and store operations.",
  },
  {
    question: "Does SyncoraPOS support card payments?",
    answer:
      "SyncoraPOS is being designed to integrate with third-party payment processors and provider-managed payment terminals. Supported providers and deployment availability depend on the completed integration.",
  },
  {
    question: "Can SyncoraPOS support multiple retail locations?",
    answer:
      "The SyncoraPOS architecture is designed for multi-store retail operations, with role-based access controls and separation of merchant data. Contact Syncora to discuss your multi-location requirements.",
  },
  {
    question: "How does Syncora approach business data security?",
    answer:
      "Syncora's architecture emphasizes merchant data separation, role-based permissions, auditability, and verified payment workflows. These principles guide the development of its retail software ecosystem.",
  },
  {
    question: "Is SyncoraLoyalty available?",
    answer:
      "SyncoraLoyalty is an upcoming customer loyalty and rewards experience. Its planned features include customer engagement, rewards, and a dedicated mobile experience. Release availability will be announced as development progresses.",
    href: "/products/loyalty",
    linkText: "Discover SyncoraLoyalty",
  },
  {
    question: "How much does Syncora retail software cost?",
    answer:
      "Contact Syncora to discuss subscription pricing, hardware requirements, implementation, and deployment options based on your business needs.",
    href: "/contact?type=sales",
    linkText: "Contact Sales",
  },
  {
    question: "How can I request a SyncoraPOS or SyncoraKiosk demonstration?",
    answer:
      "You can submit a demonstration request through the Syncora website. Select the product you are interested in and provide information about your business and operational requirements.",
    href: "/contact?type=demo",
    linkText: "Request a Demo",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto space-y-8 scroll-mt-24 text-center lg:space-y-10"
    >
      <SlideEffect>
        <h2
          id="faq-heading"
          className="bg-gradient-to-b from-black to-black/60 bg-clip-text text-3xl font-medium text-transparent md:text-5xl lg:text-header"
        >
          Frequently Asked Questions
        </h2>
      </SlideEffect>

      <SlideEffect className="mx-auto max-w-3xl text-sm leading-relaxed lg:text-base">
        Learn more about Syncora&apos;s retail POS software,
        self-service kiosks, inventory management,
        payment workflows, and upcoming loyalty solutions.
      </SlideEffect>

      <SlideEffect>
        <Accordion
          type="single"
          collapsible
          className="mx-auto max-w-3xl text-left text-base text-black"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`faq-${index}`}
            >
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>

              <AccordionContent className="space-y-3 text-sm leading-relaxed text-foreground">
                <p>{faq.answer}</p>

                {faq.href && (
                  <Link
                    href={faq.href}
                    className="inline-block font-medium text-[#26845D] hover:underline"
                  >
                    {faq.linkText}
                  </Link>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SlideEffect>
    </section>
  );
}
