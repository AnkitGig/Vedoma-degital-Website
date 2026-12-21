import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { SERVICE_DETAILS } from "@/lib/services-data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "SEO & Digital Marketing Services",
  description:
    "Explore VEDOMA DIGITAL services: Technical SEO, On-Page SEO, Off-Page SEO, Local SEO, Ecommerce SEO, International SEO, Google Ads, Social Media, and Website Development.",
  path: "/services",
  keywords: ["SEO services", "digital marketing services", "technical SEO agency", "Google Ads management"],
});

const PRIMARY_SLUGS = [
  "seo",
  "technical-seo",
  "on-page-seo",
  "off-page-seo",
  "local-seo",
  "ecommerce-seo",
  "international-seo",
];

const SECONDARY_SLUGS = [
  "google-ads",
  "social-media-marketing",
  "website-development",
  "content-marketing",
  "influencer-marketing",
];

export default function ServicesPage() {
  const seoServices = SERVICE_DETAILS.filter((s) => PRIMARY_SLUGS.includes(s.slug));
  const secondaryServices = SERVICE_DETAILS.filter((s) => SECONDARY_SLUGS.includes(s.slug));

  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="services-page-title">
          <div className="container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }]} />
            <p className="eyebrow">Services</p>
            <h1 id="services-page-title" className="h2">
              SEO-first digital marketing built for <span className="blue">qualified growth.</span>
            </h1>
            <p className="page-hero-lead">
              Search Engine Optimization is our core specialty, supported by performance Google Ads, social media
              marketing, conversion-ready websites, and content production for India and global markets.
            </p>
          </div>
        </section>

        <section className="section" aria-labelledby="seo-services-title">
          <div className="container">
            <p className="eyebrow">Primary Service</p>
            <h2 id="seo-services-title" className="h2 h2-md">
              Search Engine Optimization <span className="blue">Services</span>
            </h2>
            <ul className="blog-grid">
              {seoServices.map((s) => (
                <li key={s.slug} className="blog-card">
                  <Link href={`/services/${s.slug}`}>
                    <span className="gallery-tag">{s.category}</span>
                    <h3>{s.title}</h3>
                    <p>{s.summary}</p>
                    <span className="project-link">
                      Explore {s.title} <ArrowUpRight size={14} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" aria-labelledby="secondary-services-title">
          <div className="container">
            <p className="eyebrow">Performance, Web &amp; Creative</p>
            <h2 id="secondary-services-title" className="h2 h2-md">
              Integrated Growth <span className="blue">Channels</span>
            </h2>
            <ul className="blog-grid">
              {secondaryServices.map((s) => (
                <li key={s.slug} className="blog-card">
                  <Link href={`/services/${s.slug}`}>
                    <span className="gallery-tag">{s.category}</span>
                    <h3>{s.title}</h3>
                    <p>{s.summary}</p>
                    <span className="project-link">
                      Explore {s.title} <ArrowUpRight size={14} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Process />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
