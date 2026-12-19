import { Utensils, Flower2, Home, ShoppingBag, GraduationCap, CirclePlus, Users } from "lucide-react";

const LIST = [
  { t: "Food & Hospitality", i: Utensils },
  { t: "Beauty & Wellness", i: Flower2 },
  { t: "Real Estate", i: Home },
  { t: "Retail & Fashion", i: ShoppingBag },
  { t: "Education", i: GraduationCap },
  { t: "Healthcare", i: CirclePlus },
  { t: "Professional Services", i: Users },
];

export default function Industries() {
  return (
    <section id="industries" className="section industries" aria-labelledby="ind-title">
      <div className="container center">
        <p className="eyebrow">Industries we work with</p>
        <h2 id="ind-title" className="h2 h2-md">
          Built around your <span className="blue">industry.</span>
        </h2>
        <ul className="chips">
          {LIST.map(({ t, i: Icon }) => (
            <li key={t} className="chip">
              <Icon size={20} color="#2330f5" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
