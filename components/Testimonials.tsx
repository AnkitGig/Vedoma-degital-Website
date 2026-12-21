import Link from "next/link";
import { ArrowUpRight, MessageSquareQuote } from "lucide-react";

const STANDARDS = [
  {
    label: "Direct Specialist Access",
    quote: "Every client works directly with the strategists and developers executing their SEO, ads, and website—never handed off to junior account layers.",
    context: "Client Partnership Standard",
  },
  {
    label: "Verified Testimonials Policy",
    quote: "We only publish client testimonials and named results after written client approval. Ask us during your discovery call for relevant project walkthroughs.",
    context: "Transparency Commitment",
  },
  {
    label: "Audit-First Onboarding",
    quote: "Before recommending any monthly retainer, we review your live website, Search Console opportunities, and conversion path in a complimentary SEO audit.",
    context: "Free SEO Audit",
  },
];

export default function Testimonials() {
  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="eyebrow">Client Trust</p>
            <h2 id="testimonials-title" className="h2 h2-md">
              Built on <span className="blue">honest</span> partnerships.
            </h2>
          </div>
          <Link href="/contact" className="project-link">
            Request a Free SEO Audit <ArrowUpRight size={15} />
          </Link>
        </div>

        <ul className="testimonial-grid">
          {STANDARDS.map((item) => (
            <li key={item.label} className="testimonial-card">
              <MessageSquareQuote size={24} className="blue" aria-hidden="true" />
              <h3>{item.label}</h3>
              <p>{item.quote}</p>
              <span className="testimonial-meta">{item.context}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
