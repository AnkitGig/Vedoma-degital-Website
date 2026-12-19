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
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="f-meta">
          <p>Indore, Madhya Pradesh, India</p>
          <p>© {new Date().getFullYear()} VEDOMA DIGITAL. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
