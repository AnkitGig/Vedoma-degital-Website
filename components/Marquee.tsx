import { Sparkle } from "lucide-react";

const ITEMS = ["Strategy first", "Creative thinking", "Digital growth", "Built for business"];

export default function Marquee() {
  const row = (hidden = false) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {ITEMS.map((t) => (
        <li key={t + hidden}>
          <span>{t}</span>
          <Sparkle size={22} fill="#fff" color="#fff" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee" role="region" aria-label="Our approach">
      <div className="marquee-track">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
