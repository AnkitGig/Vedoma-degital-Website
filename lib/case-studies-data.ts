export type CaseStudy = {
  slug: string;
  title: string;
  clientLabel: string;
  isDemo: boolean;
  industry: string;
  market: string;
  objective: string;
  challenges: string[];
  strategy: string[];
  workDelivered: string[];
  illustrativeOutcome: string;
  servicesUsed: string[];
  image: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "indore-retail-local-seo-blueprint",
    title: "Local SEO & Google Maps Growth Blueprint",
    clientLabel: "Demo Project · Regional Lifestyle Retail",
    isDemo: true,
    industry: "Retail & Local Business",
    market: "Indore, India",
    objective:
      "Demonstrate how a multi-category retail store can increase local search visibility, Google Maps discovery, and store visit enquiries.",
    challenges: [
      "Inconsistent business name and address listings across local directories.",
      "Unoptimized Google Business Profile missing primary and secondary categories.",
      "Single generic homepage trying to rank for multiple product categories.",
    ],
    strategy: [
      "Audit and standardize NAP citations across core Indian business directories.",
      "Structure dedicated category and neighborhood-relevant landing pages.",
      "Implement LocalBusiness schema and weekly Google Business Profile updates.",
    ],
    workDelivered: [
      "Google Business Profile audit & category restructuring",
      "Technical SEO cleanup & mobile speed optimization",
      "Dedicated category landing pages with clear enquiry CTAs",
    ],
    illustrativeOutcome:
      "Demo blueprint illustrating our Local SEO methodology. Actual client metrics are published only with verified client approval.",
    servicesUsed: ["local-seo", "technical-seo", "on-page-seo"],
    image: "/images/projects/seo-growth.jpg",
  },
  {
    slug: "d2c-ecommerce-seo-google-ads-blueprint",
    title: "D2C Ecommerce SEO & Google Shopping Architecture",
    clientLabel: "Demo Project · Online Footwear Brand",
    isDemo: true,
    industry: "Ecommerce",
    market: "India & Global",
    objective:
      "Show how an online D2C store can reduce dependence on paid ads by pairing collection SEO with high-intent Google Shopping campaigns.",
    challenges: [
      "Faceted filter URLs creating crawl bloat and duplicate metadata.",
      "Rising cost per acquisition on broad social media campaigns.",
      "Missing Product and BreadcrumbList structured data.",
    ],
    strategy: [
      "Lock down canonical rules for filter parameters and out-of-stock variants.",
      "Optimize top revenue collection pages for commercial-intent keywords.",
      "Segment Google Shopping and Search campaigns by product margin.",
    ],
    workDelivered: [
      "Faceted navigation & canonical governance plan",
      "Collection page SEO copy & Product JSON-LD schema",
      "Segmented Google Ads & retargeting campaign blueprint",
    ],
    illustrativeOutcome:
      "Demo blueprint illustrating our Ecommerce SEO and Paid Media workflow. No fabricated ROAS or revenue numbers are claimed.",
    servicesUsed: ["ecommerce-seo", "google-ads", "technical-seo"],
    image: "/images/projects/paid-ads.jpg",
  },
  {
    slug: "b2b-saas-nextjs-website-seo-blueprint",
    title: "B2B SaaS Next.js Website & International SEO Launch",
    clientLabel: "Demo Project · B2B SaaS Platform",
    isDemo: true,
    industry: "SaaS & Technology",
    market: "USA, UK & India",
    objective:
      "Outline how a B2B software brand can build a fast Next.js marketing site structured for international organic search and demo bookings.",
    challenges: [
      "Slow legacy website failing Core Web Vitals on mobile devices.",
      "No dedicated use-case or regional landing pages for US and UK buyers.",
      "Low-converting contact form with no service or budget qualification.",
    ],
    strategy: [
      "Rebuild marketing site on Next.js App Router with static pre-rendering.",
      "Create use-case, industry, and international landing pages with clean canonicals.",
      "Deploy a structured enquiry form with GA4 conversion tracking readiness.",
    ],
    workDelivered: [
      "Next.js SEO-first website architecture",
      "Use-case & international keyword mapping",
      "Validated multi-field lead qualification form",
    ],
    illustrativeOutcome:
      "Demo blueprint demonstrating our Website Development and International SEO stack.",
    servicesUsed: ["website-development", "international-seo", "technical-seo"],
    image: "/images/projects/web-launch.jpg",
  },
  {
    slug: "skincare-content-social-launch-blueprint",
    title: "Omnichannel Content & Social Launch Blueprint",
    clientLabel: "Demo Project · Modern Skincare Studio",
    isDemo: true,
    industry: "Beauty & Skincare",
    market: "India & UAE",
    objective:
      "Illustrate how a consumer brand can combine SEO buying guides, studio creative production, and vetted creator partnerships.",
    challenges: [
      "Low brand awareness in a crowded skincare category.",
      "Disconnected social visuals and website product messaging.",
      "No organic search content answering ingredient and routine questions.",
    ],
    strategy: [
      "Develop educational blog topic clusters linked to product collections.",
      "Produce cohesive Reels, carousels, and product photography assets.",
      "Partner with vetted niche creators for authentic product demonstrations.",
    ],
    workDelivered: [
      "Editorial SEO content calendar & buying guides",
      "Social media visual system & Reel creative direction",
      "Creator vetting & campaign briefing framework",
    ],
    illustrativeOutcome:
      "Demo blueprint showcasing our Content Marketing, Social Media, and Influencer workflow.",
    servicesUsed: ["content-marketing", "social-media-marketing", "influencer-marketing"],
    image: "/images/projects/social-launch.jpg",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
