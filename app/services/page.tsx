import type { Metadata } from "next";
import Header from "@/components/Header";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore VEDOMA DIGITAL services in Indore: social media marketing, paid advertising, SEO & local SEO, website development, content creation, and influencer marketing.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main id="main">
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
