"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";

const SERVICES = [
  "Social Media Marketing",
  "Paid Advertising",
  "SEO & Local SEO",
  "Website Development",
  "Content & Creatives",
  "Influencer Marketing",
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="pill-label contact-pill">
            <span className="dot" /> Free 15-min discovery call
          </p>
          <h2 id="contact-title">
            Let&apos;s talk
            <br />
            about
            <br />
            <span className="blue">growth.</span>
          </h2>
          <p className="contact-sub">Tell us what you&apos;re building and we&apos;ll map out a practical plan.</p>
          <svg className="loop" viewBox="0 0 190 80" aria-hidden="true">
            <path
              d="M6 40 C 30 70, 70 70, 80 50 C 90 28, 55 22, 55 44 C 55 66, 120 70, 182 30 M182 30 l-14 -2 M182 30 l-6 12"
              fill="none"
              stroke="#2330f5"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <ul className="contact-meta">
            <li>
              <span className="contact-meta-icon"><Mail size={15} /></span>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <span className="contact-meta-icon"><MapPin size={15} /></span>
              <span>{SITE.fullAddress}</span>
            </li>
            <li>
              <span className="contact-meta-icon"><Clock size={15} /></span>
              <span>Replies within 24 hours</span>
            </li>
          </ul>
        </div>

        <form className="form-card" onSubmit={onSubmit} noValidate>
          <div className="form-head full">
            <h3>Send us a brief</h3>
            <p>Fill in your details and we&apos;ll get right back to you.</p>
          </div>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" placeholder="Your name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="Your email" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" type="tel" placeholder="Your phone number" autoComplete="tel" />
          </div>
          <div className="field">
            <label htmlFor="service">Select a service</label>
            <select id="service" name="service" defaultValue="">
              <option value="" disabled>Choose a service</option>
              {SERVICES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={3} placeholder="Tell us about your project, goals or requirements..." required />
          </div>

          {/* honeypot */}
          <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

          <button className="btn btn-blue full send" type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Sending…" : <>Send enquiry <ArrowUpRight size={14} /></>}
          </button>

          <p className="form-msg full" role="status" aria-live="polite">
            {status === "ok" && "Thanks! We've received your enquiry and will reply soon."}
            {status === "error" && <span className="err">{error}</span>}
          </p>
        </form>
      </div>
    </section>
  );
}
