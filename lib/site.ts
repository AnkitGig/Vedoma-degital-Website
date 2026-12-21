export const SITE = {
  name: "VEDOMA DIGITAL",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.vedomadigital.com",
  tagline: "Where vision becomes visible.",
  description:
    "VEDOMA DIGITAL helps businesses in India and worldwide grow through strategic SEO, performance marketing, social media campaigns and high-converting websites.",
  streetAddress: "Treeinova Technologies, Kanadia Rd, Sector A, Sanvid Nagar",
  city: "Indore",
  region: "Madhya Pradesh",
  postalCode: "452018",
  country: "IN",
  fullAddress: "Treeinova Technologies, Kanadia Rd, Sector A, Sanvid Nagar, Indore, Madhya Pradesh 452018",
  email: "vedomacare@gmail.com",
};

export const SERVICES = [
  {
    id: "seo",
    title: "Search Engine Optimization",
    tone: "sky",
    summary:
      "Full-funnel organic search growth covering technical SEO, on-page optimization, content strategy, local SEO, ecommerce SEO, and international SEO.",
    highlights: [
      "Technical SEO audits & Core Web Vitals",
      "Search-intent keyword research & mapping",
      "On-page, off-page & authority link building",
      "Local, ecommerce & multi-country SEO",
    ],
  },
  {
    id: "google-ads",
    title: "Google Ads Management",
    tone: "peach",
    summary:
      "High-intent Search, Shopping, Performance Max, and YouTube campaigns engineered for qualified leads and measurable return on ad spend.",
    highlights: [
      "Google Search, Shopping & Performance Max",
      "Conversion tracking & GA4 attribution",
      "Negative keyword & bid efficiency",
      "Landing page alignment & A/B testing",
    ],
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    tone: "purple",
    summary:
      "Build consistent brand presence and engaged communities across Instagram, LinkedIn, and Facebook with strategy-led content and calendars.",
    highlights: [
      "Monthly content strategy & editorial calendars",
      "Reels, carousels & platform-native storytelling",
      "Community management & audience growth",
      "Monthly performance & engagement reporting",
    ],
  },
  {
    id: "website-development",
    title: "Website Development",
    tone: "mint",
    summary:
      "Fast, mobile-first, conversion-ready websites built with modern tech so your first impression turns visitors into enquiries.",
    highlights: [
      "Custom responsive design & clean UX",
      "SEO-ready structure & fast Core Web Vitals",
      "Landing pages for ad campaigns & lead capture",
      "Analytics, forms & CRM integration",
    ],
  },
  {
    id: "content-marketing",
    title: "Content Marketing",
    tone: "yellow",
    summary:
      "Research-backed SEO articles, landing page copy, and brand messaging designed to earn organic search traffic and convert readers.",
    highlights: [
      "Topic clusters & editorial roadmaps",
      "Long-form SEO guides & commercial copy",
      "Creative direction & visual brand assets",
      "Conversion-focused messaging systems",
    ],
  },
  {
    id: "influencer-marketing",
    title: "Influencer Marketing",
    tone: "pink",
    summary:
      "Partner with vetted regional and niche creators to build authentic trust, reach new audiences, and drive measurable brand awareness.",
    highlights: [
      "Creator discovery & audience vetting",
      "Campaign briefing, scripting & deliverables",
      "End-to-end coordination & usage rights",
      "Reach, engagement & conversion tracking",
    ],
  },
] as const;

export const FAQS = [
  {
    q: "What services does VEDOMA DIGITAL offer?",
    a: "VEDOMA DIGITAL is an India-based global digital marketing agency specializing in Search Engine Optimization (Technical, On-Page, Off-Page, Local, Ecommerce, and International SEO), Google Ads Management, Social Media Marketing, Website Development, Content Marketing, Graphic Design, and Influencer Marketing.",
  },
  {
    q: "Do you work only with businesses in Indore, or with clients globally?",
    a: "Our studio is based in Indore, India, and we work with businesses across India (Mumbai, Delhi, Bangalore, Hyderabad, Pune, Bhopal, Indore) as well as international clients in the USA, United Kingdom, UAE, Canada, and Australia.",
  },
  {
    q: "How long does SEO take to show measurable results?",
    a: "Technical fixes and Local SEO improvements such as Google Business Profile optimization can show early traction within 4–8 weeks. Competitive organic keyword rankings and compounding content growth typically build over 3–6 months depending on your market and starting authority.",
  },
  {
    q: "Are ad spend and third-party tools included in your agency fees?",
    a: "No. Agency management retainers are separate from your Google Ads or Meta Ads media budget, applicable taxes (such as GST where applicable), and third-party software or hosting subscriptions.",
  },
  {
    q: "Do you build SEO-friendly websites and conversion-focused landing pages?",
    a: "Yes. We build fast, mobile-first Next.js and modern web applications with clean semantic HTML, structured data, Core Web Vitals optimization, and validated lead capture forms.",
  },
  {
    q: "How do we get started with VEDOMA DIGITAL?",
    a: "Use our enquiry form to request a Free SEO Audit or book a 15-minute discovery call, or email us at vedomacare@gmail.com. We will review your current website and share a practical roadmap.",
  },
] as const;

export const GALLERY = [
  {
    src: "/images/gallery/vedoma-team-celebration.jpg",
    title: "Team Vedoma Digital",
    category: "Life at Vedoma",
    alt: "VEDOMA DIGITAL team celebrating together at the Indore office",
  },
  {
    src: "/images/gallery/vedoma-workspace.png",
    title: "Indore Operations & Studio",
    category: "Our Workspace",
    alt: "VEDOMA DIGITAL team working at their desks in the Indore office",
  },
  {
    src: "/images/gallery/studio-brainstorm.jpg",
    title: "Creative Brainstorming",
    category: "Campaign Planning",
    alt: "Marketing team brainstorming campaign ideas on a glass whiteboard in the studio",
  },
  {
    src: "/images/gallery/video-production.jpg",
    title: "Reels & Video Production",
    category: "Content Studio",
    alt: "Behind-the-scenes studio shoot filming short-form Reels with gimbal and softbox lighting",
  },
  {
    src: "/images/gallery/design-review.jpg",
    title: "Brand Identity & Design",
    category: "Visual Systems",
    alt: "Brand guidelines, color swatches, and packaging mockups on a designer studio desk",
  },
  {
    src: "/images/gallery/analytics-collab.jpg",
    title: "Performance & Growth Sync",
    category: "Paid Media Team",
    alt: "Digital marketing team reviewing live campaign performance charts in the office",
  },
] as const;

export const PROJECTS = [
  {
    id: "indore-retail-seo",
    title: "Local SEO & Google Maps Growth",
    client: "Demo Project · Lifestyle Retail",
    category: "SEO & Local SEO",
    metric: "Illustrative Local Pack Strategy",
    summary:
      "Structured Google Business Profile optimization, local citations, and city-level landing pages designed to improve local map visibility.",
    image: "/images/projects/seo-growth.jpg",
  },
  {
    id: "d2c-footwear-ads",
    title: "Performance Meta & Google Ads",
    client: "Demo Project · D2C Footwear",
    category: "Paid Advertising",
    metric: "Full-Funnel Paid Media Architecture",
    summary:
      "Search, Shopping, and retargeting campaign structure with conversion tracking and creative testing for ecommerce growth.",
    image: "/images/projects/paid-ads.jpg",
  },
  {
    id: "corporate-web-launch",
    title: "High-Converting Brand Website",
    client: "Demo Project · B2B & SaaS",
    category: "Website Development",
    metric: "Core Web Vitals & Lead Capture",
    summary:
      "Fast, mobile-first Next.js website architecture with technical SEO foundations, service landing pages, and qualified enquiry forms.",
    image: "/images/projects/web-launch.jpg",
  },
  {
    id: "skincare-social-launch",
    title: "Content Shoot & Social Launch",
    client: "Demo Project · Skincare Brand",
    category: "Social & Creatives",
    metric: "Omnichannel Brand Launch",
    summary:
      "Coordinated studio product photography, Reels production, and creator partnerships to build consistent brand awareness.",
    image: "/images/projects/social-launch.jpg",
  },
] as const;

export type CurrencyCode = "INR" | "USD" | "GBP" | "AED" | "CAD" | "AUD";

export const PRICING_CURRENCIES: Array<{ code: CurrencyCode; label: string; region: string }> = [
  { code: "INR", label: "INR (₹)", region: "India" },
  { code: "USD", label: "USD ($)", region: "USA & Global" },
  { code: "GBP", label: "GBP (£)", region: "United Kingdom" },
  { code: "AED", label: "AED", region: "UAE" },
  { code: "CAD", label: "CAD ($)", region: "Canada" },
  { code: "AUD", label: "AUD ($)", region: "Australia" },
];

export const PRICING_PLANS = [
  {
    id: "seo-management",
    name: "SEO Management",
    badge: "Primary Growth Service",
    summary:
      "End-to-end technical SEO, on-page optimization, keyword mapping, content roadmap, and monthly reporting.",
    ranges: {
      INR: "₹15,000 – ₹40,000 / mo",
      USD: "$500 – $1,250 / mo",
      GBP: "£400 – £1,000 / mo",
      AED: "AED 1,850 – AED 4,600 / mo",
      CAD: "CAD 680 – CAD 1,700 / mo",
      AUD: "AUD 750 – AUD 1,900 / mo",
    },
    includes: [
      "Technical SEO audit & ongoing crawl health",
      "Keyword research & search-intent mapping",
      "On-page optimization & internal linking",
      "Monthly performance & GSC reporting",
    ],
  },
  {
    id: "google-ads-management",
    name: "Google Ads Management",
    badge: "High-Intent Leads",
    summary:
      "Search, Shopping, and Performance Max campaign setup, bid optimization, and conversion tracking.",
    ranges: {
      INR: "₹10,000 – ₹25,000 / mo",
      USD: "$300 – $900 / mo",
      GBP: "£240 – £720 / mo",
      AED: "AED 1,100 – AED 3,300 / mo",
      CAD: "CAD 410 – CAD 1,220 / mo",
      AUD: "AUD 450 – AUD 1,350 / mo",
    },
    includes: [
      "Campaign architecture & keyword filtering",
      "Ad copywriting & extension setup",
      "GA4 & conversion event tracking",
      "Weekly bid & budget efficiency reviews",
    ],
  },
  {
    id: "social-media-management",
    name: "Social Media Management",
    badge: "Brand & Community",
    summary:
      "Monthly content calendars, creative design, Reels/carousel production guidance, and channel management.",
    ranges: {
      INR: "₹10,000 – ₹25,000 / mo",
      USD: "$300 – $700 / mo",
      GBP: "£240 – £560 / mo",
      AED: "AED 1,100 – AED 2,575 / mo",
      CAD: "CAD 410 – CAD 950 / mo",
      AUD: "AUD 450 – AUD 1,050 / mo",
    },
    includes: [
      "Monthly editorial & campaign calendar",
      "Platform-native graphics & copywriting",
      "Publishing & community engagement",
      "Monthly reach & engagement insights",
    ],
  },
] as const;

export const MARKET_HUBS = [
  { name: "India", href: "/india", code: "IN", note: "Indore, Bhopal, Mumbai, Delhi, Bangalore, Hyderabad, Pune" },
  { name: "United States", href: "/usa", code: "US", note: "SaaS, Ecommerce, B2B & Small Business SEO" },
  { name: "United Kingdom", href: "/uk", code: "UK", note: "London & UK-wide Organic Search & Paid Media" },
  { name: "United Arab Emirates", href: "/uae", code: "AE", note: "Dubai & UAE Real Estate, Hospitality & Ecommerce" },
  { name: "Canada", href: "/canada", code: "CA", note: "Toronto, Vancouver & National Growth Campaigns" },
  { name: "Australia", href: "/australia", code: "AU", note: "Sydney, Melbourne & Local Service SEO" },
] as const;
