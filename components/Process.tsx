const STEPS = [
  { n: "01", t: "Discover", d: "Understand your business, goals and audience." },
  { n: "02", t: "Strategize", d: "Build a focused, practical plan for growth." },
  { n: "03", t: "Execute", d: "Bring the strategy to life with great creative and campaigns." },
  { n: "04", t: "Optimize", d: "Track, learn and keep improving for better results." },
];

export default function Process() {
  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <div className="container">
        <p className="eyebrow light">Our process</p>
        <h2 id="process-title" className="h2 h2-md white">From first brief to better results.</h2>

        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.n}>
              <span className="step-num">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
