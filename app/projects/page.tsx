import type { Metadata } from "next";
import Header from "@/components/Header";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore selected digital marketing, SEO, paid advertising, and website development projects delivered by VEDOMA DIGITAL.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
