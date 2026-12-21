import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { CASE_STUDIES } from "@/lib/case-studies-data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Case Studies & Live Client Websites",
  description:
    "Explore live websites developed by VEDOMA DIGITAL across Ecommerce (The White Teak Company), Healthcare (Dr. Mukesh Sharma), and Engineering (RAISE Engineering).",
  path: "/case-studies",
  keywords: ["VEDOMA DIGITAL portfolio", "live client websites", "website development case studies"],
});

export default function CaseStudiesPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="cs-title">
          <div className="container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Case Studies", href: "/case-studies" }]} />
            <p className="eyebrow">Live Client Work</p>
            <h1 id="cs-title" className="h2">
              Real websites built for <span className="blue">ambitious brands.</span>
            </h1>
            <p className="page-hero-lead">
              Explore live production websites developed by our team across luxury ecommerce, global healthcare, and
              international structural engineering.
            </p>

            <ul className="projects-grid">
              {CASE_STUDIES.map((cs) => (
                <li key={cs.slug} className="project-card">
                  <div className="project-media">
                    <Image src={cs.image} alt={cs.title} fill sizes="(max-width: 768px) 100vw, 50vw" />
                    <span className="project-metric">{cs.isDemo ? "Demo Blueprint" : "Live Client Website"}</span>
                  </div>
                  <div className="project-body">
                    <div className="project-top">
                      <span className="gallery-tag">{cs.industry}</span>
                      <span className="project-client">{cs.market}</span>
                    </div>
                    <h3>{cs.title}</h3>
                    <p>{cs.objective}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "18px" }}>
                      <Link href={`/case-studies/${cs.slug}`} className="project-link" style={{ marginTop: 0 }}>
                        View breakdown <ArrowUpRight size={15} />
                      </Link>
                      {cs.liveUrl ? (
                        <a
                          href={cs.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                          style={{ marginTop: 0 }}
                        >
                          Visit live site <ExternalLink size={14} />
                        </a>
                      ) : null}
                    </div>
                  </div>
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
