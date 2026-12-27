import Link from "next/link";
import Logo from "./Logo";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="container">
      <div className="footer footer-expanded">
        <div className="f-brand">
          <Logo light />
          <p>{SITE.tagline}</p>
          <p className="f-address">{SITE.fullAddress}</p>
          <p className="f-email">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
          <p className="f-email">
            <a href={SITE.phoneHref}>{SITE.phone}</a>
          </p>
        </div>

        <div className="f-cols">
          <div className="f-col">
            <h4>SEO &amp; Services</h4>
            <ul>
              <li><Link href="/services/seo">Search Engine Optimization</Link></li>
              <li><Link href="/services/technical-seo">Technical SEO</Link></li>
              <li><Link href="/services/local-seo">Local SEO</Link></li>
              <li><Link href="/services/ecommerce-seo">Ecommerce SEO</Link></li>
              <li><Link href="/services/international-seo">International SEO</Link></li>
              <li><Link href="/services/google-ads">Google Ads Management</Link></li>
              <li><Link href="/services/website-development">Website Development</Link></li>
            </ul>
          </div>

          <div className="f-col">
            <h4>Markets</h4>
            <ul>
              <li><Link href="/india">India</Link></li>
              <li><Link href="/locations/indore">Indore (HQ)</Link></li>
              <li><Link href="/usa">United States</Link></li>
              <li><Link href="/uk">United Kingdom</Link></li>
              <li><Link href="/uae">Dubai &amp; UAE</Link></li>
              <li><Link href="/canada">Canada</Link></li>
              <li><Link href="/australia">Australia</Link></li>
            </ul>
          </div>

          <div className="f-col">
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/industries">Industries</Link></li>
              <li><Link href="/case-studies">Case Studies</Link></li>
              <li><Link href="/portfolio">Portfolio</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <div className="footer-legal">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
