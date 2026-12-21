export type CaseStudyHighlight = {
  label: string;
  items: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  clientLabel: string;
  isDemo: boolean;
  liveUrl?: string;
  industry: string;
  market: string;
  objective: string;
  overview: string;
  challenges: string[];
  strategy: string[];
  workDelivered: string[];
  highlights?: CaseStudyHighlight[];
  illustrativeOutcome: string;
  servicesUsed: string[];
  image: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "the-white-teak-company-ecommerce-website",
    title: "The White Teak Company – Luxury Lighting & Home Decor Website",
    clientLabel: "Live Client Website · The White Teak Company",
    isDemo: false,
    liveUrl: "https://www.whiteteak.com/",
    industry: "Ecommerce & Luxury Retail",
    market: "Pan-India (Bangalore, Mumbai, Delhi, Hyderabad, Pune & more)",
    objective:
      "Deliver a scalable, luxury-grade ecommerce website showcasing decorative lighting, chandeliers, designer fans, and bespoke services across India.",
    overview:
      "The White Teak Company is India's luxury decorative lighting and home decor brand (u/o Obgenix Software Pvt. Ltd.). The platform bridges high-craft online product discovery with physical experience stores across 9+ major Indian cities and dedicated consultancy for architects and interior designers.",
    challenges: [
      "Organizing a large catalog of chandeliers, pendant lights, table lamps, wall lights, floor lamps, ceiling lights, designer fans, and home decor by collection, space, and price.",
      "Connecting online product discovery with physical experience stores across Bangalore, Mumbai, Delhi, Hyderabad, Ahmedabad, Pune, Kochi, Chennai, and Coimbatore.",
      "Supporting customer accounts, order tracking, returns & exchanges, shipping policies, and bespoke design consultancy enquiries.",
    ],
    strategy: [
      "Structure multi-dimensional shopping navigation (Shop By Collection, Shop By Space, Shop By Price) alongside seasonal campaigns like Celebration Sale and New Arrivals.",
      "Build dedicated store-locator pages for all 9+ flagship cities with direct customer care access (1800-1030054, help@whiteteak.com).",
      "Create dedicated B2B & bespoke consultancy touchpoints for Architects & Interior Designers.",
    ],
    workDelivered: [
      "Full ecommerce storefront & multi-level category architecture",
      "Multi-city Store Locator across 9+ Indian metro hubs",
      "Bespoke Lighting & Design Consultancy pages",
      "Architects & Interior Designers partner showcase",
      "Customer Account, Order Tracking, Returns & Policy pages",
    ],
    highlights: [
      {
        label: "Product Categories",
        items: [
          "Chandeliers",
          "Pendant Lights",
          "Table Lamps",
          "Wall Lights",
          "Floor Lamps",
          "Ceiling Lights",
          "Designer Ceiling Fans",
          "Home Decor",
        ],
      },
      {
        label: "Store Locations Covered",
        items: [
          "Bangalore",
          "Mumbai",
          "Delhi",
          "Hyderabad",
          "Ahmedabad",
          "Pune",
          "Kochi",
          "Chennai",
          "Coimbatore",
        ],
      },
    ],
    illustrativeOutcome:
      "Live production ecommerce website developed by our team. Visit whiteteak.com to explore the live platform.",
    servicesUsed: ["website-development", "ecommerce-seo", "technical-seo"],
    image: "/images/projects/whiteteak.png",
  },
  {
    slug: "dr-mukesh-sharma-holistic-homeopathy-website",
    title: "Dr. Mukesh Sharma – Global Holistic Homeopathy Clinic Website",
    clientLabel: "Live Client Website · Dr. Mukesh Sharma",
    isDemo: false,
    liveUrl: "https://www.drmukesh.com/",
    industry: "Healthcare & Medical Clinic",
    market: "India & Global Patients",
    objective:
      "Build a trustworthy, easy-to-navigate healthcare website enabling patients worldwide to explore specialized homeopathic treatments and book consultations.",
    overview:
      "Led by Dr. Mukesh Sharma (M.B.B.S., M.F. Hom London) with 25+ years of clinical experience, the website serves patients globally—with a special focus on children facing Autism, ADHD, Behavioral Challenges, Low Immunity, and Intellectual Disabilities alongside 8+ medical specialties.",
    challenges: [
      "Presenting a comprehensive directory of 60+ conditions across Dermatology, Respiratory, Orthopedic, Neurology, Gastroenterology, Gynaecology, Nephrology, and chronic care without overwhelming patients.",
      "Making appointment and WhatsApp consultation booking effortless for both Indian and international patients.",
      "Communicating 25+ years of clinical credibility, doctor qualifications, and patient feedback clearly on mobile and desktop.",
    ],
    strategy: [
      "Create dedicated condition landing pages (/autism, /adhd, /childhood, /services) for focused patient education.",
      "Integrate direct appointment booking (/appointments) and one-tap WhatsApp consultation CTAs across key sections.",
      "Structure dedicated Doctor (/doctor), About (/about), Tribute (/tribute), and Client Feedback & Video Testimonials sections.",
    ],
    workDelivered: [
      "Custom healthcare website & 8-specialty treatment directory",
      "Dedicated condition pages (Autism, ADHD, Childhood Conditions)",
      "Direct Appointment Booking & WhatsApp Consultation integration",
      "Doctor Profile, Tribute & Client Testimonials showcase",
    ],
    highlights: [
      {
        label: "Primary Focus Areas",
        items: ["Autism Care", "ADHD Support", "Childhood Conditions", "Global Online Consultations"],
      },
      {
        label: "Medical Specialties Listed",
        items: [
          "Dermatology (Acne, Eczema, Psoriasis, Vitiligo)",
          "Respiratory (Asthma, Sinusitis, COPD)",
          "Orthopedic (Arthritis, Spondylosis, Sciatica)",
          "Neurology (Migraine, Epilepsy, Anxiety, OCD)",
          "Gastroenterology (GERD, IBS, Celiac, Colitis)",
          "Gynaecology (PCOD, Fibroids, Infertility)",
          "Nephrology (Kidney Stones, UTI, Cysts)",
          "Chronic Care (Diabetes, Thyroid, BP)",
        ],
      },
    ],
    illustrativeOutcome:
      "Live production healthcare website developed by our team. Visit drmukesh.com to view the live experience.",
    servicesUsed: ["website-development", "local-seo", "on-page-seo"],
    image: "/images/projects/drmukesh.png",
  },
  {
    slug: "raise-engineering-india-usa-portfolio-website",
    title: "RAISE Engineering – India & USA Structural Consultancy Website",
    clientLabel: "Live Client Website · RAISE Engineering",
    isDemo: false,
    liveUrl: "https://raseengineers.com/",
    industry: "Engineering, Architecture & Construction",
    market: "Indore, India & New York, USA",
    objective:
      "Build a high-trust corporate portfolio website highlighting structural engineering, architectural planning, and turnkey projects delivered across India and the USA.",
    overview:
      "Founded by Er. Prateek Jain (M.S. in Civil Engineering, Colorado State University, USA) with 10+ years of experience, 250+ projects, and 20+ Lakh sq.ft slabs globally designed. The site showcases compliance with both Indian (IS) and American (IBC, NFPA, ASCE) building codes.",
    challenges: [
      "Showcasing a vast portfolio spanning Indore & pan-India residential/commercial builds alongside Manhattan, NY and Puerto Rico multi-story projects.",
      "Presenting 8 specialized technical services (Seismic & Wind Engineering, Peer Review, Turnkey Projects, Renovation) clearly to enterprise and residential clients.",
      "Converting visitors into qualified quote requests with clear leadership credentials and Indore headquarters contact details.",
    ],
    strategy: [
      "Separate featured projects into clear India Prime Projects (Commercial, Academics/Hostel, Residential) and USA Prime Projects.",
      "Highlight core differentiators (50+ year design life, IS/IBC/NFPA/ASCE code compliance, 7-day-a-week site monitoring).",
      "Provide direct quote enquiry forms, phone (+91 91113 26778), email (info@raseengineers.com), and Indore office map link.",
    ],
    workDelivered: [
      "Corporate B2B & engineering portfolio website development",
      "Categorized India & USA project showcase (250+ projects)",
      "8-service technical capabilities & Why Choose Us sections",
      "Free Quote & Enquire Now lead capture flow",
    ],
    highlights: [
      {
        label: "India Prime Projects Showcased",
        items: [
          "G3 Plaza Shopping Center, Chhatarpur (G+2, 80k sq.ft)",
          "Index Sports Complex, Indore (G+3, 1.5 Lakh sq.ft)",
          "Hostel, Indore (G+6, 70k sq.ft)",
          "Sai Krishna Resort, Itarsi (G+3, 40k sq.ft)",
          "Hira Seth Complex, Jharkhand (G+4, 15.5k sq.ft)",
          "Sagarika Villa, Hari Om-Banswara & Punya Villa",
        ],
      },
      {
        label: "USA Prime Projects Showcased",
        items: [
          "1035th Manhattan, NY (48-Stories, 6.0 Lakh sq.ft slab)",
          "Jackson Street, NY (12-Stories, 5.8 Lakh sq.ft slab)",
          "400 West Street, NY (11-Stories, 30k sq.ft)",
          "400 E118th Street, NY (9-Stories, 30k sq.ft)",
          "Vroom Street & 72-76 Vroom Street (7-Stories)",
          "Ocean Drive & PR House, Puerto Rico",
        ],
      },
    ],
    illustrativeOutcome:
      "Live production engineering website developed by our team. Visit raseengineers.com to explore the live site.",
    servicesUsed: ["website-development", "international-seo", "seo"],
    image: "/images/projects/raise-engineering.png",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
