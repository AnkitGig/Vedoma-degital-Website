import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { INDIA_SUBPAGES, getIndiaSubpageBySlug } from "@/lib/locations-data";
import { getServiceBySlug } from "@/lib/services-data";
import { buildFaqJsonLd, buildMetadata } from "@/lib/seo";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return INDIA_SUBPAGES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const page = getIndiaSubpageBySlug(params.slug);
  if (!page) return {};
  return buildMetadata({
    title: page.seoTitle,
    description: page.metaDescription,
    path: `/india/${page.slug}`,
    keywords: [page.primaryKeyword, "India digital marketing", "VEDOMA DIGITAL"],
  });
}

export default function IndiaSubPage({ params }: Props) {
  const page = getIndiaSubpageBySlug(params.slug);
  if (!page) notFound();

  const faqJsonLd = buildFaqJsonLd(page.faqs);
  const services = page.relatedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="india-sub-title">
          <div className="container">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "India", href: "/india" },
                { name: page.primaryKeyword, href: `/india/${page.slug}` },
              ]}
            />
            <p className="eyebrow">India Growth Hub</p>
            <h1 id="india-sub-title" className="h2">
              {page.h1}
            </h1>
            <p className="page-hero-lead">{page.intro}</p>
            <div className="page-actions">
              <a href="#contact" className="btn btn-blue">
                Get a Free SEO Audit <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container two-col-cards">
            {page.sections.map((sec) => (
              <div key={sec.heading} className="info-panel">
                <h2>{sec.heading}</h2>
                <p style={{ fontSize: "15px", color: "var(--muted)", lineHeight: 1.65 }}>{sec.body}</p>
                {sec.bullets ? (
                  <ul className="bullet-list" style={{ marginTop: "14px" }}>
                    {sec.bullets.map((b) => (
                      <li key={b}>
                        <span className="check">
                          <Check size={13} strokeWidth={3} />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 className="h2 h2-md">
              Core Services in <span className="blue">India</span>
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
            <h2 className="h2 h2-md">Frequently Asked Questions</h2>
            <div className="faq-list">
              {page.faqs.map((item) => (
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
