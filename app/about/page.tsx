import type { Metadata } from "next";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import About from "@/components/About";
import WhyChoose from "@/components/WhyChoose";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about VEDOMA DIGITAL, an Indore-based global digital marketing and SEO agency helping businesses in India and worldwide grow organically.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="about-page-h1">
          <div className="container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About Us", href: "/about" }]} />
            <p className="eyebrow">About VEDOMA DIGITAL</p>
            <h1 id="about-page-h1" className="h2">
              Where vision becomes <span className="blue">visible.</span>
            </h1>
            <p className="page-hero-lead">
              Headquartered in Indore, India, VEDOMA DIGITAL partners with ambitious small businesses, startups,
              ecommerce brands, and SaaS teams across India, the USA, UK, UAE, Canada, and Australia.
            </p>
          </div>
        </section>
        <About />
        <WhyChoose />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
