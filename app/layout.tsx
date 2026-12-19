import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE, SERVICES } from "@/lib/site";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-sans",
});

export const viewport: Viewport = {
  themeColor: "#2330f5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "VEDOMA DIGITAL | Digital Marketing Agency in Indore, India",
    template: "%s | VEDOMA DIGITAL",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "digital marketing agency in Indore",
    "SEO services Indore",
    "local SEO Indore",
    "social media marketing Indore",
    "paid advertising agency",
    "Google Ads agency Indore",
    "website development Indore",
    "influencer marketing India",
    "content creation agency",
    "VEDOMA DIGITAL",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  category: "Marketing",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "VEDOMA DIGITAL | Where vision becomes visible.",
    description: SITE.description,
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "VEDOMA DIGITAL – Digital marketing agency in Indore" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VEDOMA DIGITAL | Digital Marketing Agency in Indore",
    description: SITE.description,
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  manifest: "/manifest.webmanifest",
  // verification: { google: "YOUR_GOOGLE_SEARCH_CONSOLE_CODE" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "MarketingAgency"],
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      slogan: SITE.tagline,
      logo: `${SITE.url}/icon.svg`,
      image: `${SITE.url}/images/og-image.jpg`,
      email: SITE.email,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.streetAddress,
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        postalCode: SITE.postalCode,
        addressCountry: SITE.country,
      },
      areaServed: [{ "@type": "City", name: "Indore" }, { "@type": "Country", name: "India" }],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital marketing services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, provider: { "@id": `${SITE.url}/#organization` } },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={font.variable}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
