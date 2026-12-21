export type IndustryDetail = {
  slug: string;
  name: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intro: string;
  challenges: string[];
  growthStrategy: string[];
  recommendedServices: string[];
  faqs: { q: string; a: string }[];
};

export const INDUSTRY_DETAILS: IndustryDetail[] = [
  {
    slug: "small-business",
    name: "Small Business",
    h1: "SEO & Digital Marketing for Small Businesses",
    seoTitle: "SEO Agency for Small Business | Affordable Growth Marketing",
    metaDescription:
      "Attract consistent local and regional customers with VEDOMA DIGITAL SEO, Google Ads, and conversion-ready websites tailored for small businesses.",
    primaryKeyword: "SEO Agency for Small Business",
    secondaryKeywords: ["small business digital marketing", "affordable SEO services", "local SEO for small business"],
    intro:
      "Small businesses need marketing that respects tight budgets and delivers measurable enquiries. We focus on high-intent Google Search, Local SEO, and clear landing pages so every rupee or dollar works harder.",
    challenges: [
      "Limited budgets that cannot afford wasted ad spend or bloated retainers.",
      "Competing against larger national brands in Google Search.",
      "Outdated websites that fail to turn visitors into phone calls or form fills.",
    ],
    growthStrategy: [
      "Prioritize bottom-of-funnel service and local keywords first.",
      "Optimize Google Business Profile and local citations for nearby buyers.",
      "Build fast, clear enquiry funnels with transparent monthly reporting.",
    ],
    recommendedServices: ["seo", "local-seo", "google-ads", "website-development"],
    faqs: [
      {
        q: "How much should a small business budget for SEO?",
        a: "Our proposed SEO retainers start around ₹15,000/month in India and $500/month internationally, depending on competition and scope.",
      },
      {
        q: "Should a small business start with SEO or Google Ads?",
        a: "If you need immediate leads this month, Google Ads helps right away while SEO builds compounding, lower-cost organic traffic over 3–6 months.",
      },
    ],
  },
  {
    slug: "ecommerce",
    name: "Ecommerce",
    h1: "Ecommerce SEO & Performance Marketing for Online Stores",
    seoTitle: "Ecommerce SEO Agency | Scale Organic Store Traffic & Sales",
    metaDescription:
      "Grow your online store with ecommerce SEO, collection page optimization, Product schema, and profitable Google Shopping campaigns.",
    primaryKeyword: "Ecommerce SEO Agency",
    secondaryKeywords: ["ecommerce SEO services", "Shopify SEO", "Google Shopping management"],
    intro:
      "Rising paid acquisition costs squeeze ecommerce margins. We help D2C and online retail brands build durable organic category rankings alongside profitable Google Shopping and Meta retargeting.",
    challenges: [
      "Over-reliance on paid ads with rising customer acquisition costs.",
      "Thin category pages and duplicate filter URLs hurting organic crawlability.",
      "Missing product schema and slow mobile checkout journeys.",
    ],
    growthStrategy: [
      "Map commercial keywords to high-margin collection and product pages.",
      "Clean up technical canonicals, pagination, and Product/Offer structured data.",
      "Pair organic buying guides with high-intent Google Shopping campaigns.",
    ],
    recommendedServices: ["ecommerce-seo", "technical-seo", "google-ads", "social-media-marketing"],
    faqs: [
      {
        q: "Can you optimize Shopify and WooCommerce stores?",
        a: "Yes. We optimize collection templates, product metadata, canonical rules, schema markup, and store speed across Shopify, WooCommerce, and custom storefronts.",
      },
    ],
  },
  {
    slug: "saas",
    name: "SaaS",
    h1: "SaaS SEO & Demand Generation for Software Companies",
    seoTitle: "SaaS SEO Agency | Organic Demo & Trial Pipeline Growth",
    metaDescription:
      "Drive qualified software demos and trials with technical SEO, comparison content, and international search strategy for SaaS companies.",
    primaryKeyword: "SaaS SEO Agency",
    secondaryKeywords: ["B2B SaaS marketing", "software SEO strategy", "international SaaS SEO"],
    intro:
      "SaaS buyers research extensively before booking a demo. We build bottom-of-funnel use-case pages, integration hubs, and international SEO architectures that capture high-intent software buyers.",
    challenges: [
      "High CPCs on competitive software keywords in the US, UK, and global markets.",
      "Blog traffic that never converts into product signups or demo requests.",
      "JavaScript-heavy marketing sites with weak technical SEO foundations.",
    ],
    growthStrategy: [
      "Create dedicated use-case, alternative, and comparison landing pages.",
      "Optimize Next.js/React rendering, Core Web Vitals, and schema markup.",
      "Target USA, UK, Canada, Australia, and India with clean regional positioning.",
    ],
    recommendedServices: ["seo", "technical-seo", "international-seo", "content-marketing"],
    faqs: [
      {
        q: "How do you help SaaS companies target US and UK buyers from India?",
        a: "We align messaging, pricing context, keyword research, and technical international SEO signals specifically for North American and European search behavior.",
      },
    ],
  },
  {
    slug: "startups",
    name: "Startups",
    h1: "SEO & Growth Marketing for Startups",
    seoTitle: "SEO Services for Startups | Scalable Organic Acquisition",
    metaDescription:
      "Build your startup's organic growth engine with lean technical SEO, high-converting landing pages, and targeted Google Ads.",
    primaryKeyword: "SEO Services for Startups",
    secondaryKeywords: ["startup digital marketing", "startup SEO roadmap", "early-stage growth agency"],
    intro:
      "Startups need traction without wasting runway. We help early and growth-stage teams establish clean technical SEO foundations, validate messaging with targeted ads, and build compounding content assets.",
    challenges: [
      "New domains with low authority trying to compete in crowded categories.",
      "Limited internal marketing bandwidth and tight launch timelines.",
      "Unclear messaging that confuses first-time website visitors.",
    ],
    growthStrategy: [
      "Target long-tail, high-intent problem queries with lower competition.",
      "Launch fast, conversion-focused landing pages built on clean Next.js code.",
      "Combine rapid Google Ads validation with a 6-month SEO content roadmap.",
    ],
    recommendedServices: ["seo", "website-development", "content-marketing", "google-ads"],
    faqs: [
      {
        q: "When should a startup invest in SEO?",
        a: "From day one of launching your site—getting your URL structure, metadata, and core landing pages right early prevents costly migrations later.",
      },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    h1: "Real Estate SEO & Lead Generation Campaigns",
    seoTitle: "Real Estate Digital Marketing & SEO Agency",
    metaDescription:
      "Generate qualified property enquiries with local SEO, project landing pages, and targeted Google & Meta Ads for real estate developers and agencies.",
    primaryKeyword: "Real Estate SEO Agency",
    secondaryKeywords: ["real estate digital marketing", "property lead generation", "real estate Google Ads"],
    intro:
      "Property buyers search by neighborhood, project type, and budget long before scheduling a site visit. We help developers, brokers, and property platforms capture high-intent local and NRI enquiries.",
    challenges: [
      "Aggregator portals dominating generic property search results.",
      "High volume of unqualified leads from broad social ad targeting.",
      "Slow, image-heavy project websites that struggle on mobile.",
    ],
    growthStrategy: [
      "Build fast, location-specific project pages targeting neighborhood keywords.",
      "Optimize Google Business Profiles for eligible sales offices.",
      "Run geo-fenced Google Search and Meta lead forms with qualification fields.",
    ],
    recommendedServices: ["local-seo", "google-ads", "website-development", "social-media-marketing"],
    faqs: [
      {
        q: "Can you generate leads for both residential and commercial projects?",
        a: "Yes. We tailor keyword intent, landing page qualification questions, and ad targeting separately for residential buyers, investors, and commercial tenants.",
      },
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    h1: "Healthcare SEO & Patient Acquisition Marketing",
    seoTitle: "Healthcare Digital Marketing & Medical SEO Agency",
    metaDescription:
      "Help patients find your clinic, hospital, or healthcare brand with ethical Local SEO, clear medical service pages, and Google Ads.",
    primaryKeyword: "Healthcare SEO Agency",
    secondaryKeywords: ["medical SEO services", "clinic local SEO", "healthcare digital marketing"],
    intro:
      "Patients rely on Google Search and Google Maps to find trusted doctors, clinics, and diagnostic centers. We build clear, trustworthy, compliant digital presences that turn local searches into appointment bookings.",
    challenges: [
      "Low visibility in local map packs for specialty treatments.",
      "Unclear service pages that fail to answer patient questions.",
      "Strict advertising policies on medical and healthcare keywords.",
    ],
    growthStrategy: [
      "Create dedicated, easy-to-read treatment and specialty landing pages.",
      "Optimize verified clinic Google Business Profiles and local citations.",
      "Ensure mobile-first appointment enquiry forms and clear trust signals.",
    ],
    recommendedServices: ["local-seo", "on-page-seo", "website-development", "google-ads"],
    faqs: [
      {
        q: "Do you follow healthcare advertising and accuracy standards?",
        a: "Yes. We avoid exaggerated medical claims, fabricated reviews, or non-compliant ad copy, focusing on clear, accurate patient information.",
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryDetail | undefined {
  return INDUSTRY_DETAILS.find((i) => i.slug === slug);
}
