import type { Metadata } from "next";
import Header from "@/components/Header";
import MediaGallery from "@/components/MediaGallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Media Gallery",
  description:
    "Explore VEDOMA DIGITAL's media gallery featuring brand shoots, campaign strategy sessions, web design showcases, and creative studio moments.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <Header />
      <main id="main">
        <MediaGallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
