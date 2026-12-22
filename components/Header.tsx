"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" aria-label="VEDOMA DIGITAL – home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className={`nav ${open ? "is-open" : ""}`}>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact?intent=free-seo-audit" className="btn btn-grad nav-cta-mobile" onClick={() => setOpen(false)}>
            Free SEO Audit <ArrowRight size={15} />
          </Link>
        </nav>

        <Link href="/contact?intent=free-seo-audit" className="btn btn-grad header-cta">
          Free SEO Audit <ArrowRight size={15} />
        </Link>

        <button
          className="menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
