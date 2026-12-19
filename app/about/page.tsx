import type { Metadata } from "next";
import Header from "@/components/Header";
import About from "@/components/About";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about VEDOMA DIGITAL, an Indore-based digital marketing agency focused on thoughtful strategy, strong creative, and practical execution.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main">
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
