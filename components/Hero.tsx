import Image from "next/image";
import { ArrowDown, ArrowUpRight, Heart, Sparkle } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="pill-label">
            <span className="dot" /> Digital marketing agency · Indore, India
          </p>

          <h1 id="hero-title">
            Where vision
            <br />
            becomes
            <br />
            <span className="blue underline-wrap">
              visible.
              <svg viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 12 C 50 2, 120 2, 218 8" fill="none" stroke="#2330f5" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="hero-sub">
            We help ambitious businesses build stronger digital identities, connect with the right audiences and turn
            online attention into meaningful growth.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-blue">
              Start a conversation <ArrowUpRight size={14} />
            </a>
            <a href="#services" className="ghost-link">
              <span className="circle"><ArrowDown size={16} /></span> Our services
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="blob" aria-hidden="true" />
          <Image
            src="/images/hero.webp"
            alt="Smiling woman wearing headphones and a blue jacket"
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
            <Image src="/images/shoe.webp" alt="Orange sneaker" width={220} height={220} />
          </div>
        </div>
      </div>
    </section>
  );
}
