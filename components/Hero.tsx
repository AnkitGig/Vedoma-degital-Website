import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Globe,
  Globe2,
  Lightbulb,
  Megaphone,
  Play,
  Rocket,
  Search,
  ShieldCheck,
  Star,
  TrendingUp,
} from "lucide-react";

const STRIP_ITEMS = [
  { icon: Lightbulb, title: "Creative thinking", sub: "Fresh ideas for growth" },
  { icon: TrendingUp, title: "Digital growth", sub: "Scale your business" },
  { icon: Briefcase, title: "Built for business", sub: "Results that matter" },
  { icon: Rocket, title: "Strategy first", sub: "Plan. Execute. Grow." },
  { icon: ShieldCheck, title: "Transparent SEO", sub: "Honest monthly reporting" },
  { icon: Globe2, title: "Global reach", sub: "India & worldwide markets" },
];

export default function Hero() {
  return (
    <section className="hero-showcase" aria-labelledby="hero-title">
      <div className="hero-dots" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="pill-label">
            <span className="dot" /> India-based Global Digital Marketing &amp; SEO Agency
          </p>

          <h1 id="hero-title">
            Digital Marketing
            <br />
            That Helps Businesses
            <br />
            <span className="grad-text underline-wrap">
              Grow Worldwide
              <svg viewBox="0 0 280 18" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="hero-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1d4ed8" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 12 C 70 3, 180 3, 278 10"
                  fill="none"
                  stroke="url(#hero-line-grad)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-sub">
            VEDOMA DIGITAL helps businesses in India and worldwide grow through strategic SEO, performance marketing,
            social media campaigns and high-converting websites.
          </p>

          <div className="hero-actions">
            <Link href="/contact?intent=free-seo-audit" className="btn btn-grad">
              Get a Free SEO Audit <ArrowRight size={16} />
            </Link>
            <Link href="/services" className="ghost-link">
              <span className="circle circle-play">
                <Play size={13} fill="currentColor" />
              </span>
              Explore Our Services
            </Link>
          </div>
        </div>

        <div className="hero-stage">
          <div className="hero-portrait-wrap">
            <Image
              src="/images/hero.webp"
              alt="VEDOMA DIGITAL strategist representing global digital marketing growth"
              fill
              priority
              sizes="(max-width: 960px) 100vw, 48vw"
              className="hero-img"
            />
          </div>

          <div className="hero-float float-traffic" aria-hidden="true">
            <svg width="112" height="44" viewBox="0 0 112 44" className="traffic-bars">
              <rect x="8" y="30" width="12" height="12" rx="3" fill="#2563eb" />
              <rect x="27" y="25" width="12" height="17" rx="3" fill="#3b82f6" />
              <rect x="46" y="19" width="12" height="23" rx="3" fill="#4f46e5" />
              <rect x="65" y="12" width="12" height="30" rx="3" fill="#6366f1" />
              <rect x="84" y="4" width="12" height="38" rx="3" fill="#7c3aed" />
              <path
                d="M10 25 Q 50 18 96 3"
                fill="none"
                stroke="#1d4ed8"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <strong className="float-stat">+280%</strong>
            <span className="float-label">
              Organic Traffic <ArrowUpRight size={12} className="green-arrow" />
            </span>
          </div>

          <div className="hero-float float-rankings" aria-hidden="true">
            <div className="rank-icon">
              <Search size={18} strokeWidth={2.4} />
            </div>
            <strong className="rank-title">Top Rankings on Google</strong>
            <div className="rank-stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>
          </div>

          <div className="hero-float float-global" aria-hidden="true">
            <div className="global-head">
              <Globe size={15} className="blue" />
              <span>Global Growth Worldwide</span>
              <ArrowUpRight size={12} className="green-arrow" />
            </div>
            <svg viewBox="0 0 120 48" className="mini-map">
              <path
                d="M12 16c6-5 17-6 23-2 3 2 2 8-2 11-5 4-4 10-8 14-4-3-7-8-9-13-3-3-6-6-4-10zm38-4c9-5 24-6 33-1 7 4 14 2 18 7 3 4-2 11-8 11-5 0-9-4-13-2-5 2-4 11-10 14-6 3-11-3-14-8-3-5-10-4-11-10-1-5 1-8 5-11zm39 22c5-2 12 0 15 4 3 4-1 8-6 8-6 0-11-2-12-6-1-3 1-5 3-6z"
                fill="#4f7df3"
                opacity="0.85"
              />
            </svg>
          </div>

          <div className="hero-float float-megaphone" aria-hidden="true">
            <Megaphone size={28} strokeWidth={2.1} />
          </div>

          <div className="hero-orb" aria-hidden="true" />
        </div>
      </div>

      <div className="hero-strip-band">
        <div className="container">
          <ul className="hero-strip" aria-label="Core agency strengths">
            {STRIP_ITEMS.map(({ icon: Icon, title, sub }) => (
              <li key={title} className="hero-strip-item">
                <span className="strip-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2.1} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <span>{sub}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
