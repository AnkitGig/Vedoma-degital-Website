import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import { MARKET_HUBS } from "@/lib/site";

const INDIAN_CITIES = [
  { name: "Indore (HQ)", href: "/locations/indore" },
  { name: "Bhopal", href: "/locations/bhopal" },
  { name: "Mumbai", href: "/locations/mumbai" },
  { name: "Delhi NCR", href: "/locations/delhi" },
  { name: "Bangalore", href: "/locations/bangalore" },
  { name: "Hyderabad", href: "/locations/hyderabad" },
  { name: "Pune", href: "/locations/pune" },
];

export default function MarketCoverage() {
  return (
    <section className="section markets" aria-labelledby="markets-title">
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="eyebrow">India &amp; Global Coverage</p>
            <h2 id="markets-title" className="h2 h2-md">
              Local roots in India. <span className="blue">Global execution.</span>
            </h2>
          </div>
          <p className="gallery-sub">
            Dedicated SEO and digital growth programs tailored to regional search behavior, currencies, and buyer expectations.
          </p>
        </div>

        <ul className="market-grid">
          {MARKET_HUBS.map((m) => (
            <li key={m.href} className="market-card">
              <Link href={m.href}>
                <div className="market-top">
                  <span className="market-code">{m.code}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </div>
                <h3>{m.name}</h3>
                <p>{m.note}</p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="city-strip">
          <div className="city-strip-label">
            <Globe size={16} aria-hidden="true" />
            <span>Indian City Hubs:</span>
          </div>
          <div className="city-links">
            {INDIAN_CITIES.map((city) => (
              <Link key={city.href} href={city.href} className="city-pill">
                {city.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
