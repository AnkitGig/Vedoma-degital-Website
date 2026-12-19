import type { Metadata } from "next";
import Header from "@/components/Header";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about VEDOMA DIGITAL's digital marketing, SEO, paid advertising, website development, and agency process in Indore.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
