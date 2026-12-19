import type { Metadata } from "next";
import Header from "@/components/Header";
import Industries from "@/components/Industries";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industries served by VEDOMA DIGITAL: Food & Hospitality, Beauty & Wellness, Real Estate, Retail & Fashion, Education, Healthcare, and Professional Services.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <Header />
      <main id="main">
        <Industries />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
