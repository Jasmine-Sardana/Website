import { useState } from "react";
import { Link } from "react-router-dom";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  LinkedInIcon,
  XSocialIcon,
  CheckCircleIcon,
} from "./Icons";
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
              <div className="logo-circle" aria-hidden="true">
                <span>YSA</span>
              </div>
              <div className="footer-brand-text">
                <span className="footer-brand-name">YSA &amp; Associates</span>
                <span className="footer-tagline">Chartered Accountants</span>
              </div>
            </Link>
            <p>
              Providing strategic taxation, GST compliance, statutory audit,
              and corporate advisory services with precision, regulatory rigor,
              and enduring client trust.
            </p>
            <div className="footer-social">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YSA Chartered Accountants on LinkedIn"
                className="footer-social-link"
              >
                <LinkedInIcon size={17} />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YSA Chartered Accountants on X"
                className="footer-social-link"
              >
                <XSocialIcon size={15} />
              </a>
              <a
                href="mailto:contact@ysaca.com"
                aria-label="Email YSA Chartered Accountants"
                className="footer-social-link"
              >
                <MailIcon size={17} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h3>Practice</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Firm</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/how-we-work">How We Work</Link></li>
              <li><Link to="/book-consultation">Book Consultation</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h3>Expertise</h3>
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
            <h3>Head Office</h3>
            <ul className="footer-contact">
              <li>
                <a href="tel:+919876543210" className="footer-contact-row">
                  <PhoneIcon size={16} />
                  <span>+91 98765 43210</span>
                </a>
              </li>
              <li>
                <a href="mailto:contact@ysaca.com" className="footer-contact-row">
                  <MailIcon size={16} />
                  <span>contact@ysaca.com</span>
                </a>
              </li>
              <li className="footer-contact-row">
                <MapPinIcon size={16} />
                <span>Knowledge Park IV, Greater Noida, UP 201310</span>
              </li>
              <li className="footer-contact-row">
                <ClockIcon size={16} />
                <span>Mon – Sat, 10:00 AM – 7:00 PM IST</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Bar */}
        <div className="footer-newsletter">
          <div className="footer-newsletter-info">
            <h3>Regulatory &amp; Tax Briefings</h3>
            <p>
              Receive curated circulars on Direct Tax, GST amendments, and MCA
              compliance deadlines.
            </p>
          </div>
          {subscribed ? (
            <div className="footer-newsletter-success" role="status">
              <CheckCircleIcon size={18} />
              <span>Subscribed! You will receive our next regulatory briefing.</span>
            </div>
          ) : (
            <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
              <label htmlFor="footer-email" className="sr-only">
                Email address for tax updates
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Enter your work email"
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

        {/* Bottom Legal Bar */}
        <div className="footer-bottom">
          <p>
            &copy; {currentYear} YSA &amp; Associates, Chartered Accountants. All
            rights reserved.
          </p>
          <div className="footer-bottom-links">
            <Link to="/services">Practice Areas</Link>
            <Link to="/how-we-work">Engagement Process</Link>
            <Link to="/contact">Client Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
