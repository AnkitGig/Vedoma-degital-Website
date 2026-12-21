import { CheckCircle2, Globe2, LineChart, ShieldCheck, Zap } from "lucide-react";

const PILLARS = [
  {
    icon: LineChart,
    title: "Revenue-Aligned SEO",
    body: "We prioritize commercial-intent keywords, conversion architecture, and qualified enquiries over empty vanity traffic.",
  },
  {
    icon: Zap,
    title: "Modern Technical Execution",
    body: "From Next.js Core Web Vitals to clean structured data and canonical governance, we implement technical SEO properly.",
  },
  {
    icon: Globe2,
    title: "India Base, Global Reach",
    body: "Headquartered in Indore with dedicated market strategies for pan-India, USA, UK, UAE, Canada, and Australia.",
  },
  {
    icon: ShieldCheck,
    title: "Radical Transparency",
    body: "No fabricated rankings, no fake reviews, no black-hat link schemes—just clear reporting and direct specialist access.",
  },
];

export default function WhyChoose() {
  return (
    <section className="section why-choose" aria-labelledby="why-title">
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="eyebrow">Why Choose VEDOMA DIGITAL</p>
            <h2 id="why-title" className="h2 h2-md">
              Built for <span className="blue">measurable</span> organic growth.
            </h2>
          </div>
          <p className="gallery-sub">
            Senior strategy, clean engineering, and transparent communication designed to turn search visibility into recurring pipeline.
          </p>
        </div>

        <ul className="pillar-grid">
          {PILLARS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="pillar-card">
              <span className="pillar-icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
              <span className="pillar-check">
                <CheckCircle2 size={14} aria-hidden="true" /> Search &amp; Conversion Focused
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
