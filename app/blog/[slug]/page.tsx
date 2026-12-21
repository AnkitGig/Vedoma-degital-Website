import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Clock, Plus, Share2, User } from "lucide-react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog-data";
import { getServiceBySlug } from "@/lib/services-data";
import { SITE } from "@/lib/site";
import { buildArticleJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return {};
  return buildMetadata({
    title: post.seoTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default function BlogArticlePage({ params }: Props) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const articleJsonLd = buildArticleJsonLd({
    title: post.title,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    author: post.author,
  });

  const faqJsonLd = post.faqs ? buildFaqJsonLd(post.faqs) : null;

  const relatedPosts = post.relatedSlugs
    .map((slug) => getBlogPostBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedServices = post.relatedServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const shareUrl = encodeURIComponent(`${SITE.url.replace(/\/+$/, "")}/blog/${post.slug}`);
  const shareTitle = encodeURIComponent(post.title);

  return (
    <>
      <Header />
      <main id="main">
        <article className="section page-hero" aria-labelledby="article-title">
          <div className="container article-wrap">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Blog", href: "/blog" },
                { name: post.title, href: `/blog/${post.slug}` },
              ]}
            />
            <span className="gallery-tag">{post.category}</span>
            <h1 id="article-title" className="h2 h2-md" style={{ marginTop: "8px" }}>
              {post.title}
            </h1>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "16px",
                marginTop: "14px",
                fontSize: "13px",
                color: "var(--muted)",
                fontWeight: 600,
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <User size={14} aria-hidden="true" /> {post.author}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <Clock size={14} aria-hidden="true" /> {post.readingTime}
              </span>
              <span>Updated: {post.updatedAt}</span>
            </div>

            <p className="page-hero-lead">{post.excerpt}</p>

            {post.sections.map((section) => (
              <section key={section.heading} className="article-section">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.bullets ? (
                  <ul className="bullet-list" style={{ marginTop: "12px" }}>
                    {section.bullets.map((b) => (
                      <li key={b}>
                        <span className="check">
                          <Check size={13} strokeWidth={3} />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            {post.faqs && post.faqs.length > 0 ? (
              <section className="article-section">
                <h2>Frequently Asked Questions</h2>
                <div className="faq-list" style={{ marginTop: "16px" }}>
                  {post.faqs.map((item) => (
                    <details key={item.q} className="faq-item">
                      <summary className="faq-q">
                        <span>{item.q}</span>
                        <span className="faq-icon" aria-hidden="true">
                          <Plus size={18} />
                        </span>
                      </summary>
                      <p className="faq-a">{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            <div className="city-strip" style={{ marginTop: "36px", justifyContent: "space-between" }}>
              <span className="city-strip-label">
                <Share2 size={15} aria-hidden="true" /> Share this guide:
              </span>
              <div className="city-links">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="city-pill"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="city-pill"
                >
                  X / Twitter
                </a>
                <Link href="/blog" className="city-pill">
                  <ArrowLeft size={13} style={{ display: "inline", marginRight: "4px" }} /> All articles
                </Link>
              </div>
            </div>
          </div>
        </article>

        <section className="section">
          <div className="container">
            <h2 className="h2 h2-md">
              Related <span className="blue">Articles &amp; Services</span>
            </h2>
            <ul className="blog-grid">
              {relatedPosts.map((rel) => (
                <li key={rel.slug} className="blog-card">
                  <Link href={`/blog/${rel.slug}`}>
                    <span className="gallery-tag">{rel.category}</span>
                    <h3>{rel.title}</h3>
                    <p>{rel.excerpt}</p>
                    <span className="project-link">
                      Read article <ArrowUpRight size={14} />
                    </span>
                  </Link>
                </li>
              ))}
              {relatedServices.map((s) => (
                <li key={s.slug} className="blog-card">
                  <Link href={`/services/${s.slug}`}>
                    <span className="gallery-tag">Relevant Service</span>
                    <h3>{s.title}</h3>
                    <p>{s.summary}</p>
                    <span className="project-link">
                      Explore service <ArrowUpRight size={14} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      {faqJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      ) : null}
    </>
  );
}
