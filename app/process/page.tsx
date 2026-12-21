import type { Metadata } from "next";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Process from "@/components/Process";
import WhyChoose from "@/components/WhyChoose";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Working Process",
  description:
    "See how VEDOMA DIGITAL takes projects from discovery and keyword mapping to technical SEO execution, paid media optimization, and monthly reporting.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="process-page-h1" style={{ paddingBottom: 0 }}>
          <div className="container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Process", href: "/process" }]} />
            <p className="eyebrow">Our Process</p>
            <h1 id="process-page-h1" className="h2">
              A disciplined workflow from <span className="blue">audit to growth.</span>
            </h1>
            <p className="page-hero-lead">
              Every engagement follows four transparent stages—Discover, Strategize, Execute, and Optimize—so you always
              know what is shipping and why.
            </p>
          </div>
        </section>
        <Process />
        <WhyChoose />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
