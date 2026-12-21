import type { Metadata } from "next";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import BlogIndexClient from "@/components/BlogIndexClient";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { BLOG_POSTS } from "@/lib/blog-data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "SEO & Digital Marketing Blog",
  description:
    "Original, practical guides on SEO pricing, technical SEO, local SEO, ecommerce SEO, Google Ads vs SEO, and international search expansion by VEDOMA DIGITAL.",
  path: "/blog",
  keywords: ["SEO blog", "digital marketing guides", "SEO cost guide", "technical SEO guide"],
});

export default function BlogPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section page-hero" aria-labelledby="blog-title">
          <div className="container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }]} />
            <p className="eyebrow">Insights &amp; Playbooks</p>
            <h1 id="blog-title" className="h2">
              Practical <span className="blue">SEO &amp; Growth</span> Guides
            </h1>
            <p className="page-hero-lead">
              Actionable resources for founders, marketing teams, and business owners looking to turn organic search
              into a reliable acquisition channel.
            </p>
            <BlogIndexClient posts={BLOG_POSTS} />
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
