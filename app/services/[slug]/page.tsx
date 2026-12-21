import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Plus, AlertCircle } from "lucide-react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { SERVICE_DETAILS, getServiceBySlug } from "@/lib/services-data";
import { getIndustryBySlug } from "@/lib/industries-data";
import { getBlogPostBySlug } from "@/lib/blog-data";
import { buildFaqJsonLd, buildMetadata, buildServiceJsonLd } from "@/lib/seo";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return SERVICE_DETAILS.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return {};
  return buildMetadata({
    title: service.seoTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    keywords: [service.primaryKeyword, ...service.secondaryKeywords],
  });
}

export default function ServiceDetailPage({ params }: Props) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const serviceJsonLd = buildServiceJsonLd({
    name: service.title,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
  const faqJsonLd = buildFaqJsonLd(service.faqs);

  const relatedServices = service.relatedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedIndustries = service.relatedIndustries
    .map((slug) => getIndustryBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedPosts = service.relatedPosts
    .map((slug) => getBlogPostBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="service-detail-title">
          <div className="container">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Services", href: "/services" },
                { name: service.title, href: `/services/${service.slug}` },
              ]}
            />
            <p className="eyebrow">{service.category}</p>
            <h1 id="service-detail-title" className="h2">
              {service.h1}
            </h1>
            <p className="page-hero-lead">{service.intro}</p>
            <div className="page-actions">
              <a href="#contact" className="btn btn-blue">
                Get a Free SEO Audit <ArrowUpRight size={14} />
              </a>
              <Link href="/case-studies" className="btn btn-black">
                View Demo Case Studies <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        <section className="section" aria-label="Challenges and solutions">
          <div className="container two-col-cards">
            <div className="info-panel">
              <h2>Common Pain Points We Solve</h2>
              <ul className="bullet-list">
                {service.painPoints.map((point) => (
                  <li key={point}>
                    <AlertCircle size={16} className="blue" style={{ flexShrink: 0, marginTop: "3px" }} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="info-panel">
              <h2>Our Approach &amp; Solution</h2>
              <ul className="bullet-list">
                {service.solutions.map((sol) => (
                  <li key={sol}>
                    <span className="check" style={{ marginTop: "2px" }}>
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="deliverables-title">
          <div className="container two-col-cards">
            <div className="info-panel">
              <h2 id="deliverables-title">Detailed Deliverables</h2>
              <ul className="bullet-list">
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <span className="check">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="info-panel">
              <h2>Expected Benefits (Realistic &amp; Transparent)</h2>
              <ul className="bullet-list">
                {service.expectedBenefits.map((benefit) => (
                  <li key={benefit}>
                    <span className="check">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: "14px", fontSize: "12px", color: "var(--muted)" }}>
                Note: Search engine rankings depend on competition, domain history, and algorithm updates; we never
                promise guaranteed #1 positions.
              </p>
            </div>
          </div>
        </section>

        <section className="process" aria-labelledby="service-process-title">
          <div className="container">
            <p className="eyebrow light">Working Process</p>
            <h2 id="service-process-title" className="h2 h2-md white">
              How we execute {service.title}
            </h2>
            <ol className="steps">
              {service.process.map((step, i) => (
                <li key={step.step}>
                  <span className="step-num">0{i + 1}</span>
                  <h3>{step.step}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" aria-labelledby="service-faq-title">
          <div className="container faq-wrap">
            <p className="eyebrow">FAQs</p>
            <h2 id="service-faq-title" className="h2 h2-md">
              {service.title} <span className="blue">questions</span>
            </h2>
            <div className="faq-list">
              {service.faqs.map((item) => (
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

        <section className="section" aria-label="Related resources">
          <div className="container">
            <h2 className="h2 h2-md">
              Related <span className="blue">Services, Industries &amp; Guides</span>
            </h2>
            <div className="blog-grid">
              {relatedServices.map((rel) => (
                <div key={rel.slug} className="blog-card">
                  <Link href={`/services/${rel.slug}`}>
                    <span className="gallery-tag">Related Service</span>
                    <h3>{rel.title}</h3>
                    <p>{rel.summary}</p>
                  </Link>
                </div>
              ))}
              {relatedIndustries.map((ind) => (
                <div key={ind.slug} className="blog-card">
                  <Link href={`/industries/${ind.slug}`}>
                    <span className="gallery-tag">Industry Focus</span>
                    <h3>{ind.name}</h3>
                    <p>{ind.intro}</p>
                  </Link>
                </div>
              ))}
              {relatedPosts.map((post) => (
                <div key={post.slug} className="blog-card">
                  <Link href={`/blog/${post.slug}`}>
                    <span className="gallery-tag">SEO Guide</span>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
