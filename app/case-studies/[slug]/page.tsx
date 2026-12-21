import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowLeft, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/lib/case-studies-data";
import { getServiceBySlug } from "@/lib/services-data";
import { buildMetadata } from "@/lib/seo";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) return {};
  return buildMetadata({
    title: `${cs.title} (${cs.isDemo ? "Demo Blueprint" : "Case Study"})`,
    description: cs.objective,
    path: `/case-studies/${cs.slug}`,
  });
}

export default function CaseStudyDetailPage({ params }: Props) {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) notFound();

  const services = cs.servicesUsed
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="cs-detail-title">
          <div className="container">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Case Studies", href: "/case-studies" },
                { name: cs.title, href: `/case-studies/${cs.slug}` },
              ]}
            />

            <div className="cs-hero-grid">
              <div>
                <span className="gallery-tag">{cs.clientLabel}</span>
                <h1 id="cs-detail-title" className="h2 h2-md" style={{ marginTop: "8px" }}>
                  {cs.title}
                </h1>
                <p className="page-hero-lead" style={{ marginTop: "14px" }}>
                  {cs.overview || cs.objective}
                </p>

                <div className="cs-meta-pills">
                  <span className="city-pill">{cs.industry}</span>
                  <span className="city-pill">{cs.market}</span>
                </div>

                <div className="page-actions" style={{ marginTop: "22px" }}>
                  {cs.liveUrl ? (
                    <a href={cs.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-blue">
                      Visit live website <ExternalLink size={14} />
                    </a>
                  ) : null}
                  <a href="#contact" className="btn btn-black">
                    Request a similar website <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <div className="cs-preview-frame">
                <div className="cs-preview-bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="cs-preview-img">
                  <Image src={cs.image} alt={cs.title} fill priority sizes="(max-width: 900px) 100vw, 50vw" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: "20px" }}>
          <div className="container cs-cards-stack">
            {cs.highlights && cs.highlights.length > 0 ? (
              <div className="two-col-cards" style={{ marginTop: 0 }}>
                {cs.highlights.map((group) => (
                  <div key={group.label} className="info-panel">
                    <h2>{group.label}</h2>
                    <ul className="bullet-list">
                      {group.items.map((item) => (
                        <li key={item}>
                          <span className="check">
                            <Check size={13} strokeWidth={3} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="two-col-cards" style={{ marginTop: 0 }}>
              <div className="info-panel">
                <h2>Challenges Addressed</h2>
                <ul className="bullet-list">
                  {cs.challenges.map((c) => (
                    <li key={c}>
                      <AlertCircle
                        size={16}
                        className="blue"
                        style={{ flexShrink: 0, marginTop: "3px" }}
                        aria-hidden="true"
                      />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="info-panel">
                <h2>Strategy &amp; Execution</h2>
                <ul className="bullet-list">
                  {cs.strategy.map((s) => (
                    <li key={s}>
                      <span className="check">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="two-col-cards" style={{ marginTop: 0 }}>
              <div className="info-panel">
                <h2>Work Delivered</h2>
                <ul className="bullet-list">
                  {cs.workDelivered.map((w) => (
                    <li key={w}>
                      <span className="check">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="info-panel">
                <h2>Live Status &amp; Next Step</h2>
                <p style={{ fontSize: "15px", color: "var(--muted)", lineHeight: 1.65 }}>{cs.illustrativeOutcome}</p>
                <div style={{ marginTop: "18px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <Link href="/case-studies" className="city-pill" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <ArrowLeft size={14} /> Back to all case studies
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 className="h2 h2-md">Services Used</h2>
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

        <Contact />
      </main>
      <Footer />
    </>
  );
}
