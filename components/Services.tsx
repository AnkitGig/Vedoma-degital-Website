import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/site";
import { icons } from "./ServiceIcons";

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <p className="eyebrow">What we do</p>
        <h2 id="services-title" className="h2">
          Digital, with <span className="blue">direction.</span>
        </h2>

        <ul className="service-grid">
          {SERVICES.map((s) => (
            <li key={s.id} id={s.id} className={`service-card tone-${s.tone}`}>
              <a href="#contact" aria-label={`Enquire about ${s.title}`}>
                <span className="arrow-btn"><ArrowUpRight size={16} /></span>
                <div className="service-art">{icons[s.id]}</div>
                <h3>{s.title}</h3>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
