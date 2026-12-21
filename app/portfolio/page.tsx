import type { Metadata } from "next";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Projects from "@/components/Projects";
import MediaGallery from "@/components/MediaGallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio & Studio Work",
  description:
    "View VEDOMA DIGITAL's portfolio of SEO blueprints, paid advertising architecture, website launches, and studio creative production.",
  path: "/portfolio",
  keywords: ["digital marketing portfolio", "VEDOMA DIGITAL portfolio", "creative agency work"],
});

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="portfolio-title">
          <div className="container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Portfolio", href: "/portfolio" }]} />
            <p className="eyebrow">Portfolio</p>
            <h1 id="portfolio-title" className="h2">
              Work, studio &amp; <span className="blue">capabilities.</span>
            </h1>
            <p className="page-hero-lead">
              A look inside our Indore studio, creative production workflow, and illustrative digital growth projects.
            </p>
          </div>
        </section>
        <Projects />
        <MediaGallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
