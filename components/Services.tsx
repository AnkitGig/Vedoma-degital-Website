import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/site";
import { icons } from "./ServiceIcons";

const ICON_MAP: Record<string, string> = {
  seo: "seo-local-seo",
  "google-ads": "paid-advertising",
  "social-media-marketing": "social-media-marketing",
  "website-development": "website-development",
  "content-marketing": "content-creatives",
  "influencer-marketing": "influencer-marketing",
};

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 id="services-title" className="h2">
              Digital, with <span className="blue">direction.</span>
            </h2>
          </div>
          <Link href="/services" className="project-link">
            View all SEO &amp; marketing services <ArrowUpRight size={15} />
          </Link>
        </div>

        <ul className="service-grid">
          {SERVICES.map((s) => (
            <li key={s.id} id={s.id} className={`service-card tone-${s.tone}`}>
              <Link href={`/services/${s.id}`} aria-label={`Learn more about ${s.title}`}>
                <span className="arrow-btn">
                  <ArrowUpRight size={16} />
                </span>
                <div className="service-art">{icons[ICON_MAP[s.id] || s.id]}</div>
                <h3>{s.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
