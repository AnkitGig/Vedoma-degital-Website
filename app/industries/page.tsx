import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Industries from "@/components/Industries";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { INDUSTRY_DETAILS } from "@/lib/industries-data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Industries We Serve",
  description:
    "VEDOMA DIGITAL delivers tailored SEO, Google Ads, and website growth strategies for Small Businesses, Ecommerce, SaaS, Startups, Real Estate, and Healthcare.",
  path: "/industries",
  keywords: ["SEO agency for small business", "ecommerce SEO agency", "SaaS SEO", "startup marketing"],
});

export default function IndustriesPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="industries-hero-title">
          <div className="container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Industries", href: "/industries" }]} />
            <p className="eyebrow">Industries</p>
            <h1 id="industries-hero-title" className="h2">
              Search &amp; growth strategies tailored to <span className="blue">your sector.</span>
            </h1>
            <p className="page-hero-lead">
              Every industry has distinct buyer intent, compliance rules, and conversion cycles. Explore how we structure
              SEO and performance marketing for your business model.
            </p>
          </div>
        </section>

        <Industries />

        <section className="section" aria-label="Industry playbooks">
          <div className="container">
            <ul className="blog-grid">
              {INDUSTRY_DETAILS.map((ind) => (
                <li key={ind.slug} className="blog-card">
                  <Link href={`/industries/${ind.slug}`}>
                    <span className="gallery-tag">Industry Playbook</span>
                    <h3>{ind.name}</h3>
                    <p>{ind.intro}</p>
                    <span className="project-link">
                      View {ind.name} strategy <ArrowUpRight size={14} />
                    </span>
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
