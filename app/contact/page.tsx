import type { Metadata } from "next";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with VEDOMA DIGITAL in Indore for social media marketing, paid ads, SEO, website development, and creative campaigns.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main">
        <Contact />
      </main>
      <Footer />
    </>
  );
}
