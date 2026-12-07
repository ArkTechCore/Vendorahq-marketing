
export const brandIdentity = {
  name: "Syncora",
  url: "https://syncoranyc.com",
  email: "yousufm@syncoranyc.com",
  logo: "/brand/logo.jpeg",
  description:
    "Syncora is an independent retail technology venture developing connected point-of-sale, self-service kiosk, and retail business management software for businesses across the United States.",
  organizationId:
    "https://syncoranyc.com/#organization",
  websiteId:
    "https://syncoranyc.com/#website",
} as const;

export const founderIdentity = {
  name: "Yousuf Mohammed",
  givenName: "Yousuf",
  familyName: "Mohammed",

  jobTitle: "Founder and Lead Software Developer",

  url: `${brandIdentity.url}/founder`,

  personId: `${brandIdentity.url}/founder#person`,

  resumeUrl: `${brandIdentity.url}/founder/resume`,

  resumePdf:
    `${brandIdentity.url}/resumes/Yousuf_Mohammed_Founder_Resume.pdf`,

  image:
    `${brandIdentity.url}/images/yousuf-mohammed.jpg`,

  portfolio:
    "https://myousufcodes.github.io/Digital-Portfolio/",

  description:
    "Yousuf Mohammed is the founder and lead software developer of Syncora, working on retail technology, software engineering, backend development, multi-tenant SaaS architecture, and product development.",

  expertise: [
    "Software Engineering",
    "Full-Stack Development",
    "Python",
    "Django",
    "Django REST Framework",
    "JavaScript",
    "React",
    "Next.js",
    "PostgreSQL",
    "REST APIs",
    "Database Design",
    "Multi-Tenant SaaS Architecture",
    "Retail Technology",
    "Point-of-Sale Software",
    "Application Security",
    "Role-Based Access Control",
    "Payment Integration Architecture",
    "Product Development",
    "Technology Entrepreneurship",
  ],

  languages: [
    "English",
    "Hindi",
    "Urdu",
    "Telugu",
  ],
} as const;

export function getFounderSchema() {
  return {
    "@type": "Person",

    "@id": founderIdentity.personId,

    name: founderIdentity.name,

    givenName: founderIdentity.givenName,

    familyName: founderIdentity.familyName,

    url: founderIdentity.url,

    image: founderIdentity.image,

    jobTitle: founderIdentity.jobTitle,

    description: founderIdentity.description,

    worksFor: {
      "@id": brandIdentity.organizationId,
    },

    sameAs: [
      founderIdentity.portfolio,
    ],

    knowsAbout: founderIdentity.expertise,

    knowsLanguage: founderIdentity.languages,

    subjectOf: {
      "@type": "WebPage",
      "@id": `${founderIdentity.resumeUrl}#webpage`,
      url: founderIdentity.resumeUrl,
      name: "Yousuf Mohammed Professional Resume",
    },
  };
}

export function getFounderProfileSchema() {
  return {
    "@context": "https://schema.org",

    "@graph": [
      getFounderSchema(),

      {
        "@type": "ProfilePage",

        "@id": `${founderIdentity.url}#webpage`,

        url: founderIdentity.url,

        name: "Yousuf Mohammed - Founder of Syncora",

        description: founderIdentity.description,

        inLanguage: "en-US",

        isPartOf: {
          "@id": brandIdentity.websiteId,
        },

        mainEntity: {
          "@id": founderIdentity.personId,
        },

        breadcrumb: {
          "@id": `${founderIdentity.url}#breadcrumb`,
        },
      },

      {
        "@type": "BreadcrumbList",

        "@id": `${founderIdentity.url}#breadcrumb`,

        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: brandIdentity.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Founder",
            item: founderIdentity.url,
          },
        ],
      },
    ],
  };
}

export function getFounderResumeSchema() {
  return {
    "@context": "https://schema.org",

    "@graph": [
      getFounderSchema(),

      {
        "@type": "WebPage",

        "@id": `${founderIdentity.resumeUrl}#webpage`,

        url: founderIdentity.resumeUrl,

        name: "Yousuf Mohammed - Professional Resume",

        description:
          "Professional experience, software projects, technical expertise, and educational background of Yousuf Mohammed, founder of Syncora.",

        inLanguage: "en-US",

        isPartOf: {
          "@id": brandIdentity.websiteId,
        },

        about: {
          "@id": founderIdentity.personId,
        },

        mainEntity: {
          "@id": founderIdentity.personId,
        },

        breadcrumb: {
          "@id": `${founderIdentity.resumeUrl}#breadcrumb`,
        },
      },

      {
        "@type": "BreadcrumbList",

        "@id": `${founderIdentity.resumeUrl}#breadcrumb`,

        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: brandIdentity.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Founder",
            item: founderIdentity.url,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Professional Resume",
            item: founderIdentity.resumeUrl,
          },
        ],
      },
    ],
  };
}

export function getAboutPageSchema() {
  const pageUrl = `${brandIdentity.url}/about`;

  return {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "AboutPage",

        "@id": `${pageUrl}#webpage`,

        url: pageUrl,

        name: "About Syncora - Retail Technology",

        description: brandIdentity.description,

        inLanguage: "en-US",

        isPartOf: {
          "@id": brandIdentity.websiteId,
        },

        about: {
          "@id": brandIdentity.organizationId,
        },

        mainEntity: {
          "@id": brandIdentity.organizationId,
        },

        mentions: {
          "@id": founderIdentity.personId,
        },

        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
      },

      {
        "@type": "BreadcrumbList",

        "@id": `${pageUrl}#breadcrumb`,

        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: brandIdentity.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Syncora",
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
