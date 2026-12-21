"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PRICING_CURRENCIES, PRICING_PLANS, type CurrencyCode } from "@/lib/site";

export default function Pricing() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  return (
    <section id="pricing" className="section pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="eyebrow">Transparent Retainers</p>
            <h2 id="pricing-title" className="h2 h2-md">
              Flexible plans for <span className="blue">India &amp; global</span> teams.
            </h2>
          </div>
          <div className="currency-tabs" role="group" aria-label="Select pricing currency">
            {PRICING_CURRENCIES.map((c) => (
              <button
                key={c.code}
                type="button"
                className={`currency-btn ${currency === c.code ? "is-active" : ""}`}
                onClick={() => setCurrency(c.code)}
                aria-pressed={currency === c.code}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="pricing-grid">
          {PRICING_PLANS.map((plan) => (
            <li key={plan.id} className="pricing-card">
              <span className="gallery-tag">{plan.badge}</span>
              <h3>{plan.name}</h3>
              <p className="pricing-range">{plan.ranges[currency]}</p>
              <p className="pricing-summary">{plan.summary}</p>
              <ul className="pricing-list">
                {plan.includes.map((item) => (
                  <li key={item}>
                    <Check size={15} className="blue" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn btn-blue pricing-cta">
                Request custom proposal <ArrowUpRight size={14} />
              </Link>
            </li>
          ))}
        </ul>

        <p className="pricing-note">
          Note: Displayed ranges are proposed starting retainers for planning purposes and are confirmed per project scope. Paid media ad spend (Google/Meta), applicable taxes (such as GST), and third-party software or hosting fees are billed separately.
        </p>
      </div>
    </section>
  );
}
