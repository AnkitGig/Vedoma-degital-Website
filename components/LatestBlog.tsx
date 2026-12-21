import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog-data";

export default function LatestBlog() {
  const featured = BLOG_POSTS.slice(0, 3);

  return (
    <section className="section blog-preview" aria-labelledby="blog-preview-title">
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="eyebrow">Insights &amp; Guides</p>
            <h2 id="blog-preview-title" className="h2 h2-md">
              Latest from our <span className="blue">SEO blog.</span>
            </h2>
          </div>
          <Link href="/blog" className="project-link">
            Read all 12 guides <ArrowUpRight size={15} />
          </Link>
        </div>

        <ul className="blog-grid">
          {featured.map((post) => (
            <li key={post.slug} className="blog-card">
              <Link href={`/blog/${post.slug}`}>
                <div className="blog-card-meta">
                  <span className="gallery-tag">{post.category}</span>
                  <span className="blog-time">
                    <Clock size={13} aria-hidden="true" /> {post.readingTime}
                  </span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="project-link">
                  Read article <ArrowUpRight size={14} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
