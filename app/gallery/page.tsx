import type { Metadata } from "next";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import MediaGallery from "@/components/MediaGallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Studio & Team Gallery",
  description:
    "Inside the VEDOMA DIGITAL studio in Indore—meet our team, creative production setup, and campaign planning sessions.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="gallery-page-h1" style={{ paddingBottom: 0 }}>
          <div className="container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Gallery", href: "/gallery" }]} />
            <p className="eyebrow">Studio &amp; Culture</p>
            <h1 id="gallery-page-h1" className="h2">
              Inside the <span className="blue">VEDOMA DIGITAL</span> studio.
            </h1>
            <p className="page-hero-lead">
              A glimpse into our Indore workspace, Reels &amp; video shoots, design reviews, and performance syncs.
            </p>
          </div>
        </section>
        <MediaGallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
