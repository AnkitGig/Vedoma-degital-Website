import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="container">
      <div className="footer">
        <div className="f-brand">
          <Logo light />
          <p>Where vision becomes visible.</p>
        </div>
        <nav aria-label="Footer" className="f-nav">
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/process">Process</Link>
          <Link href="/industries">Industries</Link>
          <Link href="/faqs">FAQs</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="f-meta">
          <p>Indore, Madhya Pradesh, India</p>
          <p>© {new Date().getFullYear()} VEDOMA DIGITAL. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
