import type { Metadata } from "next";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Read how VEDOMA DIGITAL collects, uses, and protects enquiry information submitted through vedomadigital.com.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="privacy-title">
          <div className="container article-wrap">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy Policy", href: "/privacy-policy" }]} />
            <p className="eyebrow">Legal</p>
            <h1 id="privacy-title" className="h2 h2-md">
              Privacy Policy
            </h1>
            <p className="page-hero-lead">Last updated: December 2026</p>

            <div className="article-section">
              <h2>1. Information We Collect</h2>
              <p>
                When you submit an enquiry or Free SEO Audit request on {SITE.url}, we collect the details you
                voluntarily provide—such as your name, business email, company name, website URL, country, required
                service, estimated budget, and project notes.
              </p>
            </div>

            <div className="article-section">
              <h2>2. How We Use Your Information</h2>
              <p>
                We use your submitted details solely to review your request, prepare an SEO audit or proposal, and
                communicate with you regarding your enquiry. We do not sell or rent your contact details to third-party
                data brokers.
              </p>
            </div>

            <div className="article-section">
              <h2>3. Analytics &amp; Cookies</h2>
              <p>
                If Google Analytics 4 or Google Tag Manager is enabled on this website, aggregated usage metrics (such as
                page views and form conversion events) may be recorded to improve site performance and user experience.
              </p>
            </div>

            <div className="article-section">
              <h2>4. Contact &amp; Data Requests</h2>
              <p>
                To request access, correction, or deletion of your enquiry information, please email us at{" "}
                <a href={`mailto:${SITE.email}`} className="blue">
                  {SITE.email}
                </a>{" "}
                or write to {SITE.fullAddress}.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
