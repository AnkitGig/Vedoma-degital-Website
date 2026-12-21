import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChoose from "@/components/WhyChoose";
import Industries from "@/components/Industries";
import Process from "@/components/Process";
import MarketCoverage from "@/components/MarketCoverage";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import LatestBlog from "@/components/LatestBlog";
import Pricing from "@/components/Pricing";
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
        <About />
        <Services />
        <WhyChoose />
        <Industries />
        <Process />
        <MarketCoverage />
        <Projects />
        <Testimonials />
        <LatestBlog />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
