import type { Metadata } from "next";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us & Free SEO Audit",
  description:
    "Request a Free SEO Audit or book a 15-minute consultation with VEDOMA DIGITAL. Serving businesses in Indore, across India, USA, UK, UAE, Canada, and Australia.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="contact-page-h1" style={{ paddingBottom: 0 }}>
          <div className="container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact Us", href: "/contact" }]} />
            <h1 id="contact-page-h1" className="h2 h2-md">
              Request your <span className="blue">Free SEO Audit</span> or consultation.
            </h1>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
