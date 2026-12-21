import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin, Plus } from "lucide-react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { CITY_PAGES, getCityBySlug } from "@/lib/locations-data";
import { getServiceBySlug } from "@/lib/services-data";
import { SITE } from "@/lib/site";
import { buildFaqJsonLd, buildMetadata } from "@/lib/seo";

type Props = {
  params: { city: string };
};

export function generateStaticParams() {
  return CITY_PAGES.map((c) => ({ city: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const city = getCityBySlug(params.city);
  if (!city) return {};
  return buildMetadata({
    title: city.seoTitle,
    description: city.metaDescription,
    path: `/locations/${city.slug}`,
    keywords: [city.primaryKeyword, ...city.secondaryKeywords],
  });
}

export default function CityPage({ params }: Props) {
  const city = getCityBySlug(params.city);
  if (!city) notFound();

  const faqJsonLd = buildFaqJsonLd(city.faqs);
  const services = city.recommendedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="city-title">
          <div className="container">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "India", href: "/india" },
                { name: city.cityName, href: `/locations/${city.slug}` },
              ]}
            />
            <p className="eyebrow">
              {city.isHeadquarters ? `Headquarters · ${city.cityName}, ${city.stateName}` : `${city.cityName}, ${city.stateName}`}
            </p>
            <h1 id="city-title" className="h2">
              {city.h1}
            </h1>
            <p className="page-hero-lead">{city.intro}</p>
            <div className="page-actions">
              <a href="#contact" className="btn btn-blue">
                Get a Free SEO Audit <ArrowUpRight size={14} />
              </a>
              <Link href="/india" className="btn btn-black">
                Explore India Hub <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container two-col-cards">
            <div className="info-panel">
              <h2>Local Market Context in {city.cityName}</h2>
              <p style={{ fontSize: "15px", color: "var(--muted)", lineHeight: 1.65 }}>{city.localContext}</p>
              {city.isHeadquarters ? (
                <p style={{ marginTop: "14px", fontSize: "13px", fontWeight: 600, display: "flex", gap: "8px", alignItems: "center" }}>
                  <MapPin size={16} className="blue" aria-hidden="true" /> {SITE.fullAddress}
                </p>
              ) : null}
            </div>

            <div className="info-panel">
              <h2>Focus Sectors in {city.cityName}</h2>
              <div className="city-links" style={{ marginTop: "12px" }}>
                {city.focusIndustries.map((ind) => (
                  <span key={ind} className="city-pill">
                    {ind}
                  </span>
                ))}
              </div>
              <p style={{ marginTop: "16px", fontSize: "14px", color: "var(--muted)" }}>
                Proposed India retainers start from ₹15,000/month for SEO Management and ₹10,000/month for Google Ads or
                Social Media Management (excluding ad spend and GST).
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 className="h2 h2-md">
              Services Available in <span className="blue">{city.cityName}</span>
            </h2>
            <ul className="blog-grid">
              {services.map((s) => (
                <li key={s.slug} className="blog-card">
                  <Link href={`/services/${s.slug}`}>
                    <span className="gallery-tag">{s.category}</span>
                    <h3>{s.title}</h3>
                    <p>{s.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="container faq-wrap">
            <p className="eyebrow">FAQs</p>
            <h2 className="h2 h2-md">
              {city.cityName} <span className="blue">questions</span>
            </h2>
            <div className="faq-list">
              {city.faqs.map((item) => (
                <details key={item.q} className="faq-item">
                  <summary className="faq-q">
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </summary>
                  <p className="faq-a">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
