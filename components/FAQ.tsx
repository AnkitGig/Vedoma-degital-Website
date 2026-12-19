import { Plus } from "lucide-react";
import { FAQS } from "@/lib/site";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function FAQ() {
  return (
    <section id="faqs" className="section faq" aria-labelledby="faq-title">
      <div className="container faq-wrap">
        <div className="center">
          <p className="eyebrow">FAQs</p>
          <h2 id="faq-title" className="h2 h2-md">
            Questions, <span className="blue">answered.</span>
          </h2>
        </div>

        <div className="faq-list">
          {FAQS.map((item) => (
            <details key={item.q} className="faq-item">
              <summary className="faq-q">
                <span>{item.q}</span>
                <span className="faq-icon" aria-hidden="true">
                  <Plus size={18} />
                </span>
              </summary>
              <p className="faq-a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  );
}
