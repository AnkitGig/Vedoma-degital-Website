export type ServiceDetail = {
  slug: string;
  title: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  category: "SEO" | "Paid Media" | "Creative & Web";
  tone: "purple" | "peach" | "sky" | "mint" | "yellow" | "pink";
  iconKey:
    | "seo-local-seo"
    | "paid-advertising"
    | "social-media-marketing"
    | "website-development"
    | "content-creatives"
    | "influencer-marketing";
  summary: string;
  intro: string;
  painPoints: string[];
  solutions: string[];
  deliverables: string[];
  process: { step: string; detail: string }[];
  expectedBenefits: string[];
  faqs: { q: string; a: string }[];
  relatedServices: string[];
  relatedIndustries: string[];
  relatedPosts: string[];
};

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "seo",
    title: "Search Engine Optimization (SEO)",
    h1: "SEO Services That Turn Organic Search Into Qualified Enquiries",
    seoTitle: "SEO Agency & Search Engine Optimization Services",
    metaDescription:
      "Partner with VEDOMA DIGITAL for technical SEO, on-page optimization, local SEO, ecommerce SEO, and international SEO built to attract qualified business leads.",
    primaryKeyword: "SEO Agency",
    secondaryKeywords: ["SEO services", "search engine optimization agency", "organic growth strategy"],
    category: "SEO",
    tone: "sky",
    iconKey: "seo-local-seo",
    summary:
      "Comprehensive search engine optimization combining technical health, search-intent content, and authority building for Indian and international markets.",
    intro:
      "Ranking for vanity keywords does not pay the bills. Our SEO programs align technical architecture, commercial-intent landing pages, and authoritative content with how your buyers actually search in India, the USA, the UK, UAE, Canada, and Australia.",
    painPoints: [
      "Your website gets traffic that never converts into enquiries or sales.",
      "Competitors outrank you for high-intent commercial keywords.",
      "Technical crawl errors, slow Core Web Vitals, or duplicate URLs hold pages back.",
      "Previous agencies sent confusing reports without clear revenue-aligned priorities.",
    ],
    solutions: [
      "Keyword mapping by search intent so every page targets a distinct commercial or informational query.",
      "Technical foundation fixes covering crawlability, canonicals, schema markup, and page speed.",
      "Conversion-focused service and industry landing pages built to capture qualified leads.",
      "Transparent monthly reporting tied to Search Console clicks, impressions, and enquiries.",
    ],
    deliverables: [
      "Full technical SEO & indexation audit",
      "Commercial & informational keyword map",
      "On-page metadata, heading & internal link optimization",
      "Structured data (Organization, Service, FAQ, Breadcrumb)",
      "Monthly content & authority link roadmap",
      "GA4 & Google Search Console performance dashboard",
    ],
    process: [
      { step: "Audit & Benchmark", detail: "Crawl the site, inspect Search Console data, and benchmark competitors." },
      { step: "Keyword & Architecture Map", detail: "Assign unique primary keywords to core, service, and location pages." },
      { step: "Technical & On-Page Execution", detail: "Resolve indexation, speed, metadata, schema, and content gaps." },
      { step: "Authority & Iteration", detail: "Publish high-intent content, refine low-CTR pages, and scale winning topics." },
    ],
    expectedBenefits: [
      "Stronger visibility for high-intent service and product searches",
      "Cleaner site architecture that Google can crawl and index efficiently",
      "Higher click-through rates from descriptive titles and structured data",
      "Compounding organic lead flow without paying for every single click",
    ],
    faqs: [
      {
        q: "How long does an SEO campaign take to show traction?",
        a: "Technical fixes and local optimizations often show early movement within 4–8 weeks, while competitive national or international terms typically build momentum over 3–6 months.",
      },
      {
        q: "Do you guarantee #1 Google rankings?",
        a: "No ethical SEO agency can guarantee specific rankings because search algorithms evolve continuously. We focus on proven technical standards, search-intent relevance, and transparent execution.",
      },
      {
        q: "Can you handle SEO for both India and international markets?",
        a: "Yes. We structure regional landing pages, currency-aware messaging, and clean canonical/hreflang architecture for India, USA, UK, UAE, Canada, and Australia.",
      },
    ],
    relatedServices: ["technical-seo", "local-seo", "ecommerce-seo"],
    relatedIndustries: ["small-business", "ecommerce", "saas"],
    relatedPosts: [
      "how-much-does-seo-cost-for-small-businesses",
      "how-to-choose-the-right-seo-agency",
      "seo-vs-google-ads-which-is-better",
    ],
  },
  {
    slug: "technical-seo",
    title: "Technical SEO",
    h1: "Technical SEO Agency for Clean Crawling, Speed & Indexation",
    seoTitle: "Technical SEO Agency | Audits, Core Web Vitals & Schema",
    metaDescription:
      "Fix crawl errors, Core Web Vitals, duplicate canonicals, JavaScript rendering, and structured data with VEDOMA DIGITAL technical SEO services.",
    primaryKeyword: "Technical SEO Agency",
    secondaryKeywords: ["technical SEO audit", "Core Web Vitals optimization", "Next.js technical SEO"],
    category: "SEO",
    tone: "sky",
    iconKey: "seo-local-seo",
    summary:
      "Deep technical audits and implementation for Next.js, WordPress, and Shopify sites to maximize crawl efficiency, speed, and rich results eligibility.",
    intro:
      "Great content cannot rank if search engines struggle to crawl, render, or index your pages. We diagnose and fix architectural bottlenecks directly in code or alongside your engineering team.",
    painPoints: [
      "Important pages are marked 'Crawled – currently not indexed' or blocked accidentally.",
      "Slow Largest Contentful Paint (LCP) and layout shifts hurt mobile usability.",
      "Duplicate URLs, trailing slashes, or parameter pages dilute crawl budget.",
      "Missing or invalid JSON-LD structured data prevents rich snippet eligibility.",
    ],
    solutions: [
      "Log-level and Search Console indexation analysis to eliminate crawl waste.",
      "Core Web Vitals optimization for images, fonts, CSS, and JavaScript bundles.",
      "Strict canonical, robots.txt, XML sitemap, and 301 redirect governance.",
      "Validated JSON-LD schemas for Organization, Service, Article, and BreadcrumbList.",
    ],
    deliverables: [
      "Prioritized technical SEO audit & implementation ticket list",
      "XML sitemap & robots.txt configuration",
      "Canonical & redirect mapping",
      "Core Web Vitals & mobile performance tuning",
      "JSON-LD structured data implementation",
      "Post-deployment crawl verification",
    ],
    process: [
      { step: "Full Crawl & Diagnostics", detail: "Inspect HTTP status codes, canonicals, sitemaps, and rendering." },
      { step: "Core Web Vitals Profiling", detail: "Measure LCP, INP, and CLS across mobile and desktop templates." },
      { step: "Implementation Sprint", detail: "Deploy clean metadata, schema, image/font optimization, and redirects." },
      { step: "Search Console Validation", detail: "Verify indexing recovery and rich result eligibility." },
    ],
    expectedBenefits: [
      "Faster page load times for users on mobile networks",
      "Cleaner indexation of revenue-generating pages",
      "Reduced duplicate content and cannibalization risks",
      "Stronger foundation for every future content and link campaign",
    ],
    faqs: [
      {
        q: "Do you implement technical fixes or only send a PDF audit?",
        a: "We can both audit and directly implement fixes on modern stacks like Next.js, React, and WordPress, or collaborate directly with your developers.",
      },
      {
        q: "Why does Core Web Vitals matter for SEO?",
        a: "Page experience signals affect both organic visibility and conversion rates—faster pages keep mobile visitors engaged instead of bouncing.",
      },
    ],
    relatedServices: ["seo", "on-page-seo", "website-development"],
    relatedIndustries: ["saas", "ecommerce", "startups"],
    relatedPosts: ["technical-seo-complete-guide", "common-seo-mistakes-that-hurt-website-rankings"],
  },
  {
    slug: "on-page-seo",
    title: "On-Page SEO",
    h1: "On-Page SEO That Aligns Every Page With Search Intent",
    seoTitle: "On-Page SEO Services | Content Structure & Intent Optimization",
    metaDescription:
      "Improve organic rankings and click-through rates with strategic on-page SEO: title tags, heading hierarchy, internal linking, and intent-matched copy.",
    primaryKeyword: "On-Page SEO Services",
    secondaryKeywords: ["on-page optimization", "search intent optimization", "internal linking strategy"],
    category: "SEO",
    tone: "sky",
    iconKey: "seo-local-seo",
    summary:
      "Precision optimization of page titles, meta descriptions, heading hierarchy, semantic copy, image alt text, and internal link architecture.",
    intro:
      "Every page on your website should answer a specific search intent clearly for both users and search engines. We restructure thin or unfocused pages into authoritative, conversion-ready assets.",
    painPoints: [
      "Multiple pages target the same keyword and cannibalize each other.",
      "High impressions in Google Search Console with low click-through rates.",
      "Weak H1/H2 structure and missing internal links between related services.",
    ],
    solutions: [
      "1-to-1 primary keyword mapping across every core, service, and blog URL.",
      "Compelling title tags and meta descriptions written for human clicks.",
      "Logical H1–H3 semantic hierarchy and contextual internal linking hubs.",
    ],
    deliverables: [
      "Page-level keyword & search intent mapping",
      "Optimized SEO titles & meta descriptions",
      "Heading hierarchy & copy restructuring",
      "Contextual internal linking matrix",
      "Image alt text & media optimization",
      "CTR optimization for Search Console opportunities",
    ],
    process: [
      { step: "Content & Intent Audit", detail: "Evaluate current rankings, CTR, and keyword overlap." },
      { step: "On-Page Blueprint", detail: "Define unique titles, H1s, subtopics, and internal links." },
      { step: "Copy & UX Refinement", detail: "Upgrade page clarity, scannability, and conversion CTAs." },
      { step: "CTR & Ranking Review", detail: "Monitor Search Console impressions and click improvements." },
    ],
    expectedBenefits: [
      "Clearer topical relevance for target commercial keywords",
      "Better organic click-through rates from search results",
      "Stronger internal link equity flowing to key money pages",
    ],
    faqs: [
      {
        q: "What is keyword cannibalization and how do you fix it?",
        a: "It happens when two or more pages compete for the same search query. We fix it through clear keyword mapping, content consolidation, or differentiated intent.",
      },
    ],
    relatedServices: ["seo", "technical-seo", "content-marketing"],
    relatedIndustries: ["small-business", "real-estate", "healthcare"],
    relatedPosts: ["how-to-improve-google-search-rankings", "common-seo-mistakes-that-hurt-website-rankings"],
  },
  {
    slug: "off-page-seo",
    title: "Off-Page SEO",
    h1: "Off-Page SEO & Ethical Authority Building",
    seoTitle: "Off-Page SEO Services | Digital PR & Authority Link Building",
    metaDescription:
      "Build credible domain authority with white-hat off-page SEO, digital PR, brand mentions, and relevant industry citations—never spam backlinks.",
    primaryKeyword: "Off-Page SEO Services",
    secondaryKeywords: ["white-hat link building", "authority backlinks", "digital PR for SEO"],
    category: "SEO",
    tone: "sky",
    iconKey: "seo-local-seo",
    summary:
      "Sustainable, white-hat authority building through relevant editorial outreach, industry citations, digital PR, and linkable content assets.",
    intro:
      "Search engines evaluate trust through the quality and relevance of sites referencing your brand. We avoid spammy link farms and automated directories in favor of genuine editorial relevance.",
    painPoints: [
      "Competitors with stronger domain authority outrank your better content.",
      "Past low-quality backlinks created spam risk without real referral traffic.",
      "Lack of credible brand mentions across industry publications and directories.",
    ],
    solutions: [
      "Backlink profile audit to identify gaps and toxic link patterns.",
      "Creation of link-worthy guides, checklists, and data-backed resources.",
      "Manual outreach to relevant industry blogs, business associations, and local directories.",
    ],
    deliverables: [
      "Competitor backlink & authority gap analysis",
      "Linkable content asset planning",
      "Manual editorial & PR outreach",
      "Clean, verified business & industry citations",
      "Monthly acquired link & mention report",
    ],
    process: [
      { step: "Authority Benchmark", detail: "Compare your referring domains against top organic competitors." },
      { step: "Asset Creation", detail: "Build genuinely useful guides and resources worth citing." },
      { step: "Targeted Outreach", detail: "Pitch relevant editors, partners, and niche publications." },
      { step: "Quality Monitoring", detail: "Track domain authority signals and referral traffic." },
    ],
    expectedBenefits: [
      "Stronger brand credibility in competitive search niches",
      "Safe, long-term authority growth compliant with Google spam policies",
      "Referral traffic from relevant industry audiences",
    ],
    faqs: [
      {
        q: "Do you buy cheap backlinks or use PBNs?",
        a: "Never. Paid link schemes and PBNs risk manual penalties and long-term ranking drops. We only pursue white-hat outreach, citations, and earned mentions.",
      },
    ],
    relatedServices: ["seo", "content-marketing", "local-seo"],
    relatedIndustries: ["saas", "startups", "ecommerce"],
    relatedPosts: ["how-to-improve-google-search-rankings", "how-to-choose-the-right-seo-agency"],
  },
  {
    slug: "local-seo",
    title: "Local SEO",
    h1: "Local SEO Services to Dominate Google Maps & Regional Search",
    seoTitle: "Local SEO Services | Google Business Profile & Map Pack Growth",
    metaDescription:
      "Attract nearby customers with Local SEO, Google Business Profile optimization, NAP consistency, and city-specific landing pages across India and global hubs.",
    primaryKeyword: "Local SEO Services",
    secondaryKeywords: ["Google Business Profile optimization", "local map pack SEO", "local SEO agency"],
    category: "SEO",
    tone: "sky",
    iconKey: "seo-local-seo",
    summary:
      "Rank in Google Maps and local search results when customers in your city search for your services.",
    intro:
      "When someone searches for a service near them, the Google Map Pack captures the majority of calls and direction clicks. We optimize your Google Business Profile, local citations, and regional service pages strictly within Google's eligibility guidelines.",
    painPoints: [
      "Your business does not appear in the top 3 Google Map Pack results.",
      "Inconsistent Name, Address, and Phone (NAP) details across directories.",
      "Missing location-specific service pages to capture city-level searches.",
    ],
    solutions: [
      "Complete Google Business Profile optimization (categories, services, photos, Q&A, updates).",
      "Consistent local citations on trusted regional and industry directories.",
      "Location-specific landing pages with genuine local context—never doorway pages.",
    ],
    deliverables: [
      "Google Business Profile audit & optimization",
      "Local citation cleanup & submission",
      "City & service-area landing page strategy",
      "Review generation workflow guidance",
      "LocalBusiness schema markup (for eligible locations)",
    ],
    process: [
      { step: "Profile & Citation Audit", detail: "Check GBP eligibility, categories, and NAP consistency." },
      { step: "Local Page Optimization", detail: "Align city and service pages with local search intent." },
      { step: "Authority & Reviews", detail: "Build local citations and ethical customer review workflows." },
      { step: "Call & Direction Tracking", detail: "Measure map views, calls, and website clicks monthly." },
    ],
    expectedBenefits: [
      "Higher visibility in local map packs and 'near me' searches",
      "More direct phone calls, direction requests, and local enquiries",
      "Consistent, trustworthy business information across the web",
    ],
    faqs: [
      {
        q: "Can we create Google Business Profiles for cities where we don't have a real office?",
        a: "No. Google Business Profile requires an eligible physical location or verified service area. We follow Google's rules strictly and use organic location pages for broader regional targeting.",
      },
    ],
    relatedServices: ["seo", "on-page-seo", "google-ads"],
    relatedIndustries: ["healthcare", "real-estate", "small-business"],
    relatedPosts: ["local-seo-strategies-for-small-businesses", "how-to-get-more-customers-from-google"],
  },
  {
    slug: "ecommerce-seo",
    title: "Ecommerce SEO",
    h1: "Ecommerce SEO Services to Scale Organic Product & Category Revenue",
    seoTitle: "Ecommerce SEO Agency | Product, Category & Technical Store SEO",
    metaDescription:
      "Grow organic store traffic and sales with ecommerce SEO for Shopify, WooCommerce, and custom storefronts. Category optimization, schema, and faceted crawl control.",
    primaryKeyword: "Ecommerce SEO Services",
    secondaryKeywords: ["ecommerce SEO agency", "Shopify SEO services", "product page SEO"],
    category: "SEO",
    tone: "sky",
    iconKey: "seo-local-seo",
    summary:
      "Capture high-intent shoppers on Google Search with optimized collection pages, product schema, and clean faceted navigation.",
    intro:
      "Paid ad costs keep rising for online stores. Ecommerce SEO turns your category and product pages into evergreen acquisition channels that bring ready-to-buy shoppers without per-click ad spend.",
    painPoints: [
      "Category pages lack descriptive copy and fail to rank for commercial terms.",
      "Faceted filters and out-of-stock variants create thousands of duplicate URLs.",
      "Product pages are missing Product/Offer structured data and internal links.",
    ],
    solutions: [
      "Commercial keyword mapping for top-level collections, sub-categories, and bestsellers.",
      "Canonical and robots governance for filter URLs and pagination.",
      "Product and breadcrumb structured data plus buying-guide content clusters.",
    ],
    deliverables: [
      "Store technical crawl & faceted navigation audit",
      "Collection & product page keyword optimization",
      "Product & BreadcrumbList schema setup",
      "Internal linking & buying-guide content strategy",
      "Core Web Vitals optimization for store templates",
    ],
    process: [
      { step: "Store Architecture Audit", detail: "Identify crawl bloat, duplicate variants, and speed bottlenecks." },
      { step: "Category & Product Mapping", detail: "Target high-margin collections with commercial-intent keywords." },
      { step: "On-Page & Schema Rollout", detail: "Optimize titles, descriptions, headings, and structured data." },
      { step: "Content & Conversion Scaling", detail: "Publish comparison guides and refine top-converting pages." },
    ],
    expectedBenefits: [
      "Lower blended customer acquisition cost alongside paid ads",
      "Higher organic rankings for commercial category searches",
      "Cleaner product indexation and faster mobile shopping experience",
    ],
    faqs: [
      {
        q: "Which ecommerce platforms do you support?",
        a: "We optimize Shopify, WooCommerce, Magento, and custom headless Next.js storefronts.",
      },
    ],
    relatedServices: ["technical-seo", "google-ads", "content-marketing"],
    relatedIndustries: ["ecommerce", "small-business"],
    relatedPosts: ["ecommerce-seo-checklist", "seo-vs-google-ads-which-is-better"],
  },
  {
    slug: "international-seo",
    title: "International SEO",
    h1: "International SEO Agency for Multi-Country Organic Expansion",
    seoTitle: "International SEO Agency | Multi-Region & Hreflang Strategy",
    metaDescription:
      "Expand into the USA, UK, UAE, Canada, Australia, and India with structured international SEO, country targeting, and accurate hreflang implementation.",
    primaryKeyword: "International SEO Agency",
    secondaryKeywords: ["global SEO services", "hreflang implementation", "multi-country SEO"],
    category: "SEO",
    tone: "sky",
    iconKey: "seo-local-seo",
    summary:
      "Reach buyers across India, USA, UK, UAE, Canada, and Australia with region-specific pages, clean URL structures, and accurate hreflang signals.",
    intro:
      "Expanding globally requires more than duplicating pages and swapping country names. We design international site architectures with genuine regional relevance, local terminology, currency context, and clean technical signals.",
    painPoints: [
      "Google serves the wrong country page or currency to international visitors.",
      "Broken or non-reciprocal hreflang tags cause indexation confusion.",
      "Duplicate country pages fail to rank due to thin, templated content.",
    ],
    solutions: [
      "Clean subfolder architecture (/india/, /usa/, /uk/, /uae/, /canada/, /australia/).",
      "Reciprocal hreflang and x-default tags implemented only where genuine localized pages exist.",
      "Country-specific keyword research accounting for regional spelling and search behavior.",
    ],
    deliverables: [
      "International URL & market expansion blueprint",
      "Regional keyword & search-intent research",
      "Reciprocal hreflang & canonical architecture",
      "Country-specific landing page creation",
      "Cross-market Search Console performance tracking",
    ],
    process: [
      { step: "Market Prioritization", detail: "Identify highest-opportunity countries and commercial keywords." },
      { step: "Architecture & Hreflang", detail: "Structure subfolder URLs and reciprocal language-region tags." },
      { step: "Localized Content Build", detail: "Create genuinely useful regional pages without doorway duplication." },
      { step: "Regional Optimization", detail: "Track country-level clicks and conversions in Search Console." },
    ],
    expectedBenefits: [
      "Accurate regional targeting in Google Search across target countries",
      "Higher trust from local currency, terminology, and market relevance",
      "Scalable foundation to add new countries as your business grows",
    ],
    faqs: [
      {
        q: "Should we use automatic IP-based redirects for international visitors?",
        a: "No. Automatic IP redirects can block search engine crawlers from indexing your regional pages. We use clear navigation and country selectors instead.",
      },
    ],
    relatedServices: ["seo", "technical-seo", "website-development"],
    relatedIndustries: ["saas", "ecommerce", "startups"],
    relatedPosts: ["international-seo-how-to-target-multiple-countries", "technical-seo-complete-guide"],
  },
  {
    slug: "google-ads",
    title: "Google Ads Management",
    h1: "Google Ads Management Agency Focused on Qualified Leads & ROAS",
    seoTitle: "Google Ads Management Agency | Search, Shopping & Performance Max",
    metaDescription:
      "Capture immediate high-intent demand with VEDOMA DIGITAL Google Ads management. Search, Shopping, and retargeting campaigns built for India and global markets.",
    primaryKeyword: "Google Ads Management Agency",
    secondaryKeywords: ["Google Ads agency India", "PPC management services", "Search and Shopping ads"],
    category: "Paid Media",
    tone: "peach",
    iconKey: "paid-advertising",
    summary:
      "High-intent Google Search, Shopping, and YouTube campaigns engineered for lower cost per qualified lead and transparent return on ad spend.",
    intro:
      "While SEO compounds over months, Google Ads puts your offer in front of buyers searching right now. We eliminate wasted ad spend with tight keyword intent, negative keyword lists, and conversion-aligned landing pages.",
    painPoints: [
      "High ad spend with irrelevant clicks and low-quality leads.",
      "Broad match campaigns burning budget without negative keyword controls.",
      "Broken conversion tracking making it impossible to measure true ROI.",
    ],
    solutions: [
      "Granular campaign segmentation by service, product margin, and country.",
      "Ongoing search-term audits and negative keyword pruning.",
      "GA4 and enhanced conversion tracking tied to real form submissions.",
    ],
    deliverables: [
      "Account & competitor ad audit",
      "Search, Shopping, or Performance Max campaign build",
      "Ad copy, sitelink, and callout extensions",
      "GA4 & conversion tracking setup",
      "Weekly bid, budget & search-term optimization",
    ],
    process: [
      { step: "Audit & Offer Alignment", detail: "Review historical spend, margins, and landing page readiness." },
      { step: "Campaign Build", detail: "Launch tightly themed ad groups with conversion tracking." },
      { step: "Search Term Pruning", detail: "Eliminate irrelevant queries and refine ad copy CTR." },
      { step: "Scale Winners", detail: "Shift budget toward campaigns driving qualified pipeline." },
    ],
    expectedBenefits: [
      "Immediate visibility for high-intent commercial searches",
      "Cleaner lead quality through strict keyword and geo-targeting",
      "Full transparency: you own your ad account and pay media spend directly",
    ],
    faqs: [
      {
        q: "Is Google Ads budget included in your management fee?",
        a: "No. Your media spend is billed directly by Google to your ad account, separate from our monthly management fee.",
      },
    ],
    relatedServices: ["seo", "website-development", "paid-advertising"],
    relatedIndustries: ["ecommerce", "real-estate", "healthcare"],
    relatedPosts: ["seo-vs-google-ads-which-is-better", "how-to-get-more-customers-from-google"],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    h1: "Social Media Marketing Agency That Builds Brand Authority & Demand",
    seoTitle: "Social Media Marketing Agency | Instagram, LinkedIn & Facebook",
    metaDescription:
      "Build consistent brand presence and engaged communities with VEDOMA DIGITAL social media marketing for Instagram, LinkedIn, and Facebook.",
    primaryKeyword: "Social Media Marketing Agency",
    secondaryKeywords: ["social media management India", "Instagram & LinkedIn marketing", "social media creatives"],
    category: "Creative & Web",
    tone: "purple",
    iconKey: "social-media-marketing",
    summary:
      "Strategy-led social calendars, platform-native Reels, carousels, and community engagement that turn followers into brand advocates.",
    intro:
      "Random posting rarely builds trust or pipeline. We craft cohesive social media systems tailored to your audience—whether that means B2B thought leadership on LinkedIn or visual storytelling on Instagram.",
    painPoints: [
      "Inconsistent posting with no clear brand voice or visual system.",
      "Low engagement despite spending hours creating content.",
      "Social channels fail to drive website traffic or enquiries.",
    ],
    solutions: [
      "Monthly content pillars aligned with product launches and buyer questions.",
      "Platform-native formats: Reels, educational carousels, and founder-led posts.",
      "Consistent visual templates and clear calls-to-action.",
    ],
    deliverables: [
      "Channel audit & social strategy",
      "Monthly editorial & campaign calendar",
      "Custom static & carousel creatives",
      "Short-form video & Reel concepts",
      "Monthly analytics & engagement report",
    ],
    process: [
      { step: "Brand & Audience Discovery", detail: "Define voice, content pillars, and visual direction." },
      { step: "Calendar & Creation", detail: "Batch-produce graphics, captions, and Reel briefs." },
      { step: "Publishing & Community", detail: "Maintain consistent cadence and audience interaction." },
      { step: "Insights & Iteration", detail: "Double down on formats driving reach and profile actions." },
    ],
    expectedBenefits: [
      "Cohesive, recognizable brand presence across social platforms",
      "Consistent audience engagement and organic reach",
      "Stronger social proof when prospects research your business",
    ],
    faqs: [
      {
        q: "Which social platforms do you manage?",
        a: "We primarily manage Instagram, LinkedIn, Facebook, and YouTube Shorts, tailored to where your buyers spend time.",
      },
    ],
    relatedServices: ["content-marketing", "influencer-marketing", "google-ads"],
    relatedIndustries: ["small-business", "ecommerce", "real-estate"],
    relatedPosts: ["how-to-get-more-customers-from-google", "seo-vs-google-ads-which-is-better"],
  },
  {
    slug: "website-development",
    title: "Website Development",
    h1: "Website Development Agency Built for Speed, SEO & Conversions",
    seoTitle: "Website Development Agency | Fast, SEO-Ready Next.js Websites",
    metaDescription:
      "Get a fast, mobile-first, SEO-ready website built with Next.js and modern web standards. Designed to convert organic and paid traffic into enquiries.",
    primaryKeyword: "Website Development Agency",
    secondaryKeywords: ["Next.js website development", "SEO-friendly web design", "conversion-focused landing pages"],
    category: "Creative & Web",
    tone: "mint",
    iconKey: "website-development",
    summary:
      "Modern, responsive, Core Web Vitals-optimized websites and campaign landing pages engineered to turn visitors into qualified leads.",
    intro:
      "Your website is the hub of every SEO and paid media campaign. Slow templates and confusing navigation leak enquiries. We build fast, clean, accessible websites designed around conversion and search performance from day one.",
    painPoints: [
      "Slow loading speeds hurting mobile UX and Google Core Web Vitals.",
      "Outdated design that fails to build trust with international buyers.",
      "Missing SEO structure, schema markup, or validated lead forms.",
    ],
    solutions: [
      "Modern Next.js / React architecture with server rendering and static optimization.",
      "Mobile-first responsive layouts with clear visual hierarchy and CTAs.",
      "Built-in technical SEO: semantic HTML, clean URLs, XML sitemaps, and JSON-LD.",
    ],
    deliverables: [
      "Custom UI/UX design & responsive layout",
      "Fast Next.js or modern CMS build",
      "SEO-ready metadata, schema & sitemap setup",
      "Validated enquiry forms with spam protection",
      "GA4 & conversion event readiness",
    ],
    process: [
      { step: "UX & Sitemap Planning", detail: "Map user journeys, page hierarchy, and conversion goals." },
      { step: "Design System", detail: "Craft clean typography, spacing, and mobile-first layouts." },
      { step: "Development & SEO", detail: "Build with clean code, optimized media, and structured data." },
      { step: "QA & Launch", detail: "Test responsiveness, forms, Core Web Vitals, and indexing." },
    ],
    expectedBenefits: [
      "Stronger first impression for Indian and global prospects",
      "Faster page loads and higher Core Web Vitals scores",
      "Higher enquiry conversion rates from organic and paid traffic",
    ],
    faqs: [
      {
        q: "Will my new website be SEO-ready at launch?",
        a: "Yes. Every build includes clean heading hierarchy, canonical tags, XML sitemap, robots.txt, optimized images, and structured data.",
      },
    ],
    relatedServices: ["technical-seo", "seo", "google-ads"],
    relatedIndustries: ["saas", "startups", "small-business"],
    relatedPosts: ["technical-seo-complete-guide", "how-to-improve-google-search-rankings"],
  },
  {
    slug: "content-marketing",
    title: "Content Marketing",
    h1: "Content Marketing Agency That Educates Buyers & Earns Search Traffic",
    seoTitle: "Content Marketing Agency | SEO Copywriting & Topic Clusters",
    metaDescription:
      "Attract and convert high-intent buyers with original SEO articles, landing page copy, and brand creative from VEDOMA DIGITAL.",
    primaryKeyword: "Content Marketing Agency",
    secondaryKeywords: ["SEO content writing", "B2B content strategy", "brand copywriting"],
    category: "Creative & Web",
    tone: "yellow",
    iconKey: "content-creatives",
    summary:
      "Original, research-backed SEO articles, commercial landing page copy, and creative direction that build topical authority and trust.",
    intro:
      "Generic, mass-produced AI filler does not win buyer trust or sustainable search visibility. We create practical, well-structured content that answers real customer questions and guides them toward working with you.",
    painPoints: [
      "Blog posts get zero organic traffic because they lack keyword strategy.",
      "Website copy sounds generic and fails to differentiate your offer.",
      "No consistent content engine to support sales and SEO.",
    ],
    solutions: [
      "Search-intent topic clusters linked directly to commercial service pages.",
      "Clear, jargon-free copywriting tailored to decision-makers.",
      "Cohesive visual assets and editorial formatting for readability.",
    ],
    deliverables: [
      "Content audit & topic cluster roadmap",
      "Long-form SEO guides & blog articles",
      "Service & landing page conversion copy",
      "Article structured data & internal linking",
      "Creative graphics & brand messaging kits",
    ],
    process: [
      { step: "Topic & Intent Research", detail: "Identify questions your ideal buyers search before hiring." },
      { step: "Editorial Briefing", detail: "Outline structure, angle, internal links, and target keywords." },
      { step: "Writing & Design", detail: "Produce original, human-edited content with clean visuals." },
      { step: "Optimize & Refresh", detail: "Update top-performing posts based on Search Console data." },
    ],
    expectedBenefits: [
      "Compounding organic traffic from informational and commercial queries",
      "Stronger authority and buyer confidence before sales calls",
      "Better internal link support for core service pages",
    ],
    faqs: [
      {
        q: "How do you avoid thin or generic content?",
        a: "Every article starts with real search intent, practical structure, and human editorial review—never keyword-stuffed filler.",
      },
    ],
    relatedServices: ["seo", "on-page-seo", "social-media-marketing"],
    relatedIndustries: ["saas", "startups", "healthcare"],
    relatedPosts: ["how-to-get-more-customers-from-google", "how-to-improve-google-search-rankings"],
  },
  {
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    h1: "Influencer Marketing That Connects Brands With Trusted Creators",
    seoTitle: "Influencer Marketing Agency | Creator Campaigns & Brand Reach",
    metaDescription:
      "Partner with vetted regional and niche creators across India and global markets to build authentic brand trust and measurable awareness.",
    primaryKeyword: "Influencer Marketing Agency",
    secondaryKeywords: ["creator marketing India", "influencer campaign management", "UGC creator partnerships"],
    category: "Creative & Web",
    tone: "pink",
    iconKey: "influencer-marketing",
    summary:
      "End-to-end creator discovery, audience vetting, campaign briefing, and performance tracking for authentic brand awareness.",
    intro:
      "Audiences trust people more than banner ads. We pair your brand with vetted niche and regional creators whose followers match your ideal customer profile.",
    painPoints: [
      "Creators with inflated follower counts but low real engagement.",
      "Unstructured briefs leading to off-brand content.",
      "Difficulty coordinating deliverables, timelines, and usage rights.",
    ],
    solutions: [
      "Audience quality and engagement-rate vetting before shortlisting.",
      "Clear creative briefs, hooks, and talking points that feel native.",
      "End-to-end coordination plus performance and reach reporting.",
    ],
    deliverables: [
      "Creator shortlist & audience vetting",
      "Campaign brief & content guidelines",
      "Creator outreach, contracting & coordination",
      "Content review & publishing calendar",
      "Reach, engagement & traffic summary",
    ],
    process: [
      { step: "Campaign Goal Setting", detail: "Define target audience, deliverables, and budget." },
      { step: "Creator Vetting", detail: "Shortlist authentic creators with aligned demographics." },
      { step: "Production & Launch", detail: "Manage briefs, drafts, approvals, and go-live." },
      { step: "Performance Review", detail: "Measure reach, engagement, and referral impact." },
    ],
    expectedBenefits: [
      "Authentic social proof and creator-led product discovery",
      "Reusable UGC assets for paid ads and social channels",
      "Time saved on creator outreach and coordination",
    ],
    faqs: [
      {
        q: "Do you work with micro-influencers as well as larger creators?",
        a: "Yes. Micro and niche creators often deliver higher engagement and stronger trust per rupee or dollar spent.",
      },
    ],
    relatedServices: ["social-media-marketing", "content-marketing", "google-ads"],
    relatedIndustries: ["ecommerce", "small-business"],
    relatedPosts: ["how-to-get-more-customers-from-google"],
  },
  // Legacy slug aliases so existing links/bookmarks never break
  {
    slug: "paid-advertising",
    title: "Paid Advertising",
    h1: "Performance Paid Advertising Across Google & Meta",
    seoTitle: "Paid Advertising Agency | Google Ads & Meta Ads Management",
    metaDescription:
      "Drive qualified leads and ecommerce sales with full-funnel Google Ads and Meta Ads management by VEDOMA DIGITAL.",
    primaryKeyword: "Paid Advertising Agency",
    secondaryKeywords: ["Google Ads management", "Meta Ads agency", "performance marketing"],
    category: "Paid Media",
    tone: "peach",
    iconKey: "paid-advertising",
    summary:
      "Performance-focused Meta Ads and Google Ads campaigns designed to drive qualified leads, sales, and measurable return on ad spend.",
    intro:
      "We combine high-intent Google Search and Shopping with full-funnel Meta retargeting and creative testing to help you acquire customers predictably.",
    painPoints: [
      "Rising cost per click and inconsistent lead quality.",
      "Ad fatigue from running the same creatives for months.",
      "Disconnected landing pages that fail to convert ad clicks.",
    ],
    solutions: [
      "Platform-specific campaign architecture across Google and Meta.",
      "Continuous creative and audience A/B testing.",
      "Conversion tracking and landing page optimization.",
    ],
    deliverables: [
      "Google Search, Display & Shopping setup",
      "Meta (Instagram & Facebook) lead & conversion ads",
      "Audience targeting & retargeting funnels",
      "Conversion tracking & monthly ROI reporting",
    ],
    process: [
      { step: "Audit & Funnel Mapping", detail: "Review past ad data and conversion paths." },
      { step: "Creative & Copy Build", detail: "Craft scroll-stopping creatives and search copy." },
      { step: "Launch & Optimize", detail: "Monitor CPA, ROAS, and search terms weekly." },
      { step: "Scale", detail: "Expand winning audiences and creative angles." },
    ],
    expectedBenefits: [
      "Faster lead generation while organic SEO builds",
      "Measurable cost per acquisition tracking",
      "Aligned ad messaging and landing page UX",
    ],
    faqs: [
      {
        q: "Should we start with Google Ads or Meta Ads?",
        a: "Google Ads captures active search intent, while Meta Ads excels at visual discovery and retargeting. We recommend the right mix based on your offer.",
      },
    ],
    relatedServices: ["google-ads", "seo", "website-development"],
    relatedIndustries: ["ecommerce", "real-estate", "small-business"],
    relatedPosts: ["seo-vs-google-ads-which-is-better"],
  },
  {
    slug: "seo-local-seo",
    title: "SEO & Local SEO",
    h1: "SEO & Local SEO Services for Sustainable Organic Growth",
    seoTitle: "SEO & Local SEO Services | Search & Google Maps Optimization",
    metaDescription:
      "Rank higher on Google Search and Google Maps with technical SEO, on-page optimization, and local SEO services from VEDOMA DIGITAL.",
    primaryKeyword: "SEO & Local SEO Services",
    secondaryKeywords: ["local SEO", "Google Maps optimization", "organic SEO"],
    category: "SEO",
    tone: "sky",
    iconKey: "seo-local-seo",
    summary:
      "Rank higher on Google Search and Google Maps so customers in Indore, across India, and worldwide find your business when they are ready to buy.",
    intro:
      "We pair technical and on-page SEO with Google Business Profile and regional landing page optimization to capture both local and national organic demand.",
    painPoints: [
      "Low visibility in Google Maps and organic search results.",
      "Unoptimized service pages that miss commercial search intent.",
      "Inconsistent local listings across directories.",
    ],
    solutions: [
      "Technical SEO audits and on-page keyword optimization.",
      "Google Business Profile and local citation management.",
      "Search-intent content and authority link building.",
    ],
    deliverables: [
      "Technical & on-page SEO optimization",
      "Google Business Profile optimization",
      "Keyword research & search-intent content",
      "Local citations & authority building",
    ],
    process: [
      { step: "Audit", detail: "Inspect technical health and local visibility." },
      { step: "Optimize", detail: "Upgrade metadata, headings, and GBP signals." },
      { step: "Publish", detail: "Create helpful local and service content." },
      { step: "Measure", detail: "Track Search Console clicks, calls, and enquiries." },
    ],
    expectedBenefits: [
      "Stronger local map pack presence",
      "Consistent organic traffic growth",
      "Qualified local and regional business enquiries",
    ],
    faqs: [
      {
        q: "How is Local SEO different from general SEO?",
        a: "Local SEO focuses on geographic intent and Google Maps visibility, while general SEO targets broader national or international search queries.",
      },
    ],
    relatedServices: ["seo", "local-seo", "technical-seo"],
    relatedIndustries: ["small-business", "healthcare", "real-estate"],
    relatedPosts: ["local-seo-strategies-for-small-businesses"],
  },
  {
    slug: "content-creatives",
    title: "Content & Creatives",
    h1: "Content & Creatives That Communicate Clearly and Convert",
    seoTitle: "Content & Creatives Agency | Copywriting & Brand Design",
    metaDescription:
      "Scroll-stopping visuals, copywriting, and campaign creatives by VEDOMA DIGITAL that help your brand stand out across web and social channels.",
    primaryKeyword: "Content & Creatives Agency",
    secondaryKeywords: ["brand copywriting", "ad creative design", "visual systems"],
    category: "Creative & Web",
    tone: "yellow",
    iconKey: "content-creatives",
    summary:
      "Scroll-stopping visuals, copywriting, and campaign creatives that communicate your brand clearly and stand out in crowded feeds.",
    intro:
      "Strong creative makes every marketing channel work harder—from higher ad click-through rates to clearer website messaging.",
    painPoints: [
      "Inconsistent visual identity across social, ads, and website.",
      "Messaging that fails to explain your value proposition quickly.",
      "Low ad engagement from generic stock visuals.",
    ],
    solutions: [
      "Brand voice, ad copy, and website messaging frameworks.",
      "Static graphics, carousels, and campaign creative kits.",
      "Short-form video concepts and consistent visual systems.",
    ],
    deliverables: [
      "Brand voice & messaging copy",
      "Social & ad creative kits",
      "Short-form video concepts",
      "Consistent visual design templates",
    ],
    process: [
      { step: "Brief", detail: "Align on brand tone, audience, and campaign goal." },
      { step: "Concept", detail: "Develop copy hooks and visual directions." },
      { step: "Design", detail: "Produce polished, platform-ready assets." },
      { step: "Test", detail: "Refine creatives based on campaign engagement." },
    ],
    expectedBenefits: [
      "Stronger brand recall across every touchpoint",
      "Higher click-through rates on paid and organic posts",
      "Clearer communication of your core offer",
    ],
    faqs: [
      {
        q: "Can you create ad creatives for our existing media buying team?",
        a: "Yes. We can supply standalone creative kits and copywriting or manage the full campaign end-to-end.",
      },
    ],
    relatedServices: ["content-marketing", "social-media-marketing", "google-ads"],
    relatedIndustries: ["ecommerce", "small-business"],
    relatedPosts: ["how-to-get-more-customers-from-google"],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICE_DETAILS.find((s) => s.slug === slug);
}
