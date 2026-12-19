export const SITE = {
  name: "VEDOMA DIGITAL",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.vedomadigital.com",
  tagline: "Where vision becomes visible.",
  description:
    "VEDOMA DIGITAL is an Indore-based digital marketing agency offering social media marketing, paid advertising, SEO & local SEO, website development, content creation and influencer marketing for ambitious businesses.",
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
    id: "paid-advertising",
    title: "Paid Advertising",
    tone: "peach",
    summary:
      "Performance-focused Meta Ads and Google Ads campaigns designed to drive qualified leads, sales, and measurable return on ad spend.",
    highlights: [
      "Google Search, Display & YouTube campaigns",
      "Meta (Instagram & Facebook) lead & conversion ads",
      "Audience targeting, A/B creative testing & retargeting",
      "Conversion tracking & ROI-focused optimization",
    ],
  },
  {
    id: "seo-local-seo",
    title: "SEO & Local SEO",
    tone: "sky",
    summary:
      "Rank higher on Google Search and Google Maps so customers in Indore and across India find your business when they are ready to buy.",
    highlights: [
      "Technical SEO audits & on-page optimization",
      "Google Business Profile & local map pack growth",
      "Keyword research & search-intent content",
      "Local citations & authority link building",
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
      "Analytics, forms & CRM/WhatsApp integration",
    ],
  },
  {
    id: "content-creatives",
    title: "Content & Creatives",
    tone: "yellow",
    summary:
      "Scroll-stopping visuals, copywriting, and campaign creatives that communicate your brand clearly and stand out in crowded feeds.",
    highlights: [
      "Brand voice, ad copy & website messaging",
      "Static graphics, carousels & campaign kits",
      "Short-form video concepts & motion creatives",
      "Consistent visual systems across channels",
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
    a: "VEDOMA DIGITAL is a full-service digital marketing agency in Indore offering Social Media Marketing, Paid Advertising (Google Ads & Meta Ads), SEO & Local SEO, Website Development, Content & Creatives, and Influencer Marketing.",
  },
  {
    q: "Do you work only with businesses in Indore, or across India?",
    a: "While our studio is based in Indore, Madhya Pradesh, we partner with ambitious brands, startups, and local businesses across India.",
  },
  {
    q: "How long does SEO take to show results?",
    a: "Local SEO improvements like Google Business Profile visibility often show traction within 4–8 weeks, while competitive organic keyword rankings typically build measurable momentum over 3–6 months.",
  },
  {
    q: "Can you manage both ad creatives and paid campaign budgets?",
    a: "Yes. We handle everything from strategy, ad copy, and visuals to audience targeting, conversion tracking, and ongoing optimization for Meta and Google Ads.",
  },
  {
    q: "Do you build SEO-friendly websites and landing pages?",
    a: "Yes. We design and develop fast, mobile-first websites and high-converting landing pages with clean structure, analytics tracking, and lead capture forms.",
  },
  {
    q: "How do we get started with VEDOMA DIGITAL?",
    a: "Simply fill out the enquiry form on our website or email us at vedomacare@gmail.com. We will schedule a short discovery call to understand your goals and share a tailored plan.",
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
    src: "/images/gallery/creative-shoot.jpg",
    title: "Product & Brand Shoot",
    category: "Content & Creatives",
    alt: "Editorial studio product photography setup with softbox lighting and colorful props",
  },
  {
    src: "/images/gallery/strategy-session.jpg",
    title: "Campaign Strategy & Analytics",
    category: "Paid Advertising",
    alt: "Digital marketing team reviewing campaign moodboards and analytics charts in studio",
  },
  {
    src: "/images/gallery/web-showcase.jpg",
    title: "Responsive Web Design",
    category: "Website Development",
    alt: "Laptop and smartphone displaying a modern brand website on a minimalist desk",
  },
  {
    src: "/images/team.webp",
    title: "Creative Collaboration",
    category: "Our Team",
    alt: "VEDOMA DIGITAL team collaborating on a laptop in the Indore office",
  },
] as const;
