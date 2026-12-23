
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <span className="footer-mark">B</span>
            <span>
              <strong>BUILDER</strong>
              <small>EXHIBITIONS</small>
            </span>
          </a>

          <p>
            Explore creative exhibition spaces and
            discover design concepts for your business.
          </p>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#industries">Industries</a>
          <a href="#works">Our Works</a>
        </div>

        <div className="footer-links">
          <h4>Get Started</h4>
          <a href="/design/pharma-pavilion">Explore Designs</a>
          <a href="/quote">Quote Cart</a>
          <a href="#contact">
            Contact Us <ArrowUpRight size={14} />
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Builder Exhibitions 2.0</p>
        <p>Designed to Create Experiences.</p>
      </div>
    </footer>
  );
}
