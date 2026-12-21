export type CountryLanding = {
  slug: "india" | "usa" | "uk" | "uae" | "canada" | "australia";
  countryName: string;
  hreflang: "en-IN" | "en-US" | "en-GB" | "en-AE" | "en-CA" | "en-AU";
  currency: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroBadge: string;
  intro: string;
  marketLandscape: string;
  whyVedoma: string[];
  focusServices: { slug: string; title: string; reason: string }[];
  keyIndustries: string[];
  faqs: { q: string; a: string }[];
};

export const COUNTRY_PAGES: CountryLanding[] = [
  {
    slug: "india",
    countryName: "India",
    hreflang: "en-IN",
    currency: "INR (₹)",
    h1: "Digital Marketing & SEO Agency in India",
    seoTitle: "Digital Marketing Agency in India | SEO & Growth Services",
    metaDescription:
      "VEDOMA DIGITAL helps Indian startups, D2C brands, and local businesses grow through SEO, Google Ads, social media marketing, and fast Next.js websites.",
    primaryKeyword: "Digital Marketing Agency in India",
    secondaryKeywords: ["SEO company in India", "SEO services in India", "affordable SEO services in India"],
    heroBadge: "India Market Hub · INR Pricing",
    intro:
      "From fast-growing tier-2 hubs like Indore and Bhopal to metro markets like Mumbai, Delhi, Bangalore, Hyderabad, and Pune, Indian search behavior is mobile-first, price-conscious, and increasingly competitive.",
    marketLandscape:
      "Businesses across India face rising CPCs on Meta and Google Ads. Combining technical SEO, regional language-aware English content, and conversion-focused landing pages builds durable organic pipeline without burning ad budgets.",
    whyVedoma: [
      "Headquartered in Indore, Madhya Pradesh with deep understanding of Indian buyer behavior",
      "Transparent INR retainers starting from ₹15,000/month for SEO management",
      "Dedicated coverage across metro and emerging Indian cities",
      "Seamless WhatsApp, email, and video-call collaboration in IST",
    ],
    focusServices: [
      { slug: "seo", title: "Search Engine Optimization", reason: "Capture high-intent B2B, SaaS, and local searches across India." },
      { slug: "ecommerce-seo", title: "Ecommerce SEO", reason: "Help D2C brands reduce reliance on paid ads on Shopify and WooCommerce." },
      { slug: "google-ads", title: "Google Ads Management", reason: "Generate immediate qualified leads in competitive metro markets." },
      { slug: "local-seo", title: "Local SEO", reason: "Win Google Maps visibility for clinics, real estate, and regional services." },
    ],
    keyIndustries: ["D2C & Ecommerce", "SaaS & IT Services", "Real Estate", "Healthcare & Clinics", "Small & Mid-Size Businesses"],
    faqs: [
      {
        q: "Where is VEDOMA DIGITAL located in India?",
        a: "Our physical studio is in Indore, Madhya Pradesh, and we work remotely with clients across Mumbai, Delhi NCR, Bangalore, Hyderabad, Pune, Bhopal, and pan-India.",
      },
      {
        q: "What are your typical SEO retainers in India?",
        a: "Proposed SEO management retainers in India range from ₹15,000 to ₹40,000/month depending on website size and competition, excluding GST and third-party tools.",
      },
    ],
  },
  {
    slug: "usa",
    countryName: "United States",
    hreflang: "en-US",
    currency: "USD ($)",
    h1: "SEO & Digital Marketing Agency Serving US Businesses",
    seoTitle: "SEO Agency USA | Organic Search & Google Ads for US Brands",
    metaDescription:
      "Partner with VEDOMA DIGITAL for US-focused SEO, ecommerce SEO, technical audits, and Google Ads management. High-craft execution with USD retainers.",
    primaryKeyword: "SEO Agency USA",
    secondaryKeywords: ["SEO services for small business USA", "ecommerce SEO agency USA", "digital marketing agency USA"],
    heroBadge: "United States · USD Pricing",
    intro:
      "US search results are among the most competitive in the world, where high CPCs make organic search essential for sustainable customer acquisition. We help American small businesses, SaaS teams, and ecommerce stores compete smarter.",
    marketLandscape:
      "In the US market, generic content no longer ranks. Success requires clean technical SEO, American English search-intent mapping, authoritative topical depth, and fast mobile-first landing pages.",
    whyVedoma: [
      "US-English copywriting and commercial keyword mapping tailored to American search intent",
      "Senior-level technical SEO and Next.js engineering at cost-efficient USD retainers ($500–$1,250/mo)",
      "Overlapping EST/PST meeting windows for weekly check-ins and reporting",
      "No long-term lock-in contracts or fabricated vanity metrics",
    ],
    focusServices: [
      { slug: "seo", title: "Search Engine Optimization", reason: "Build compounding organic rankings for competitive US commercial queries." },
      { slug: "ecommerce-seo", title: "Ecommerce SEO", reason: "Scale Shopify and WooCommerce category traffic alongside Google Shopping." },
      { slug: "technical-seo", title: "Technical SEO", reason: "Fix Core Web Vitals, crawl budget, and JavaScript rendering issues." },
      { slug: "google-ads", title: "Google Ads Management", reason: "Tighten US search-term targeting to protect high-CPC budgets." },
    ],
    keyIndustries: ["B2B SaaS", "Ecommerce & D2C", "Small & Local Service Businesses", "Startups"],
    faqs: [
      {
        q: "How do you collaborate with US clients across time zones?",
        a: "We schedule discovery and reporting calls during US morning hours (EST/CST) and provide asynchronous updates via email and shared dashboards.",
      },
      {
        q: "Do you claim a physical office in the United States?",
        a: "No. We operate transparently as an India-based agency serving US clients remotely—no virtual addresses or fake local listings.",
      },
    ],
  },
  {
    slug: "uk",
    countryName: "United Kingdom",
    hreflang: "en-GB",
    currency: "GBP (£)",
    h1: "SEO & Digital Marketing Agency for UK Businesses",
    seoTitle: "SEO Agency UK | Organic Search & Digital Growth Services",
    metaDescription:
      "Grow your UK business on Google.co.uk with technical SEO, British-English content, ecommerce SEO, and Google Ads management from VEDOMA DIGITAL.",
    primaryKeyword: "SEO Agency UK",
    secondaryKeywords: ["SEO services UK", "digital marketing agency UK", "ecommerce SEO services UK"],
    heroBadge: "United Kingdom · GBP Pricing",
    intro:
      "UK buyers expect clarity, credibility, and fast mobile experiences. We help British SMEs, ecommerce brands, and B2B service providers earn visibility across Google.co.uk without agency bloat.",
    marketLandscape:
      "From London service firms to UK-wide online retailers, regional spelling, GBP pricing clarity, and strict compliance with UK advertising and privacy standards matter for both rankings and conversion rates.",
    whyVedoma: [
      "British-English content localization and UK search-intent keyword research",
      "Convenient IST–GMT overlap for real-time morning and afternoon calls",
      "Transparent GBP retainer options and direct access to specialists",
      "GDPR-conscious analytics and clean enquiry form architecture",
    ],
    focusServices: [
      { slug: "seo", title: "Search Engine Optimization", reason: "Target commercial UK queries with structured service and category pages." },
      { slug: "ecommerce-seo", title: "Ecommerce SEO", reason: "Optimize UK online stores for high-intent product discovery." },
      { slug: "content-marketing", title: "Content Marketing", reason: "Publish authoritative British-English guides that build buyer trust." },
      { slug: "website-development", title: "Website Development", reason: "Upgrade slow legacy sites to fast, accessible Next.js builds." },
    ],
    keyIndustries: ["Professional Services", "Ecommerce Retail", "B2B SaaS", "Healthcare & Wellness"],
    faqs: [
      {
        q: "Are your time zones compatible with UK business hours?",
        a: "Yes. India (IST) is 4.5 to 5.5 hours ahead of London (GMT/BST), giving us a full half-day of live overlap every weekday.",
      },
    ],
  },
  {
    slug: "uae",
    countryName: "United Arab Emirates",
    hreflang: "en-AE",
    currency: "AED",
    h1: "Digital Marketing & SEO Agency for Dubai & UAE",
    seoTitle: "SEO Agency Dubai & UAE | Digital Marketing Services",
    metaDescription:
      "Scale your brand in Dubai, Abu Dhabi, and the UAE with high-intent SEO, Google Ads, real estate lead generation, and modern web development.",
    primaryKeyword: "SEO Agency Dubai",
    secondaryKeywords: ["digital marketing agency Dubai", "SEO services UAE", "Google Ads agency Dubai"],
    heroBadge: "Dubai & UAE · AED Pricing",
    intro:
      "Dubai and the wider UAE feature one of the highest mobile and digital adoption rates globally. Competition in real estate, hospitality, healthcare, and luxury retail demands sharp positioning and fast-loading web experiences.",
    marketLandscape:
      "With a diverse international buyer base searching in English across Dubai and Abu Dhabi, clear service pages, high-trust visual design, and tightly targeted Google Ads separate qualified enquiries from low-intent clicks.",
    whyVedoma: [
      "Close IST–GST time zone alignment (only 1.5 hours difference) for rapid collaboration",
      "Strong experience across real estate, hospitality, healthcare, and ecommerce",
      "Premium visual design and fast mobile performance suited to UAE expectations",
      "Transparent AED-aligned retainer structures",
    ],
    focusServices: [
      { slug: "seo", title: "Search Engine Optimization", reason: "Capture high-value English commercial searches across Dubai and UAE." },
      { slug: "google-ads", title: "Google Ads Management", reason: "Target high-intent buyers in real estate, clinics, and B2B services." },
      { slug: "website-development", title: "Website Development", reason: "Deliver luxury-grade speed and mobile UX that builds instant trust." },
      { slug: "social-media-marketing", title: "Social Media Marketing", reason: "Maintain polished Instagram and LinkedIn brand presence." },
    ],
    keyIndustries: ["Real Estate & Developers", "Healthcare & Clinics", "Hospitality & Retail", "B2B Services"],
    faqs: [
      {
        q: "How closely do our working hours align with Dubai?",
        a: "India is only 1.5 hours ahead of UAE (GST), allowing near-real-time communication throughout your entire workday.",
      },
    ],
  },
  {
    slug: "canada",
    countryName: "Canada",
    hreflang: "en-CA",
    currency: "CAD ($)",
    h1: "SEO & Digital Marketing Agency for Canadian Businesses",
    seoTitle: "SEO Agency Canada | Organic Growth & Google Ads Management",
    metaDescription:
      "Attract customers across Toronto, Vancouver, and all of Canada with VEDOMA DIGITAL SEO, ecommerce optimization, and Google Ads management.",
    primaryKeyword: "SEO Agency Canada",
    secondaryKeywords: ["digital marketing agency Canada", "Canadian SEO services", "small business SEO Canada"],
    heroBadge: "Canada · CAD Pricing",
    intro:
      "Canadian businesses in Toronto, Vancouver, Calgary, and Montreal face stiff competition from both local players and US brands. We help Canadian companies own their regional and national organic search presence.",
    marketLandscape:
      "Targeting Google.ca effectively requires Canadian-English nuance, localized city and province relevance where appropriate, and clean technical SEO that outpaces slower legacy competitors.",
    whyVedoma: [
      "Keyword research tailored specifically to Google.ca search volume and intent",
      "Cost-effective CAD-aligned retainers without sacrificing senior execution",
      "Clean Next.js web development and technical SEO implementation",
      "Clear monthly reporting on organic clicks, leads, and campaign ROI",
    ],
    focusServices: [
      { slug: "seo", title: "Search Engine Optimization", reason: "Build sustainable Google.ca rankings for core commercial terms." },
      { slug: "local-seo", title: "Local SEO", reason: "Strengthen regional visibility for Canadian service providers." },
      { slug: "ecommerce-seo", title: "Ecommerce SEO", reason: "Grow organic product discovery for Canadian online stores." },
      { slug: "google-ads", title: "Google Ads Management", reason: "Capture immediate search demand across target provinces." },
    ],
    keyIndustries: ["Small Businesses", "Ecommerce", "Real Estate", "SaaS & Startups"],
    faqs: [
      {
        q: "Do you support both national Canadian campaigns and city-level targeting?",
        a: "Yes. We build national organic strategies as well as province or city-focused landing pages when your service model justifies them.",
      },
    ],
  },
  {
    slug: "australia",
    countryName: "Australia",
    hreflang: "en-AU",
    currency: "AUD ($)",
    h1: "SEO & Digital Marketing Agency for Australian Businesses",
    seoTitle: "SEO Services Australia | Digital Marketing Agency Australia",
    metaDescription:
      "Grow your Australian business across Sydney, Melbourne, Brisbane, and nationwide with VEDOMA DIGITAL SEO, web development, and Google Ads.",
    primaryKeyword: "SEO Services Australia",
    secondaryKeywords: ["digital marketing agency Australia", "SEO agency Australia", "Australian ecommerce SEO"],
    heroBadge: "Australia · AUD Pricing",
    intro:
      "Australian consumers research thoroughly online before choosing a service provider or ecommerce brand. We help businesses in Sydney, Melbourne, Brisbane, Perth, and across Australia turn Google.com.au searches into enquiries.",
    marketLandscape:
      "With high labor and agency costs domestically, Australian businesses partner with VEDOMA DIGITAL for disciplined technical SEO, Australian-English content, and fast, conversion-focused websites.",
    whyVedoma: [
      "Australian-English copywriting and Google.com.au keyword strategy",
      "Morning AEST overlap for convenient live strategy and review calls",
      "Transparent AUD-aligned pricing with clear deliverables",
      "Focus on qualified enquiries rather than vanity impressions",
    ],
    focusServices: [
      { slug: "seo", title: "Search Engine Optimization", reason: "Rank for commercial Australian keywords without bloated retainers." },
      { slug: "ecommerce-seo", title: "Ecommerce SEO", reason: "Improve organic category visibility and product schema." },
      { slug: "google-ads", title: "Google Ads Management", reason: "Drive immediate, high-intent leads across major Australian metros." },
      { slug: "website-development", title: "Website Development", reason: "Modernize slow sites into fast, mobile-first conversion hubs." },
    ],
    keyIndustries: ["Trades & Local Services", "Ecommerce & Retail", "Healthcare", "B2B & SaaS"],
    faqs: [
      {
        q: "How do meetings work between India and Australia?",
        a: "India (IST) and Australian Eastern Time (AEST/AEDT) share a convenient afternoon/morning window for live calls and campaign reviews.",
      },
    ],
  },
];

export type IndiaSubPage = {
  slug: "digital-marketing-agency" | "seo-services" | "ecommerce-seo";
  h1: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  intro: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
  relatedServices: string[];
  faqs: { q: string; a: string }[];
};

export const INDIA_SUBPAGES: IndiaSubPage[] = [
  {
    slug: "digital-marketing-agency",
    h1: "Full-Service Digital Marketing Agency in India",
    seoTitle: "Digital Marketing Agency in India | SEO, Ads & Web Growth",
    metaDescription:
      "VEDOMA DIGITAL is a results-focused digital marketing agency in India offering SEO, Google Ads, social media marketing, and website development.",
    primaryKeyword: "Digital Marketing Agency in India",
    intro:
      "Indian businesses need integrated digital marketing—not disconnected freelancers running ads to slow websites. We connect SEO, Google Ads, social media, and web engineering into one measurable growth system.",
    sections: [
      {
        heading: "Why Indian Brands Outgrow Disconnected Marketing",
        body: "When your SEO team, ad buyer, and web developer don't talk, conversion rates suffer. We align search intent, ad messaging, landing page speed, and analytics tracking under one roof.",
        bullets: [
          "Unified strategy across SEO, Google Ads, Meta Ads, and Social Media",
          "Fast Next.js landing pages built for mobile-first Indian users on 4G/5G",
          "Transparent INR monthly retainers with clear deliverables",
        ],
      },
      {
        heading: "Built for Startups, SMEs & Scaling Brands",
        body: "Whether you are launching in Indore or scaling nationwide across Mumbai, Delhi, Bangalore, Hyderabad, and Pune, we tailor channel mix to your unit economics.",
      },
    ],
    relatedServices: ["seo", "google-ads", "social-media-marketing", "website-development"],
    faqs: [
      {
        q: "Can we start with one service like SEO and add Google Ads later?",
        a: "Yes. Many Indian clients start with SEO or Website Development and layer in Google Ads or Social Media Marketing as their pipeline grows.",
      },
    ],
  },
  {
    slug: "seo-services",
    h1: "SEO Services in India Built for Qualified Business Leads",
    seoTitle: "SEO Services in India | Technical, Local & Organic SEO",
    metaDescription:
      "Affordable, transparent SEO services in India by VEDOMA DIGITAL. Technical SEO, on-page optimization, local SEO, and content strategy that drives enquiries.",
    primaryKeyword: "SEO Services in India",
    intro:
      "Our India SEO programs focus on commercial-intent keywords, clean technical foundations, and steady authority growth so your business captures buyers actively searching on Google.co.in.",
    sections: [
      {
        heading: "What Makes Our India SEO Approach Different",
        body: "Instead of selling automated backlink packages, we prioritize the technical health, content clarity, and search-intent mapping that Google rewards long-term.",
        bullets: [
          "Technical crawl, Core Web Vitals, and schema implementation",
          "Unique primary keyword mapping for every service and city page",
          "Google Search Console & GA4 tracking tied to real form enquiries",
        ],
      },
      {
        heading: "Pricing & Scope Clarity",
        body: "Proposed SEO retainers for Indian businesses start at ₹15,000–₹40,000/month depending on competition, site size, and content velocity.",
      },
    ],
    relatedServices: ["seo", "technical-seo", "local-seo", "on-page-seo"],
    faqs: [
      {
        q: "Do you work with B2B as well as local Indian businesses?",
        a: "Yes. We optimize national B2B/SaaS websites as well as multi-city service businesses and local clinics or retail brands.",
      },
    ],
  },
  {
    slug: "ecommerce-seo",
    h1: "Ecommerce SEO Agency in India for D2C & Online Stores",
    seoTitle: "Ecommerce SEO Agency India | Shopify & WooCommerce SEO",
    metaDescription:
      "Scale organic traffic and reduce paid ad dependency for your Indian ecommerce store with collection SEO, technical cleanup, and Product schema.",
    primaryKeyword: "Ecommerce SEO Agency India",
    intro:
      "Indian D2C brands face skyrocketing Meta and Google CPCs. Ecommerce SEO builds a compounding organic channel across your highest-margin product categories and buying guides.",
    sections: [
      {
        heading: "Solving Common Indian Ecommerce SEO Bottlenecks",
        body: "Most Shopify and WooCommerce stores lose organic visibility due to duplicate filter URLs, thin collection pages, and heavy unoptimized product images.",
        bullets: [
          "Commercial collection & sub-category keyword optimization",
          "Canonical & faceted URL governance to prevent index bloat",
          "Product, Offer & BreadcrumbList JSON-LD structured data",
        ],
      },
      {
        heading: "Combining Organic SEO With Google Shopping",
        body: "We align your organic category structure with Google Merchant Center feeds so paid Shopping and organic Search reinforce each other.",
      },
    ],
    relatedServices: ["ecommerce-seo", "technical-seo", "google-ads"],
    faqs: [
      {
        q: "How long does ecommerce SEO take to impact store traffic?",
        a: "Technical and collection-page improvements often show indexing and impression gains within 4–8 weeks, with compounding non-branded traffic building over 3–6 months.",
      },
    ],
  },
];

export type CityLanding = {
  slug: "indore" | "bhopal" | "mumbai" | "delhi" | "bangalore" | "hyderabad" | "pune";
  cityName: string;
  stateName: string;
  isHeadquarters: boolean;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intro: string;
  localContext: string;
  focusIndustries: string[];
  recommendedServices: string[];
  faqs: { q: string; a: string }[];
};

export const CITY_PAGES: CityLanding[] = [
  {
    slug: "indore",
    cityName: "Indore",
    stateName: "Madhya Pradesh",
    isHeadquarters: true,
    h1: "Digital Marketing & SEO Agency in Indore",
    seoTitle: "Digital Marketing Agency in Indore | SEO Company in Indore",
    metaDescription:
      "VEDOMA DIGITAL is an Indore-based digital marketing and SEO agency offering technical SEO, local SEO, Google Ads, social media, and website development.",
    primaryKeyword: "Digital Marketing Agency in Indore",
    secondaryKeywords: ["SEO company in Indore", "SEO services Indore", "website development Indore"],
    intro:
      "Headquartered on Kanadia Road in Indore, VEDOMA DIGITAL partners with local businesses, startups, clinics, real estate developers, and D2C brands across Indore—and brings global-grade SEO execution right to your doorstep.",
    localContext:
      "As Central India's fastest-growing commercial and IT hub, Indore businesses are competing more aggressively on Google Maps and organic search than ever before. Because our physical studio is in Indore, we can meet in person, run studio content shoots, and manage your full digital growth.",
    focusIndustries: ["Retail & D2C", "Healthcare & Clinics", "Real Estate", "Education & Coaching", "IT & Startups"],
    recommendedServices: ["seo", "local-seo", "google-ads", "social-media-marketing", "website-development"],
    faqs: [
      {
        q: "Can we visit VEDOMA DIGITAL's office in Indore?",
        a: "Yes. Our studio is located at Treeinova Technologies, Kanadia Rd, Sector A, Sanvid Nagar, Indore, MP 452018. Please book a discovery call or email vedomacare@gmail.com to schedule a meeting.",
      },
    ],
  },
  {
    slug: "bhopal",
    cityName: "Bhopal",
    stateName: "Madhya Pradesh",
    isHeadquarters: false,
    h1: "Digital Marketing & SEO Services in Bhopal",
    seoTitle: "Digital Marketing Agency in Bhopal | SEO & Growth Services",
    metaDescription:
      "Grow your Bhopal business with VEDOMA DIGITAL SEO, Google Ads, social media marketing, and high-converting websites. Close regional support from MP.",
    primaryKeyword: "Digital Marketing Agency in Bhopal",
    secondaryKeywords: ["SEO services in Bhopal", "website development Bhopal", "Google Ads Bhopal"],
    intro:
      "Businesses in Bhopal—from healthcare clinics and educational institutes to real estate and retail—increasingly rely on Google Search and social media to win trust before a customer ever visits.",
    localContext:
      "Operating from neighboring Indore in Madhya Pradesh, our team understands the regional Bhopal market closely while delivering modern technical SEO, Google Ads, and web development remotely (with on-site sessions available by arrangement).",
    focusIndustries: ["Education & Institutions", "Healthcare", "Real Estate", "Hospitality & Retail"],
    recommendedServices: ["local-seo", "seo", "google-ads", "website-development"],
    faqs: [
      {
        q: "Do you have a physical branch in Bhopal?",
        a: "Our studio is based in Indore, MP, and we serve Bhopal clients seamlessly online with optional on-site strategy or shoot days when needed.",
      },
    ],
  },
  {
    slug: "mumbai",
    cityName: "Mumbai",
    stateName: "Maharashtra",
    isHeadquarters: false,
    h1: "SEO & Digital Marketing Services for Mumbai Businesses",
    seoTitle: "SEO Services in Mumbai | Digital Marketing Agency for Mumbai",
    metaDescription:
      "Compete in Mumbai's high-intent digital market with VEDOMA DIGITAL technical SEO, ecommerce SEO, Google Ads, and fast Next.js websites.",
    primaryKeyword: "SEO Services in Mumbai",
    secondaryKeywords: ["digital marketing Mumbai", "ecommerce SEO Mumbai", "Google Ads agency Mumbai"],
    intro:
      "Mumbai is India's commercial capital, where search competition and ad costs are among the highest in the country. Standing out requires disciplined technical SEO, sharp conversion copy, and zero wasted ad spend.",
    localContext:
      "We partner remotely with Mumbai D2C brands, financial and professional service firms, real estate developers, and B2B companies—delivering senior-level execution without inflated metro agency overhead.",
    focusIndustries: ["D2C & Retail", "Financial & Professional Services", "Real Estate", "Healthcare"],
    recommendedServices: ["seo", "ecommerce-seo", "google-ads", "website-development"],
    faqs: [
      {
        q: "How do you work with Mumbai clients remotely?",
        a: "We collaborate via scheduled video calls, shared analytics dashboards, and direct email/WhatsApp communication during full IST business hours.",
      },
    ],
  },
  {
    slug: "delhi",
    cityName: "Delhi NCR",
    stateName: "Delhi",
    isHeadquarters: false,
    h1: "SEO & Digital Marketing Services for Delhi NCR",
    seoTitle: "SEO Agency for Delhi NCR | Digital Marketing & Google Ads",
    metaDescription:
      "Capture organic search demand and qualified leads across Delhi, Gurugram, and Noida with VEDOMA DIGITAL SEO and performance marketing.",
    primaryKeyword: "SEO Services in Delhi",
    secondaryKeywords: ["digital marketing Delhi NCR", "SEO company Gurugram Noida", "Google Ads Delhi"],
    intro:
      "Across Delhi, Gurugram, and Noida, startups, B2B enterprises, healthcare networks, and consumer brands battle daily for page-one visibility. We build structured SEO and paid search engines that turn that demand into qualified enquiries.",
    localContext:
      "Our remote delivery model gives Delhi NCR teams direct access to technical SEO specialists, content strategists, and Next.js developers focused on measurable pipeline rather than vanity metrics.",
    focusIndustries: ["Startups & SaaS", "Ecommerce & Consumer Brands", "Healthcare", "B2B Services"],
    recommendedServices: ["seo", "technical-seo", "google-ads", "content-marketing"],
    faqs: [
      {
        q: "Do you serve businesses in Gurugram and Noida as well?",
        a: "Yes. We work remotely with businesses across the entire Delhi NCR region.",
      },
    ],
  },
  {
    slug: "bangalore",
    cityName: "Bangalore",
    stateName: "Karnataka",
    isHeadquarters: false,
    h1: "SEO & Growth Marketing for Bangalore Startups & SaaS",
    seoTitle: "SEO Agency for Bangalore | SaaS, Startup & Tech SEO",
    metaDescription:
      "Help your Bangalore startup, SaaS product, or D2C brand rank globally with VEDOMA DIGITAL technical SEO, Next.js web builds, and content marketing.",
    primaryKeyword: "SEO Agency Bangalore",
    secondaryKeywords: ["SaaS SEO Bangalore", "startup marketing Bangalore", "technical SEO Bangalore"],
    intro:
      "Bangalore's tech and startup ecosystem builds products for both India and the world. Your marketing website and SEO architecture need to match the quality of your engineering.",
    localContext:
      "We work closely with Bangalore founders and product teams on technical Next.js SEO, international search expansion (USA, UK, UAE), and bottom-of-funnel content clusters.",
    focusIndustries: ["B2B SaaS", "Early & Growth Startups", "D2C Brands", "IT & AI Services"],
    recommendedServices: ["technical-seo", "international-seo", "seo", "website-development"],
    faqs: [
      {
        q: "Can you integrate directly with our engineering team on Next.js or React sites?",
        a: "Yes. We specialize in Next.js App Router technical SEO, structured data, and Core Web Vitals optimization.",
      },
    ],
  },
  {
    slug: "hyderabad",
    cityName: "Hyderabad",
    stateName: "Telangana",
    isHeadquarters: false,
    h1: "SEO & Digital Marketing Services for Hyderabad",
    seoTitle: "SEO Services in Hyderabad | Digital Marketing Agency",
    metaDescription:
      "Scale organic traffic and qualified leads in Hyderabad across IT, healthcare, real estate, and ecommerce with VEDOMA DIGITAL.",
    primaryKeyword: "SEO Services Hyderabad",
    secondaryKeywords: ["digital marketing Hyderabad", "IT & SaaS SEO Hyderabad", "Google Ads Hyderabad"],
    intro:
      "Hyderabad combines a booming IT and SaaS corridor with fast-growing healthcare, education, and real estate sectors. We help Hyderabad businesses capture both local and international organic search demand.",
    localContext:
      "Through structured keyword mapping, clean technical SEO, and conversion-focused landing pages, we turn searchers into qualified discovery calls.",
    focusIndustries: ["IT & SaaS", "Healthcare & Pharma", "Real Estate", "Education"],
    recommendedServices: ["seo", "local-seo", "google-ads", "website-development"],
    faqs: [
      {
        q: "Can you handle both local Hyderabad campaigns and global B2B SEO?",
        a: "Yes. We tailor local SEO for clinics and regional businesses, and national/international SEO for Hyderabad IT and SaaS companies.",
      },
    ],
  },
  {
    slug: "pune",
    cityName: "Pune",
    stateName: "Maharashtra",
    isHeadquarters: false,
    h1: "SEO & Digital Marketing Services for Pune Businesses",
    seoTitle: "SEO Services in Pune | Digital Marketing & Web Development",
    metaDescription:
      "Partner with VEDOMA DIGITAL for Pune SEO, B2B lead generation, Google Ads, and fast Next.js websites built for organic growth.",
    primaryKeyword: "SEO Services Pune",
    secondaryKeywords: ["digital marketing Pune", "B2B SEO Pune", "website development Pune"],
    intro:
      "Pune's mix of B2B software companies, manufacturing exporters, education brands, and growing consumer businesses makes search visibility a high-leverage growth channel.",
    localContext:
      "We help Pune companies replace outdated brochure sites with fast, SEO-ready web architectures and disciplined content and Google Ads programs.",
    focusIndustries: ["B2B & Manufacturing", "SaaS & IT", "Education", "Real Estate & Healthcare"],
    recommendedServices: ["seo", "website-development", "google-ads", "content-marketing"],
    faqs: [
      {
        q: "Do you work with B2B and manufacturing exporters in Pune?",
        a: "Yes. We build international-ready product and service pages that help B2B and industrial brands attract enquiries from India and overseas.",
      },
    ],
  },
];

export function getCountryBySlug(slug: string): CountryLanding | undefined {
  return COUNTRY_PAGES.find((c) => c.slug === slug);
}

export function getIndiaSubpageBySlug(slug: string): IndiaSubPage | undefined {
  return INDIA_SUBPAGES.find((p) => p.slug === slug);
}

export function getCityBySlug(slug: string): CityLanding | undefined {
  return CITY_PAGES.find((c) => c.slug === slug);
}

export function getCountryHreflangAlternates(): Record<string, string> {
  const map: Record<string, string> = { "x-default": "/" };
  for (const country of COUNTRY_PAGES) {
    map[country.hreflang] = `/${country.slug}`;
  }
  return map;
}
