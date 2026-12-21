import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowUpRight, Check, Plus } from "lucide-react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { INDUSTRY_DETAILS, getIndustryBySlug } from "@/lib/industries-data";
import { getServiceBySlug } from "@/lib/services-data";
import { buildFaqJsonLd, buildMetadata } from "@/lib/seo";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return INDUSTRY_DETAILS.map((ind) => ({ slug: ind.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const industry = getIndustryBySlug(params.slug);
  if (!industry) return {};
  return buildMetadata({
    title: industry.seoTitle,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}`,
    keywords: [industry.primaryKeyword, ...industry.secondaryKeywords],
  });
}

export default function IndustryDetailPage({ params }: Props) {
  const industry = getIndustryBySlug(params.slug);
  if (!industry) notFound();

  const faqJsonLd = buildFaqJsonLd(industry.faqs);
  const recommended = industry.recommendedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="industry-title">
          <div className="container">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Industries", href: "/industries" },
                { name: industry.name, href: `/industries/${industry.slug}` },
              ]}
            />
            <p className="eyebrow">Industry Focus</p>
            <h1 id="industry-title" className="h2">
              {industry.h1}
            </h1>
            <p className="page-hero-lead">{industry.intro}</p>
            <div className="page-actions">
              <a href="#contact" className="btn btn-blue">
                Get a Free SEO Audit <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container two-col-cards">
            <div className="info-panel">
              <h2>Industry Challenges</h2>
              <ul className="bullet-list">
                {industry.challenges.map((c) => (
                  <li key={c}>
                    <AlertCircle size={16} className="blue" style={{ flexShrink: 0, marginTop: "3px" }} aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="info-panel">
              <h2>Our Growth Strategy</h2>
              <ul className="bullet-list">
                {industry.growthStrategy.map((g) => (
                  <li key={g}>
                    <span className="check">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 className="h2 h2-md">
              Recommended Services for <span className="blue">{industry.name}</span>
            </h2>
            <ul className="blog-grid">
              {recommended.map((s) => (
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
              {industry.name} marketing <span className="blue">questions</span>
            </h2>
            <div className="faq-list">
              {industry.faqs.map((item) => (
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
