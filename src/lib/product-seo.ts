
export type ProductKey = "pos" | "kiosk" | "loyalty";

const siteUrl = "https://syncoranyc.com";

export const productSeo = {
  pos: {
    name: "SyncoraPOS",
    url: `${siteUrl}/products/pos`,
    headline: "Retail POS Software Built for Modern Businesses.",
    description:
      "Connected retail point-of-sale software designed for checkout, inventory management, employee controls, sales reporting, and multi-store operations.",
    category: "BusinessApplication",
    image: `${siteUrl}/images/products/pos/platform-dashboard.png`,
    cta: "Request a POS Demo",
    contactUrl: "/contact?type=demo&product=SyncoraPOS",
    faqs: [
      {
        question: "What is SyncoraPOS?",
        answer:
          "SyncoraPOS is a retail point-of-sale and store management platform designed to bring checkout, inventory, employee management, and business reporting together.",
      },
      {
        question: "Who is SyncoraPOS designed for?",
        answer:
          "SyncoraPOS is designed for independent retailers, convenience stores, and growing multi-location retail businesses.",
      },
      {
        question: "Does SyncoraPOS support inventory management?",
        answer:
          "The platform supports product catalogs, stock records, inventory adjustments, receiving workflows, and store-level inventory information.",
      },
      {
        question: "Can I manage multiple stores with SyncoraPOS?",
        answer:
          "SyncoraPOS is designed around centralized merchant management, location-specific operations, and role-based employee permissions.",
      },
      {
        question: "Does SyncoraPOS support card payments?",
        answer:
          "SyncoraPOS is designed for provider-managed payment terminals and verified transaction processing. Supported providers depend on integration validation.",
      },
      {
        question: "How much does SyncoraPOS cost?",
        answer:
          "Provisional subscription pricing starts at $149 per store per month, with one-time setup starting at $399. Hardware, payment processing, taxes, and optional services are additional.",
      },
      {
        question: "Can I request a SyncoraPOS demonstration?",
        answer:
          "Yes. Submit a demonstration request through the Syncora contact page to discuss your business requirements, hardware, and deployment options.",
      },
    ],
  },

  kiosk: {
    name: "SyncoraKiosk",
    url: `${siteUrl}/products/kiosk`,
    headline: "Self-Service Kiosk & Digital Ordering Software.",
    description:
      "SyncoraKiosk is designed for touchscreen self-ordering, digital menus, kitchen display workflows, and compatible point-of-sale integrations.",
    category: "BusinessApplication",
    image: `${siteUrl}/brand/logo.jpeg`,
    cta: "Request Kiosk Information",
    contactUrl: "/contact?type=demo&product=SyncoraKiosk",
    faqs: [
      {
        question: "What is SyncoraKiosk?",
        answer:
          "SyncoraKiosk is a self-service software solution designed around customer ordering, digital menus, and connected business workflows.",
      },
      {
        question: "What businesses is SyncoraKiosk designed for?",
        answer:
          "SyncoraKiosk is designed around the needs of businesses that use customer-facing ordering interfaces, including retail and food-service environments.",
      },
      {
        question: "Does SyncoraKiosk support digital menus?",
        answer:
          "Digital menu browsing, product selection, and order customization are among the envisioned product capabilities.",
      },
      {
        question: "Will SyncoraKiosk include a kitchen display system?",
        answer:
          "Kitchen order queues, preparation tracking, and station workflows are planned capabilities.",
      },
      {
        question: "Can SyncoraKiosk integrate with POS systems?",
        answer:
          "Integrations with compatible point-of-sale systems are planned, subject to API availability and technical validation.",
      },
      {
        question: "How can I learn more about SyncoraKiosk?",
        answer:
          "Contact Syncora to discuss product availability, kiosk hardware requirements, and your business's ordering workflows.",
      },
    ],
  },

  loyalty: {
    name: "SyncoraLoyalty",
    url: `${siteUrl}/products/loyalty`,
    headline: "Retail Customer Loyalty & Rewards Software.",
    description:
      "An upcoming customer loyalty platform designed to connect participating retailers and shoppers through rewards, engagement, and a dedicated mobile experience.",
    category: "BusinessApplication",
    image: `${siteUrl}/brand/logo.jpeg`,
    cta: "Register Your Interest",
    contactUrl:
      "/contact?type=early-access&product=SyncoraLoyalty",
    faqs: [
      {
        question: "What is SyncoraLoyalty?",
        answer:
          "SyncoraLoyalty is an upcoming customer rewards and engagement platform designed for participating retail businesses and their customers.",
      },
      {
        question: "Is SyncoraLoyalty available now?",
        answer:
          "SyncoraLoyalty is currently an upcoming product. Release availability will be announced as development progresses.",
      },
      {
        question: "Will SyncoraLoyalty have a mobile app?",
        answer:
          "A dedicated customer-facing mobile application is part of the planned loyalty experience.",
      },
      {
        question: "Will merchants be able to offer customer rewards?",
        answer:
          "Customer rewards and merchant-specific engagement workflows are among the planned capabilities.",
      },
      {
        question: "How can I register for early access?",
        answer:
          "Submit an early-access inquiry through the Syncora contact page to register your interest in future product availability.",
      },
    ],
  },
} as const;

export function getProductStructuredData(
  productKey: ProductKey
) {
  const product = productSeo[productKey];

  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: product.name,
        item: product.url,
      },
    ],
  };

  const application = {
    "@type": "SoftwareApplication",
    "@id": `${product.url}#software`,
    name: product.name,
    url: product.url,
    description: product.description,
    applicationCategory: product.category,
    image: product.image,
    publisher: {
      "@type": "Organization",
      name: "Syncora",
      url: siteUrl,
    },
  };

  const webpage = {
    "@type": "WebPage",
    "@id": `${product.url}#webpage`,
    url: product.url,
    name: product.headline,
    description: product.description,
    inLanguage: "en-US",
    ...(productKey === "pos"
      ? {
          mainEntity: {
            "@id": `${product.url}#software`,
          },
        }
      : {}),
  };

  return {
    "@context": "https://schema.org",
    "@graph":
      productKey === "pos"
        ? [webpage, application, breadcrumbs]
        : [webpage, breadcrumbs],
  };
}
