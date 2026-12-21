import type { Metadata } from "next";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about VEDOMA DIGITAL SEO services, timelines, pricing, Google Ads, website development, and working with our team from India or globally.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="faqs-page-h1" style={{ paddingBottom: 0 }}>
          <div className="container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "FAQs", href: "/faqs" }]} />
            <p className="eyebrow">FAQs</p>
            <h1 id="faqs-page-h1" className="h2">
              Everything you need to know about <span className="blue">working with us.</span>
            </h1>
            <p className="page-hero-lead">
              Clear answers on SEO timelines, pricing structure, ad spend separation, and how we collaborate across India
              and international time zones.
            </p>
          </div>
        </section>
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
