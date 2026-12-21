import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { COUNTRY_PAGES, type CountryLanding } from "@/lib/locations-data";
import { buildFaqJsonLd } from "@/lib/seo";

export default function CountryPageView({ country }: { country: CountryLanding }) {
  const faqJsonLd = buildFaqJsonLd(country.faqs);

  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="country-title">
          <div className="container">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: country.countryName, href: `/${country.slug}` },
              ]}
            />
            <p className="eyebrow">{country.heroBadge}</p>
            <h1 id="country-title" className="h2">
              {country.h1}
            </h1>
            <p className="page-hero-lead">{country.intro}</p>
            <div className="page-actions">
              <a href="#contact" className="btn btn-blue">
                Get a Free SEO Audit <ArrowUpRight size={14} />
              </a>
              <Link href="/services/international-seo" className="btn btn-black">
                International SEO Approach <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container two-col-cards">
            <div className="info-panel">
              <h2>Search Landscape in {country.countryName}</h2>
              <p style={{ fontSize: "15px", color: "var(--muted)", lineHeight: 1.65 }}>
                {country.marketLandscape}
              </p>
              <div style={{ marginTop: "18px" }}>
                <h3 style={{ fontSize: "15px", marginBottom: "8px" }}>Key Industries Served</h3>
                <div className="city-links">
                  {country.keyIndustries.map((ind) => (
                    <span key={ind} className="city-pill">
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="info-panel">
              <h2>Why {country.countryName} Teams Choose VEDOMA DIGITAL</h2>
              <ul className="bullet-list">
                {country.whyVedoma.map((item) => (
                  <li key={item}>
                    <span className="check">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 className="h2 h2-md">
              Priority Services for <span className="blue">{country.countryName}</span>
            </h2>
            <ul className="two-col-cards">
              {country.focusServices.map((s) => (
                <li key={s.slug} className="blog-card">
                  <Link href={`/services/${s.slug}`}>
                    <span className="gallery-tag">{country.currency}</span>
                    <h3>{s.title}</h3>
                    <p>{s.reason}</p>
                    <span className="project-link">
                      Explore {s.title} <ArrowUpRight size={14} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {country.slug === "india" ? (
          <section className="section">
            <div className="container">
              <div className="info-panel">
                <h2>India Specialized Hubs &amp; Cities</h2>
                <p style={{ fontSize: "14px", color: "var(--muted)", marginBottom: "16px" }}>
                  Explore dedicated India service pages and city-specific hubs across major Indian business centers:
                </p>
                <div className="city-links">
                  <Link href="/india/digital-marketing-agency" className="city-pill">Digital Marketing Agency India</Link>
                  <Link href="/india/seo-services" className="city-pill">SEO Services India</Link>
                  <Link href="/india/ecommerce-seo" className="city-pill">Ecommerce SEO India</Link>
                  <Link href="/locations/indore" className="city-pill">Indore (HQ)</Link>
                  <Link href="/locations/bhopal" className="city-pill">Bhopal</Link>
                  <Link href="/locations/mumbai" className="city-pill">Mumbai</Link>
                  <Link href="/locations/delhi" className="city-pill">Delhi NCR</Link>
                  <Link href="/locations/bangalore" className="city-pill">Bangalore</Link>
                  <Link href="/locations/hyderabad" className="city-pill">Hyderabad</Link>
                  <Link href="/locations/pune" className="city-pill">Pune</Link>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="section">
          <div className="container">
            <div className="city-strip">
              <span className="city-strip-label">Switch Region:</span>
              <div className="city-links">
                {COUNTRY_PAGES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/${c.slug}`}
                    className="city-pill"
                    style={c.slug === country.slug ? { borderColor: "var(--blue)", color: "var(--blue)" } : undefined}
                  >
                    {c.countryName} ({c.hreflang})
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container faq-wrap">
            <p className="eyebrow">FAQs</p>
            <h2 className="h2 h2-md">
              {country.countryName} <span className="blue">questions</span>
            </h2>
            <div className="faq-list">
              {country.faqs.map((item) => (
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
