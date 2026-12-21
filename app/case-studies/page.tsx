import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { CASE_STUDIES } from "@/lib/case-studies-data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Case Studies & Growth Blueprints",
  description:
    "Explore VEDOMA DIGITAL SEO, Google Ads, and Next.js website blueprints showing how we structure strategy, execution, and measurable reporting.",
  path: "/case-studies",
  keywords: ["SEO case studies", "digital marketing blueprints", "VEDOMA DIGITAL work"],
});

export default function CaseStudiesPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="cs-title">
          <div className="container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Case Studies", href: "/case-studies" }]} />
            <p className="eyebrow">Case Studies &amp; Blueprints</p>
            <h1 id="cs-title" className="h2">
              Structured strategies for <span className="blue">measurable growth.</span>
            </h1>
            <p className="page-hero-lead">
              Below are clearly labeled illustrative project blueprints demonstrating our SEO, paid advertising, and
              website engineering workflows. Verified client case studies are published only with client permission.
            </p>

            <ul className="projects-grid">
              {CASE_STUDIES.map((cs) => (
                <li key={cs.slug} className="project-card">
                  <div className="project-media">
                    <Image src={cs.image} alt={cs.title} fill sizes="(max-width: 768px) 100vw, 50vw" />
                    <span className="project-metric">{cs.isDemo ? "Demo Blueprint" : cs.market}</span>
                  </div>
                  <div className="project-body">
                    <div className="project-top">
                      <span className="gallery-tag">{cs.industry}</span>
                      <span className="project-client">{cs.clientLabel}</span>
                    </div>
                    <h3>{cs.title}</h3>
                    <p>{cs.objective}</p>
                    <Link href={`/case-studies/${cs.slug}`} className="project-link">
                      Read full blueprint <ArrowUpRight size={15} />
                    </Link>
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
