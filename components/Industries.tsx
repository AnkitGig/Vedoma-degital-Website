import Link from "next/link";
import { Briefcase, Building2, Cpu, HeartPulse, Rocket, ShoppingBag } from "lucide-react";

const LIST = [
  { t: "Small Business", href: "/industries/small-business", i: Briefcase },
  { t: "Ecommerce", href: "/industries/ecommerce", i: ShoppingBag },
  { t: "SaaS", href: "/industries/saas", i: Cpu },
  { t: "Startups", href: "/industries/startups", i: Rocket },
  { t: "Real Estate", href: "/industries/real-estate", i: Building2 },
  { t: "Healthcare", href: "/industries/healthcare", i: HeartPulse },
];

export default function Industries() {
  return (
    <section id="industries" className="section industries" aria-labelledby="ind-title">
      <div className="container center">
        <p className="eyebrow">Industries we serve</p>
        <h2 id="ind-title" className="h2 h2-md">
          Built around your <span className="blue">industry.</span>
        </h2>
        <ul className="chips">
          {LIST.map(({ t, href, i: Icon }) => (
            <li key={t}>
              <Link href={href} className="chip">
                <Icon size={20} color="#2330f5" aria-hidden="true" />
                {t}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
