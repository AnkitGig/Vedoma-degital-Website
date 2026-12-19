import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import About from "@/components/About";
import Process from "@/components/Process";
import Industries from "@/components/Industries";
import Projects from "@/components/Projects";
import MediaGallery from "@/components/MediaGallery";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Services />
        <About />
        <Process />
        <Industries />
        <Projects />
        <MediaGallery />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
