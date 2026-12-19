import type { Metadata } from "next";
import Header from "@/components/Header";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "How VEDOMA DIGITAL works: from discovery and strategy to creative execution and continuous optimization.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <Header />
      <main id="main">
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
