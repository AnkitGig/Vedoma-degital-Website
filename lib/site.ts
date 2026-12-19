export const SITE = {
  name: "VEDOMA DIGITAL",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.vedomadigital.com",
  tagline: "Where vision becomes visible.",
  description:
    "VEDOMA DIGITAL is an Indore-based digital marketing agency offering social media marketing, paid advertising, SEO & local SEO, website development, content creation and influencer marketing for ambitious businesses.",
  city: "Indore",
  region: "Madhya Pradesh",
  country: "IN",
  email: "hello@vedomadigital.com",
};

export const SERVICES = [
  { id: "social-media-marketing", title: "Social Media Marketing", tone: "purple" },
  { id: "paid-advertising", title: "Paid Advertising", tone: "peach" },
  { id: "seo-local-seo", title: "SEO & Local SEO", tone: "sky" },
  { id: "website-development", title: "Website Development", tone: "mint" },
  { id: "content-creatives", title: "Content & Creatives", tone: "yellow" },
  { id: "influencer-marketing", title: "Influencer Marketing", tone: "pink" },
] as const;
