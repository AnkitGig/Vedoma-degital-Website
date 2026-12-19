import Image from "next/image";
import { Check } from "lucide-react";

const POINTS = ["Think clearly", "Create with purpose", "Work transparently", "Improve continuously"];

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-img">
          <Image
            src="/images/team.webp"
            alt="VEDOMA DIGITAL team collaborating on a laptop in the Indore office"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>

        <div>
          <p className="eyebrow">About Vedoma</p>
          <h2 id="about-title" className="h2 h2-md">
            Good marketing starts with <span className="blue">clarity.</span>
          </h2>
          <p className="about-text">
            VEDOMA DIGITAL is an Indore-based digital marketing agency focused on thoughtful strategy, strong creative
            and practical execution.
          </p>
          <ul className="checks">
            {POINTS.map((p) => (
              <li key={p}>
                <span className="check"><Check size={14} strokeWidth={3} /></span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
