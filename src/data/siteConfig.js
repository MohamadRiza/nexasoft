export const SITE_URL = "https://nexasoft.uk";
export const SITE_NAME = "NexaSoft";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const LOGO_URL = `${SITE_URL}/favicon-512x512.png`;

export const SAME_AS_URLS = [
  "https://www.linkedin.com/company/nexasoft-site/",
  "https://www.instagram.com/nexasoft_com",
  "https://www.tiktok.com/@nexasoft_2025",
  "https://github.com/MohamadRiza",
];

export const AREA_SERVED = [
  { "@type": "City", name: "Colombo" },
  { "@type": "City", name: "Kurunegala" },
  { "@type": "City", name: "Narammala" },
  { "@type": "City", name: "Kandy" },
  { "@type": "City", name: "Galle" },
  { "@type": "City", name: "Negombo" },
  { "@type": "City", name: "Gampaha" },
  { "@type": "City", name: "Jaffna" },
  { "@type": "City", name: "London" },
  { "@type": "City", name: "Manchester" },
  { "@type": "City", name: "Dubai" },
  { "@type": "City", name: "Abu Dhabi" },
  { "@type": "City", name: "Sydney" },
  { "@type": "City", name: "Melbourne" },
  { "@type": "City", name: "Auckland" },
  { "@type": "Country", name: "Sri Lanka" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Country", name: "Australia" },
  { "@type": "Country", name: "New Zealand" },
  { "@type": "Country", name: "Saudi Arabia" },
  { "@type": "Country", name: "Qatar" },
  { "@type": "Country", name: "Kuwait" },
  { "@type": "Country", name: "Bahrain" },
  { "@type": "Country", name: "Oman" },
];

export const getOrganizationSchema = () => ({
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: [
    "NexaSoft Sri Lanka",
    "NexaSoft Software Solutions",
    "NexaSoft Software Company",
    "nexasoft.uk",
  ],
  slogan: "Customer-First Software Engineering",
  foundingDate: "2025",
  knowsAbout: [
    "Custom Software Development",
    "Web Application Development",
    "E-Commerce Development",
    "Point of Sale (POS) Systems",
    "Mobile App Development",
    "Offshore Software Engineering",
  ],
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: LOGO_URL,
    width: 512,
    height: 512,
  },
  image: OG_IMAGE,
  description:
    "NexaSoft is a customer-first software development company headquartered in Narammala, Kurunegala, Sri Lanka. We build custom web applications, e-commerce platforms, cloud & offline POS systems, mobile apps, and dedicated offshore IT solutions for businesses in Colombo, Sri Lanka, the UK, UAE, Australia, New Zealand, and worldwide.",
  telephone: "+94-77-660-6914",
  email: "nexasoft.it@gmail.com",
  priceRange: "$$",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Narammala",
    addressRegion: "Kurunegala, North Western Province",
    addressCountry: "LK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 7.4328,
    longitude: 80.2189,
  },
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/#founder`,
    name: "Rawufdeen Mohamad Riza",
    jobTitle: "Founder & Lead Software Engineer",
    image: `${SITE_URL}/Rizas_Image.jpeg`,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "London Metropolitan University",
    },
    sameAs: [
      "https://www.linkedin.com/in/mohamad-riza-rawufdeen-9a6b76254/",
      "https://github.com/MohamadRiza",
    ],
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+94-77-660-6914",
      contactType: "customer support",
      availableLanguage: ["English", "Sinhala", "Tamil"],
      areaServed: ["LK", "GB", "AE", "AU", "NZ", "SA", "QA", "KW", "BH", "OM"],
    },
    {
      "@type": "ContactPoint",
      email: "nexasoft.it@gmail.com",
      contactType: "sales",
      availableLanguage: ["English"],
      areaServed: "Worldwide",
    },
  ],
  areaServed: AREA_SERVED,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software Development & IT Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Web Application & E-Commerce Development",
          url: `${SITE_URL}/prices`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cloud & Offline POS System Development",
          url: `${SITE_URL}/prices`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile App Development (iOS & Android)",
          url: `${SITE_URL}/prices`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Dedicated Offshore Software Development (UK, UAE, Australia & NZ)",
          url: `${SITE_URL}/prices`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Desktop Software & IT Support",
          url: `${SITE_URL}/prices`,
        },
      },
    ],
  },
  sameAs: SAME_AS_URLS,
});

export const getWebSiteSchema = () => ({
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: "NexaSoft Sri Lanka Software Company",
  description:
    "Custom software development, web apps, mobile apps, POS systems & offshore IT solutions based in Sri Lanka, serving Colombo, Kurunegala, UK, UAE, Australia & New Zealand.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
});

export const getBreadcrumbSchema = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: item.name,
    item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
  })),
});

export const getFaqSchema = (path, faqs) => ({
  "@type": "FAQPage",
  "@id": `${SITE_URL}${path === "/" ? "" : path}/#faq`,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
});
