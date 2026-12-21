import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Heart, Sparkle } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="pill-label">
            <span className="dot" /> India-based Global Digital Marketing &amp; SEO Agency
          </p>

          <h1 id="hero-title" className="hero-h1-global">
            Digital Marketing That Helps Businesses{" "}
            <span className="blue underline-wrap">
              Grow Worldwide
              <svg viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 12 C 50 2, 120 2, 218 8" fill="none" stroke="#2330f5" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="hero-sub">
            VEDOMA DIGITAL helps businesses in India and worldwide grow through strategic SEO, performance marketing,
            social media campaigns and high-converting websites.
          </p>

          <div className="hero-actions">
            <Link href="/contact?intent=free-seo-audit" className="btn btn-blue">
              Get a Free SEO Audit <ArrowUpRight size={14} />
            </Link>
            <Link href="/services" className="ghost-link">
              <span className="circle">
                <ArrowDown size={16} />
              </span>{" "}
              Explore Our Services
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="blob" aria-hidden="true" />
          <Image
            src="/images/hero.webp"
            alt="VEDOMA DIGITAL strategist representing global digital marketing growth"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
            className="hero-img"
          />
          <Sparkle className="sparkle" size={34} fill="#fff" color="#fff" aria-hidden="true" />
          <div className="float-card chart-card" aria-hidden="true">
            <svg width="46" height="40" viewBox="0 0 46 40">
              <rect x="2" y="24" width="9" height="14" rx="4.5" fill="#2330f5" />
              <rect x="17" y="14" width="9" height="24" rx="4.5" fill="#2330f5" />
              <rect x="32" y="2" width="9" height="36" rx="4.5" fill="#2330f5" />
            </svg>
          </div>
          <div className="float-card heart-card" aria-hidden="true">
            <Heart size={34} fill="#fff" color="#fff" />
          </div>
          <div className="float-card shoe-card">
            <Image src="/images/shoe.webp" alt="Ecommerce product marketing creative" width={220} height={220} />
          </div>
        </div>
      </div>
    </section>
  );
}
