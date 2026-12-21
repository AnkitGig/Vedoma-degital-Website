import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

const POINTS = [
  "Search-intent SEO strategy",
  "Transparent monthly reporting",
  "India & global market readiness",
  "Conversion-first web execution",
];

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-img">
          <Image
            src="/images/team.webp"
            alt="VEDOMA DIGITAL team collaborating on global SEO and digital marketing strategy in Indore"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>

        <div>
          <p className="eyebrow">Trusted Agency Introduction</p>
          <h2 id="about-title" className="h2 h2-md">
            Good marketing starts with <span className="blue">clarity.</span>
          </h2>
          <p className="about-text">
            VEDOMA DIGITAL is an Indore-based digital marketing agency serving ambitious businesses across India, the
            USA, UK, UAE, Canada, and Australia. We combine technical SEO, high-intent paid media, and fast Next.js
            websites to turn organic attention into qualified business enquiries.
          </p>
          <ul className="checks">
            {POINTS.map((p) => (
              <li key={p}>
                <span className="check">
                  <Check size={14} strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div style={{ marginTop: "24px" }}>
            <Link href="/about" className="project-link">
              More about our agency <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
