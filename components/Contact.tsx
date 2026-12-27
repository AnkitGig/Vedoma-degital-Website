"use client";

import { useState } from "react";
import { ArrowUpRight, Calendar, Clock, Mail, MapPin, Phone, Search } from "lucide-react";
import { SITE } from "@/lib/site";

const SERVICES = [
  "Search Engine Optimization (SEO)",
  "Technical SEO",
  "Local SEO",
  "Ecommerce SEO",
  "International SEO",
  "Google Ads Management",
  "Social Media Marketing",
  "Website Development",
  "Content Marketing",
  "Influencer Marketing",
];

const COUNTRIES = ["India", "United States", "United Kingdom", "United Arab Emirates", "Canada", "Australia", "Other"];

const BUDGETS = [
  "₹15,000 – ₹30,000 / month (India)",
  "₹30,000 – ₹60,000+ / month (India)",
  "$500 – $1,250 / month (Global)",
  "$1,250 – $2,500 / month (Global)",
  "$2,500+ / month (Global)",
  "One-time Website / Audit Project",
];

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState("");
  const [enquiryType, setEnquiryType] = useState<"Free SEO Audit" | "Book a Consultation">("Free SEO Audit");
  const [loadedAt] = useState(() => Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());
    const payload = { ...raw, enquiryType, loadedAt };

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");

      if (typeof window !== "undefined") {
        window.dataLayer?.push({
          event: "generate_lead",
          lead_type: enquiryType,
          service: raw.service,
          country: raw.country,
        });
        window.gtag?.("event", "generate_lead", {
          event_category: "enquiry",
          event_label: String(raw.service || enquiryType),
        });
      }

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
            <span className="dot" /> Free SEO Audit &amp; 15-min Discovery Call
          </p>
          <h2 id="contact-title">
            Let&apos;s talk
            <br />
            about
            <br />
            <span className="blue">growth.</span>
          </h2>
          <p className="contact-sub">
            Share your website and goals. We&apos;ll review your search visibility and send back a practical action plan.
          </p>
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
              <span className="contact-meta-icon">
                <Mail size={15} />
              </span>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <span className="contact-meta-icon">
                <Phone size={15} />
              </span>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
            <li>
              <span className="contact-meta-icon">
                <MapPin size={15} />
              </span>
              <span>{SITE.fullAddress}</span>
            </li>
            <li>
              <span className="contact-meta-icon">
                <Clock size={15} />
              </span>
              <span>Replies within 24 business hours (IST &amp; global overlap)</span>
            </li>
          </ul>
        </div>

        <form className="form-card" onSubmit={onSubmit} noValidate>
          <div className="form-head full">
            <h3>Request a proposal or audit</h3>
            <p>Choose your focus below and fill in your project details.</p>
            <div className="intent-switch" role="group" aria-label="Enquiry type">
              <button
                type="button"
                className={`intent-btn ${enquiryType === "Free SEO Audit" ? "is-active" : ""}`}
                onClick={() => setEnquiryType("Free SEO Audit")}
              >
                <Search size={14} /> Free SEO Audit
              </button>
              <button
                type="button"
                className={`intent-btn ${enquiryType === "Book a Consultation" ? "is-active" : ""}`}
                onClick={() => setEnquiryType("Book a Consultation")}
              >
                <Calendar size={14} /> Book a Consultation
              </button>
            </div>
          </div>

          <div className="field">
            <label htmlFor="name">Full Name *</label>
            <input id="name" name="name" placeholder="Your full name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="email">Business Email *</label>
            <input id="email" name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="companyName">Company Name</label>
            <input id="companyName" name="companyName" placeholder="Your company or brand" autoComplete="organization" />
          </div>
          <div className="field">
            <label htmlFor="website">Website URL</label>
            <input id="website" name="website" type="url" placeholder="https://yourwebsite.com" autoComplete="url" />
          </div>
          <div className="field">
            <label htmlFor="country">Country *</label>
            <select id="country" name="country" defaultValue="India" required>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="service">Required Service *</label>
            <select id="service" name="service" defaultValue="" required>
              <option value="" disabled>
                Choose a service
              </option>
              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="budget">Monthly Budget</label>
            <select id="budget" name="budget" defaultValue="">
              <option value="" disabled>
                Select an estimated budget range
              </option>
              {BUDGETS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="message">Project Details *</label>
            <textarea
              id="message"
              name="message"
              rows={3}
              placeholder="Tell us about your target markets, current challenges, or goals..."
              required
            />
          </div>

          {/* honeypot */}
          <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

          <button className="btn btn-blue full send" type="submit" disabled={status === "loading"}>
            {status === "loading" ? (
              "Sending…"
            ) : (
              <>
                {enquiryType === "Free SEO Audit" ? "Get a Free SEO Audit" : "Book a Consultation"}{" "}
                <ArrowUpRight size={14} />
              </>
            )}
          </button>

          <p className="form-msg full" role="status" aria-live="polite">
            {status === "ok" &&
              `Thanks! Your ${enquiryType.toLowerCase()} request has been received. You can also email ${SITE.email} directly.`}
            {status === "error" && <span className="err">{error}</span>}
          </p>
        </form>
      </div>
    </section>
  );
}
