import { useState } from "react";
import { Link } from "react-router-dom";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  LinkedInIcon,
  CheckCircleIcon,
} from "./Icons";
import ysaLogo from "../assets/ysa-logo.png";
import "./Footer.css";

const serviceLinks = [
  { label: "Tax Planning & Advisory", to: "/services" },
  { label: "GST Registration & Filing", to: "/services" },
  { label: "Audit & Assurance", to: "/services" },
  { label: "Business Incorporation", to: "/services" },
  { label: "Accounting & Bookkeeping", to: "/services" },
  { label: "Financial Advisory", to: "/services" },
];

function Footer() {
  const currentYear = new Date().getFullYear();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img
                src={ysaLogo}
                alt="YSA & Associates logo"
                className="logo-img-footer"
                width="48"
                height="48"
              />
              <div className="footer-brand-text">
                <span className="footer-brand-name">Yash Sardana &amp; Associates</span>
                <span className="footer-tagline">Cost Accountant</span>
              </div>
            </Link>
            <p>
              Providing expert tax, GST, audit, and financial advisory services
              with precision, integrity, and trust. Member practice regulated by
              the Institute of Chartered Accountants of India (ICAI).
            </p>
            <div className="footer-social">
              <a
                href="https://www.linkedin.com/company/yash-sardana-and-associates/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YSA Chartered Accountants on LinkedIn"
                className="footer-social-link"
              >
                <LinkedInIcon size={17} />
              </a>
              <a
                href="mailto:itrysa@gmail.com"
                aria-label="Email YSA"
                className="footer-social-link"
              >
                <MailIcon size={17} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/book-consultation">Book Consultation</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h3>Services</h3>
            <ul>
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h3>Contact Us</h3>
            <ul className="footer-contact">
              <li>
                <a href="tel:+919818783388" className="footer-contact-row">
                  <PhoneIcon size={16} />
                  <span>+91 9818783388</span>
                </a>
              </li>
              <li>
                <a href="mailto:contact@ysaca.com" className="footer-contact-row">
                  <MailIcon size={16} />
                  <span>itrysa@gmail.com</span>
                </a>
              </li>
              <li className="footer-contact-row">
                <MapPinIcon size={16} />
                <span>Netaji Subhash Place, Delhi-110034, India</span>
              </li>
              <li className="footer-contact-row">
                <ClockIcon size={16} />
                <span>Mon – Sat, 10:00 AM – 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Bar */}
        <div className="footer-newsletter">
          <div className="footer-newsletter-info">
            <h3>Stay Updated</h3>
            <p>
              Subscribe for tax updates and financial insights.
            </p>
          </div>
          {subscribed ? (
            <div className="footer-newsletter-success" role="status">
              <CheckCircleIcon size={18} />
              <span>Subscribed! You will receive our next regulatory update.</span>
            </div>
          ) : (
            <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
              <label htmlFor="footer-email" className="sr-only">
                Email address for tax updates
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Enter your email"
                className="footer-newsletter-input"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary footer-newsletter-btn">
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* Bottom Legal & ICAI Disclaimer */}
        <div className="footer-bottom">
          <div>
            <p className="footer-copyright">
              &copy; {currentYear} Yash Sardana &amp; Associates. 
              All rights reserved.
            </p>
            <p className="footer-disclaimer">
              Disclaimer: The information provided on this website is solely for
              general informational purposes and does not constitute a client
              relationship or formal professional advice under ICAI guidelines.
            </p>
          </div>
          <div className="footer-bottom-links">
            <Link to="/services">Services</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
