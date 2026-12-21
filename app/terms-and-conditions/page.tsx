import type { Metadata } from "next";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions governing website use, proposals, and digital marketing engagements with VEDOMA DIGITAL.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="terms-title">
          <div className="container article-wrap">
            <Breadcrumbs
              items={[{ name: "Home", href: "/" }, { name: "Terms & Conditions", href: "/terms-and-conditions" }]}
            />
            <p className="eyebrow">Legal</p>
            <h1 id="terms-title" className="h2 h2-md">
              Terms &amp; Conditions
            </h1>
            <p className="page-hero-lead">Last updated: December 2026</p>

            <div className="article-section">
              <h2>1. Website Information</h2>
              <p>
                The content on {SITE.url} is provided by {SITE.name} for general informational purposes. Proposed
                pricing ranges shown on the website are indicative planning estimates and do not constitute a binding
                contract until confirmed in a written proposal or statement of work.
              </p>
            </div>

            <div className="article-section">
              <h2>2. Third-Party Media Spend &amp; Tools</h2>
              <p>
                Unless explicitly stated in a written agreement, advertising spend (such as Google Ads or Meta Ads),
                applicable taxes, domain/hosting renewals, and third-party software licenses are separate from agency
                management fees.
              </p>
            </div>

            <div className="article-section">
              <h2>3. No Guaranteed Search Rankings</h2>
              <p>
                Search engine algorithms and ad auction dynamics are controlled by third-party platforms such as Google
                and Meta. While we follow industry best practices, no specific ranking position, impression volume, or
                revenue outcome is guaranteed.
              </p>
            </div>

            <div className="article-section">
              <h2>4. Contact</h2>
              <p>
                Questions regarding these terms may be sent to{" "}
                <a href={`mailto:${SITE.email}`} className="blue">
                  {SITE.email}
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
