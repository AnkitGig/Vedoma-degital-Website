import type { Metadata } from "next";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Projects & Growth Blueprints",
  description:
    "Explore selected digital marketing, SEO, paid advertising, and Next.js website blueprints crafted by VEDOMA DIGITAL.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="projects-page-h1" style={{ paddingBottom: 0 }}>
          <div className="container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Projects", href: "/projects" }]} />
            <p className="eyebrow">Our Work</p>
            <h1 id="projects-page-h1" className="h2">
              Selected projects &amp; <span className="blue">growth blueprints.</span>
            </h1>
            <p className="page-hero-lead">
              Representative SEO, paid media, and web engineering architectures built for ambitious brands in India and
              globally.
            </p>
          </div>
        </section>
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
