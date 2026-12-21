"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MessageSquarePlus, X } from "lucide-react";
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

export default function QuickEnquiryFab() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState("");
  const [openedAt, setOpenedAt] = useState(() => Date.now());

  useEffect(() => {
    if (!open) return;
    setOpenedAt(Date.now());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...raw, enquiryType: "Quick Enquiry", loadedAt: openedAt }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");

      if (typeof window !== "undefined") {
        window.dataLayer?.push({
          event: "generate_lead",
          lead_type: "Quick Enquiry",
          service: raw.service,
          country: raw.country,
        });
        window.gtag?.("event", "generate_lead", {
          event_category: "enquiry",
          event_label: String(raw.service || "Quick Enquiry"),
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
    <>
      <button
        type="button"
        className="fab-enquiry"
        aria-label="Open quick enquiry form"
        onClick={() => {
          setStatus("idle");
          setError("");
          setOpen(true);
        }}
      >
        <MessageSquarePlus size={19} aria-hidden="true" />
        <span className="fab-label">Quick Enquiry</span>
      </button>

      {open ? (
        <div
          className="enquiry-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-enquiry-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="enquiry-modal">
            <div className="enquiry-modal-head">
              <div>
                <p className="eyebrow" style={{ marginBottom: "4px" }}>
                  Free SEO Audit &amp; Quote
                </p>
                <h2 id="quick-enquiry-title">Send a quick enquiry</h2>
              </div>
              <button
                type="button"
                className="enquiry-modal-close"
                aria-label="Close enquiry form"
                onClick={() => setOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form className="enquiry-modal-form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="qe-name">Full Name *</label>
                <input id="qe-name" name="name" placeholder="Your name" required />
              </div>
              <div className="field">
                <label htmlFor="qe-email">Business Email *</label>
                <input id="qe-email" name="email" type="email" placeholder="you@company.com" required />
              </div>
              <div className="field">
                <label htmlFor="qe-country">Country *</label>
                <select id="qe-country" name="country" defaultValue="India" required>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="qe-service">Service *</label>
                <select id="qe-service" name="service" defaultValue="" required>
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
                <label htmlFor="qe-website">Website URL (optional)</label>
                <input id="qe-website" name="website" type="url" placeholder="https://yourwebsite.com" />
              </div>
              <div className="field full">
                <label htmlFor="qe-message">Project Details *</label>
                <textarea
                  id="qe-message"
                  name="message"
                  rows={3}
                  placeholder="Briefly tell us what you need help with..."
                  required
                />
              </div>

              <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

              <button type="submit" className="btn btn-blue full send" disabled={status === "loading"}>
                {status === "loading" ? (
                  "Sending…"
                ) : (
                  <>
                    Submit Enquiry <ArrowUpRight size={14} />
                  </>
                )}
              </button>

              <p className="form-msg full" role="status" aria-live="polite">
                {status === "ok" && `Thanks! We received your enquiry and will reply from ${SITE.email}.`}
                {status === "error" && <span className="err">{error}</span>}
              </p>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
