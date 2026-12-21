"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/blog-data";

const CATEGORIES = [
  "All",
  "SEO Pricing",
  "SEO Strategy",
  "Technical SEO",
  "Local & Ecommerce SEO",
  "Growth & Paid Media",
] as const;

export default function BlogIndexClient({ posts }: { posts: BlogPost[] }) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [posts, category, query]);

  return (
    <>
      <div className="filter-bar">
        <input
          type="search"
          aria-label="Search blog articles"
          className="search-input"
          placeholder="Search SEO guides..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`currency-btn ${category === cat ? "is-active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p style={{ marginTop: "32px", color: "var(--muted)" }}>
          No articles matched &ldquo;{query}&rdquo;. Try clearing your search or selecting &ldquo;All&rdquo;.
        </p>
      ) : (
        <ul className="blog-grid">
          {filtered.map((post) => (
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
      )}
    </>
  );
}
