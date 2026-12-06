
"use client";

import Navbar from "@/components/navbar";
import Footer from "@/sections/footer";
import SlideEffect from "@/components/slide-effect";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  productSeo,
  getProductStructuredData,
  type ProductKey,
} from "@/lib/product-seo";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  ClipboardList,
  CreditCard,
  Gift,
  Headphones,
  HeartHandshake,
  LayoutDashboard,
  LockKeyhole,
  Monitor,
  Package,
  Receipt,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Store,
  Truck,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
  planned?: boolean;
};

const posFeatures: Feature[] = [
  {
    title: "Retail Checkout & Point of Sale",
    description:
      "Manage carts, item pricing, discounts, taxes, sales, and transaction history through a structured point-of-sale interface.",
    icon: ShoppingCart,
  },
  {
    title: "Registers & Terminals",
    description:
      "Manage POS registers, device assignments, terminal records, and controlled pairing permissions.",
    icon: Monitor,
  },
  {
    title: "Retail Inventory Management",
    description:
      "Maintain product catalogs, stock records, inventory adjustments, and store-level inventory information.",
    icon: Package,
  },
  {
    title: "Deliveries & Stock Receiving",
    description:
      "Support stock receiving, delivery records, and inventory movement workflows.",
    icon: Truck,
  },
  {
    title: "Employee Management",
    description:
      "Organize staff accounts, role assignments, employee access, and supported labor workflows.",
    icon: Users,
  },
  {
    title: "Sales Reporting & Business Analytics",
    description:
      "Explore transaction activity, revenue summaries, store performance, and operational reports.",
    icon: BarChart3,
  },
  {
    title: "Multi-Store Management",
    description:
      "Manage stores within a merchant organization with centralized oversight and location-specific operations.",
    icon: Store,
  },
  {
    title: "Roles & Permissions",
    description:
      "Control access through role-based permissions, tenant boundaries, and platform-governed administrative actions.",
    icon: LockKeyhole,
  },
  {
    title: "Audit History",
    description:
      "Review recorded administrative and operational events to improve accountability and troubleshooting.",
    icon: ClipboardList,
  },
  {
    title: "Integrated Payment Workflows",
    description:
      "Designed for provider-managed payment terminals and verified transaction processing. Provider availability is subject to integration validation.",
    icon: CreditCard,
    planned: true,
  },
  {
    title: "Feature Management",
    description:
      "Manage supported merchant capabilities through centralized feature configuration and access controls.",
    icon: Settings2,
  },
  {
    title: "System & POS Monitoring",
    description:
      "Monitor supported application health, operational status, and platform events.",
    icon: LayoutDashboard,
  },
  {
    title: "Support Center",
    description:
      "A dedicated area for merchant assistance, support operations, and issue management.",
    icon: Headphones,
    planned: true,
  },
  {
    title: "Alerts & Messaging",
    description:
      "Planned tools for operational notifications, communication, and event-driven alerts.",
    icon: Bell,
    planned: true,
  },
  {
    title: "Loyalty & Promotions",
    description:
      "Planned customer engagement, promotional offers, and loyalty workflows.",
    icon: Gift,
    planned: true,
  },
  {
    title: "Tax & Financial Reports",
    description:
      "Support reporting workflows for sales, tax-related information, and other financial operations. Reports are not a substitute for professional tax advice.",
    icon: Receipt,
  },
];

const screenshots = [
  {
    src: "/images/products/pos/platform-dashboard.png",
    alt: "SyncoraPOS retail management dashboard showing merchant, store, and operational information",
    title: "Platform Command Center",
    description:
      "An overview of merchants, stores, sales activity, and operational metrics.",
  },
  {
    src: "/images/products/pos/analytics.png",
    alt: "SyncoraPOS business analytics dashboard showing store distribution and inventory information",
    title: "Business Analytics",
    description:
      "Explore customer, store distribution, and inventory information.",
  },
  {
    src: "/images/products/pos/feature-control.png",
    alt: "SyncoraPOS centralized feature management and platform module configuration dashboard",
    title: "Feature Control",
    description:
      "Centralized visibility into configured and available platform modules.",
  },
];

const posPlans = [
  {
    name: "Essential",
    price: "$149",
    setup: "$399",
    description: "Core retail operations",
  },
  {
    name: "Professional",
    price: "$249",
    setup: "$699",
    description: "Growing store operations",
  },
  {
    name: "Enterprise",
    price: "From $399",
    setup: "From $1,499",
    description: "Advanced multi-store management",
  },
];

const otherProducts = {
  kiosk: {
    eyebrow: "SELF-ORDERING & KITCHEN TECHNOLOGY",
    icon: UtensilsCrossed,
    features: [
      {
        title: "Self-Service Ordering",
        description:
          "A customer-facing ordering experience designed for touchscreen kiosks.",
        icon: ShoppingCart,
      },
      {
        title: "Digital Menus",
        description:
          "Organized menu browsing, product choices, and order customization.",
        icon: Monitor,
      },
      {
        title: "Kitchen Display System",
        description:
          "Planned kitchen order queues, preparation tracking, and station workflows.",
        icon: LayoutDashboard,
      },
      {
        title: "POS API Integrations",
        description:
          "Planned integrations with compatible POS systems, subject to API availability and validation.",
        icon: Settings2,
      },
    ],
  },

  loyalty: {
    eyebrow: "COMING SOON",
    icon: Gift,
    features: [
      {
        title: "Customer Rewards",
        description:
          "Planned customer rewards and engagement tools.",
        icon: Gift,
      },
      {
        title: "Dedicated Mobile Experience",
        description:
          "A planned dedicated customer-facing mobile application.",
        icon: Smartphone,
      },
      {
        title: "Merchant Connections",
        description:
          "A future experience for customers and participating retailers.",
        icon: Store,
      },
    ],
  },
};

const relatedProducts = [
  {
    key: "pos" as const,
    name: "SyncoraPOS",
    description:
      "Retail checkout, inventory management, and connected store operations.",
    icon: Monitor,
    href: "/products/pos",
  },
  {
    key: "kiosk" as const,
    name: "SyncoraKiosk",
    description:
      "Self-service ordering and connected kitchen technology.",
    icon: UtensilsCrossed,
    href: "/products/kiosk",
  },
  {
    key: "loyalty" as const,
    name: "SyncoraLoyalty",
    description:
      "Upcoming customer rewards and engagement software.",
    icon: Gift,
    href: "/products/loyalty",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <SlideEffect className="mx-auto max-w-3xl space-y-4 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#26845D]">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-semibold tracking-tight text-black md:text-5xl">
        {title}
      </h2>

      <p className="text-sm leading-relaxed text-[#707070] md:text-base">
        {description}
      </p>
    </SlideEffect>
  );
}

function ProductBreadcrumb({
  productKey,
}: {
  productKey: ProductKey;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#707070]"
    >
      <Link href="/" className="hover:text-black">
        Home
      </Link>

      <span aria-hidden="true">/</span>

      <span aria-current="page" className="font-medium text-black">
        {productSeo[productKey].name}
      </span>
    </nav>
  );
}

function FeatureCard({
  feature,
}: {
  feature: Feature;
}) {
  const Icon = feature.icon;

  return (
    <div className="flex h-full flex-col gap-3 rounded-2xl border border-black/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#6ECE9D] hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6ECE9D]/15 text-[#26845D]">
          <Icon size={22} aria-hidden="true" />
        </div>

        {feature.planned && (
          <span className="rounded-full bg-[#F8F5ED] px-2.5 py-1 text-[10px] font-semibold text-[#707070]">
            Planned / In development
          </span>
        )}
      </div>

      <h3 className="text-base font-semibold text-black">
        {feature.title}
      </h3>

      <p className="text-sm leading-relaxed text-[#707070]">
        {feature.description}
      </p>
    </div>
  );
}

function ProductFAQ({
  productKey,
}: {
  productKey: ProductKey;
}) {
  const product = productSeo[productKey];

  return (
    <section
      id="product-faq"
      aria-labelledby="product-faq-heading"
      className="space-y-9 scroll-mt-24"
    >
      <SlideEffect className="mx-auto max-w-3xl space-y-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#26845D]">
          Product Information
        </p>

        <h2
          id="product-faq-heading"
          className="text-3xl font-semibold tracking-tight text-black md:text-5xl"
        >
          {product.name} Frequently Asked Questions
        </h2>

        <p className="text-sm leading-relaxed text-[#707070] md:text-base">
          Learn more about product capabilities,
          availability, and business requirements.
        </p>
      </SlideEffect>

      <Accordion
        type="single"
        collapsible
        className="mx-auto max-w-3xl text-left text-black"
      >
        {product.faqs.map((faq, index) => (
          <AccordionItem
            key={faq.question}
            value={`product-faq-${index}`}
          >
            <AccordionTrigger className="text-left">
              {faq.question}
            </AccordionTrigger>

            <AccordionContent className="text-sm leading-relaxed text-[#707070]">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="text-center">
        <Link
          href={product.contactUrl}
          className="inline-flex items-center gap-2 font-medium text-[#26845D] hover:underline"
        >
          Have More Questions? Contact Syncora
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function RelatedProducts({
  productKey,
}: {
  productKey: ProductKey;
}) {
  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="The Syncora Ecosystem"
        title="Explore More Syncora Products"
        description="Discover complementary retail technology solutions designed around connected business operations."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {relatedProducts
          .filter((product) => product.key !== productKey)
          .map((product) => {
            const Icon = product.icon;

            return (
              <Link
                key={product.key}
                href={product.href}
                className="group flex flex-col gap-4 rounded-2xl border border-black/10 bg-white p-6 transition-all hover:border-[#6ECE9D] hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#6ECE9D]/15 text-[#26845D]">
                  <Icon size={25} aria-hidden="true" />
                </div>

                <h3 className="text-xl font-semibold text-black">
                  {product.name}
                </h3>

                <p className="text-sm leading-relaxed text-[#707070]">
                  {product.description}
                </p>

                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#26845D]">
                  Explore {product.name}
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}
      </div>
    </section>
  );
}

function ProductCTA({
  productKey,
}: {
  productKey: ProductKey;
}) {
  const product = productSeo[productKey];

  const title =
    productKey === "pos"
      ? "Let's Talk About Your Retail Business."
      : productKey === "kiosk"
        ? "Explore Self-Service for Your Business."
        : "Stay Connected With SyncoraLoyalty.";

  const description =
    productKey === "pos"
      ? "Explore SyncoraPOS capabilities, deployment requirements, hardware options, and the right configuration for your business."
      : productKey === "kiosk"
        ? "Discuss your self-service ordering requirements, kiosk hardware, and future deployment opportunities with Syncora."
        : "Register your interest in our upcoming customer loyalty platform and learn about future availability.";

  return (
    <SlideEffect isSpring={false}>
      <section className="space-y-5 rounded-3xl bg-black p-8 text-center text-white md:p-12">
        <HeartHandshake
          size={30}
          className="mx-auto text-[#6ECE9D]"
          aria-hidden="true"
        />

        <h2 className="text-3xl font-semibold md:text-4xl">
          {title}
        </h2>

        <p className="mx-auto max-w-xl text-sm leading-relaxed text-white/70">
          {description}
        </p>

        <Link
          href={product.contactUrl}
          className="inline-flex items-center gap-2 rounded-xl bg-[#6ECE9D] px-6 py-3 font-semibold text-black transition-opacity hover:opacity-85"
        >
          {product.cta}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>
    </SlideEffect>
  );
}

function POSPage() {
  const product = productSeo.pos;

  return (
    <main className="space-y-20 pb-24 md:space-y-28">
      <section className="space-y-7 pt-10 text-center md:pt-16">
        <ProductBreadcrumb productKey="pos" />

        <SlideEffect>
          <Link
            href="/#products"
            className="inline-flex items-center gap-2 text-sm text-black transition-opacity hover:opacity-60"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All Syncora Products
          </Link>
        </SlideEffect>

        <SlideEffect>
          <span className="inline-flex rounded-full border border-[#6ECE9D]/40 bg-[#6ECE9D]/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#26845D]">
            SyncoraPOS - Retail Management Platform
          </span>
        </SlideEffect>

        <SlideEffect>
          <h1 className="mx-auto max-w-4xl bg-gradient-to-b from-black to-black/60 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent md:text-6xl">
            {product.headline}
          </h1>
        </SlideEffect>

        <SlideEffect className="mx-auto max-w-3xl text-sm leading-relaxed text-[#707070] md:text-lg">
          SyncoraPOS brings retail checkout, inventory
          management, employee controls, sales reporting,
          and multi-store operations into one connected
          platform designed for independent retailers,
          convenience stores, and growing retail businesses
          across the United States.
        </SlideEffect>

        <SlideEffect className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href={product.contactUrl}>
              Request a POS Demo
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Button>

          <Button asChild size="lg" variant="secondary">
            <Link href="#pos-pricing">
              View POS Pricing
            </Link>
          </Button>
        </SlideEffect>
      </section>

      <section className="space-y-8">
        <SlideEffect isSpring={false}>
          <div className="overflow-hidden rounded-3xl border border-black/10 bg-[#F8F5ED] p-3 shadow-xl md:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#26845D]">
                  Real Platform Interface
                </p>

                <h2 className="mt-1 text-lg font-semibold text-black">
                  SyncoraPOS Retail Management Command Center
                </h2>
              </div>

              <span className="rounded-full bg-white px-3 py-1.5 text-xs text-[#707070]">
                Product screenshot
              </span>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/10 bg-white">
              <Image
                src={screenshots[0].src}
                alt={screenshots[0].alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1024px"
                className="object-contain"
              />
            </div>
          </div>
        </SlideEffect>

        <div className="grid gap-5 md:grid-cols-2">
          {screenshots.slice(1).map((item) => (
            <SlideEffect key={item.src} isSpring={false}>
              <div className="h-full overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
                <div className="relative aspect-[16/10] w-full bg-[#F8F5ED]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-contain"
                  />
                </div>

                <div className="space-y-2 p-5">
                  <h3 className="text-lg font-semibold text-black">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#707070]">
                    {item.description}
                  </p>
                </div>
              </div>
            </SlideEffect>
          ))}
        </div>

        <p className="text-center text-xs text-[#707070]">
          Screenshots illustrate the platform administration
          interface. Demonstration data may be shown.
          Module availability varies by configuration and
          development status.
        </p>
      </section>

      <section className="space-y-10">
        <SectionHeading
          eyebrow="The SyncoraPOS Platform"
          title="Retail POS Software Features & Store Management"
          description="Explore the operational tools and management capabilities designed around the needs of independent retailers and growing store networks."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posFeatures.map((feature) => (
            <SlideEffect key={feature.title} isSpring={false}>
              <FeatureCard feature={feature} />
            </SlideEffect>
          ))}
        </div>
      </section>

      <section className="space-y-9 rounded-3xl bg-[#F8F5ED] p-6 md:p-12">
        <SectionHeading
          eyebrow="Built for Retail"
          title="Retail Software for Growing Businesses"
          description="SyncoraPOS is designed around the operational requirements of different retail environments."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Convenience Stores",
              icon: Store,
              text: "Manage everyday checkout, product catalogs, inventory movements, and store operations.",
            },
            {
              title: "Independent Retailers",
              icon: ShoppingCart,
              text: "Bring retail sales, employee controls, stock management, and business reporting together.",
            },
            {
              title: "Multi-Location Businesses",
              icon: LayoutDashboard,
              text: "Explore centralized merchant oversight, location-specific operations, and controlled employee access.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-black/10 bg-white p-5"
              >
                <Icon
                  size={25}
                  className="text-[#26845D]"
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-semibold text-black">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#707070]">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-9 rounded-3xl bg-[#F8F5ED] p-6 md:p-12">
        <SectionHeading
          eyebrow="Security & Governance"
          title="Security-Conscious Retail POS Architecture"
          description="SyncoraPOS is designed with merchant boundaries, controlled administrative access, and traceable operations in mind."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Merchant Data Isolation",
              text: "Tenant-aware access controls help keep each merchant's business information separated.",
            },
            {
              icon: LockKeyhole,
              title: "Controlled Permissions",
              text: "Platform-level authority and explicit permissions govern sensitive actions, including terminal pairing.",
            },
            {
              icon: ClipboardList,
              title: "Auditable Operations",
              text: "Recorded events support accountability, administrative review, and operational investigation.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-black/10 bg-white p-5"
              >
                <Icon
                  size={25}
                  className="text-[#26845D]"
                  aria-hidden="true"
                />

                <h3 className="mt-4 font-semibold text-black">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#707070]">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="pos-pricing"
        className="space-y-9 scroll-mt-24"
      >
        <SectionHeading
          eyebrow="Flexible Commercial Options"
          title="SyncoraPOS Software Pricing"
          description="Start with essential retail workflows or explore more advanced store management. Hardware and setup are charged separately."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {posPlans.map((plan) => (
            <div
              key={plan.name}
              className="flex flex-col rounded-2xl border border-black/10 bg-white p-5"
            >
              <h3 className="font-semibold text-black">
                {plan.name}
              </h3>

              <p className="mt-3 text-3xl font-semibold text-black">
                {plan.price}

                <span className="ml-1 text-xs font-normal text-[#707070]">
                  /store/month
                </span>
              </p>

              <p className="mt-2 text-xs text-[#707070]">
                One-time setup: {plan.setup}
              </p>

              <p className="mt-4 flex-1 text-sm text-[#707070]">
                {plan.description}
              </p>

              <Link
                href={`/contact?type=sales&product=SyncoraPOS&plan=${encodeURIComponent(plan.name)}`}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-black px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-80"
              >
                Discuss {plan.name}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-xs leading-relaxed text-[#707070]">
          Provisional pricing. POS hardware is purchased
          separately as a one-time charge. Payment processing,
          taxes, shipping, and optional services are additional.
        </p>

        <div className="text-center">
          <Link
            href="/#pricing"
            className="inline-flex items-center gap-2 font-semibold text-black hover:opacity-70"
          >
            Compare Plans and Details
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ProductFAQ productKey="pos" />

      <RelatedProducts productKey="pos" />

      <ProductCTA productKey="pos" />
    </main>
  );
}

function OtherProductPage({
  productKey,
}: {
  productKey: "kiosk" | "loyalty";
}) {
  const product = productSeo[productKey];
  const details = otherProducts[productKey];
  const Icon = details.icon;

  return (
    <main className="space-y-16 pb-24 md:space-y-24">
      <section className="space-y-7 pt-12 text-center md:pt-20">
        <ProductBreadcrumb productKey={productKey} />

        <SlideEffect>
          <Link
            href="/#products"
            className="inline-flex items-center gap-2 text-sm text-black hover:opacity-60"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All Syncora Products
          </Link>
        </SlideEffect>

        <SlideEffect>
          <span className="inline-flex rounded-full bg-[#6ECE9D]/15 px-4 py-2 text-xs font-semibold tracking-wider text-[#26845D]">
            {details.eyebrow}
          </span>
        </SlideEffect>

        <SlideEffect>
          <h1 className="mx-auto max-w-4xl bg-gradient-to-b from-black to-black/60 bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent md:text-6xl">
            {product.headline}
          </h1>
        </SlideEffect>

        <SlideEffect className="mx-auto max-w-2xl text-sm leading-relaxed text-[#707070] md:text-lg">
          {product.description}
        </SlideEffect>

        <SlideEffect className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href={product.contactUrl}>
              {product.cta}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Button>

          <Button asChild size="lg" variant="secondary">
            <Link href="#product-capabilities">
              Explore Capabilities
            </Link>
          </Button>
        </SlideEffect>
      </section>

      <SlideEffect isSpring={false}>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-3xl border border-black/10 bg-[#F8F5ED] p-10 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#6ECE9D]/20 text-[#26845D]">
            <Icon size={40} aria-hidden="true" />
          </div>

          <h2 className="text-2xl font-semibold text-black">
            {product.name}
          </h2>

          <p className="text-sm text-[#707070]">
            Product concept and planned capabilities.
            Not a live application screenshot.
          </p>
        </div>
      </SlideEffect>

      <section
        id="product-capabilities"
        className="space-y-9 scroll-mt-24"
      >
        <SectionHeading
          eyebrow="Product Capabilities"
          title={
            productKey === "kiosk"
              ? "Self-Service Kiosk Software Features"
              : "Customer Loyalty & Rewards Features"
          }
          description="Learn about the capabilities and workflows envisioned for this product."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {details.features.map((feature) => (
            <SlideEffect
              key={feature.title}
              isSpring={false}
            >
              <FeatureCard
                feature={{ ...feature, planned: true }}
              />
            </SlideEffect>
          ))}
        </div>
      </section>

      <ProductFAQ productKey={productKey} />

      <RelatedProducts productKey={productKey} />

      <ProductCTA productKey={productKey} />
    </main>
  );
}

export default function ProductPage({
  productKey,
}: {
  productKey: ProductKey;
}) {
  const structuredData =
    getProductStructuredData(productKey);

  return (
    <div className="mx-auto max-w-5xl px-4 xl:px-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Navbar />

      {productKey === "pos" ? (
        <POSPage />
      ) : (
        <OtherProductPage productKey={productKey} />
      )}

      <Footer />
    </div>
  );
}
