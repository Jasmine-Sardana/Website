import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { PhoneIcon, MailIcon, CalendarIcon } from "./Icons";
import ysaLogo from "../assets/ysa-logo.png";
import "./Navbar.css";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className={`navbar-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="navbar-container">
          <Link
            to="/"
            className="navbar-brand"
            onClick={closeMenu}
            aria-label="YSA Chartered Accountants Homepage"
          >
            <img
              src={ysaLogo}
              alt="YSA & Associates logo"
              className="logo-img"
              width="46"
              height="46"
            />
            <div className="brand-text">
              <span className="brand-name">Yash Sardana &amp; Associates</span>
              <span className="brand-tagline">Cost Accountant</span>
            </div>
          </Link>

          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-pill-group">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      isActive ? "nav-pill-link active" : "nav-pill-link"
                    }
                    end={link.path === "/"}
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar-cta-wrap">
            <NavLink
              to="/book-consultation"
              className={({ isActive }) =>
                isActive ? "btn-consultation active" : "btn-consultation"
              }
            >
              <CalendarIcon size={15} />
              <span>Book Consultation</span>
            </NavLink>
          </div>

          <button
            type="button"
            className={`mobile-toggle ${isMenuOpen ? "is-open" : ""}`}
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            <span className="hamburger-box" aria-hidden="true">
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </span>
          </button>
        </div>
      </header>

      <div
        className={`mobile-backdrop ${isMenuOpen ? "visible" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${isMenuOpen ? "open" : ""}`}
        aria-label="Mobile Navigation"
        aria-hidden={!isMenuOpen}
      >
        <div className="mobile-drawer-header">
          <Link to="/" className="navbar-brand" onClick={closeMenu}>
            <img
              src={ysaLogo}
              alt="YSA & Associates logo"
              className="logo-img"
              width="42"
              height="42"
            />
            <div className="brand-text">
              <span className="brand-name">Yash Sardana &amp; Associates</span>
              <span className="brand-tagline">Cost Accountant</span>
            </div>
          </Link>
          <button
            type="button"
            className="mobile-close-btn"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            &times;
          </button>
        </div>

        <nav className="mobile-nav-body" aria-label="Mobile Links">
          <ul className="mobile-nav-links">
            {navLinks.map((link) => (
              <li key={link.path} className="mobile-nav-item">
                <NavLink
                  to={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    isActive ? "mobile-nav-link active" : "mobile-nav-link"
                  }
                  end={link.path === "/"}
                >
                  <span>{link.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mobile-contact">
            <a href="tel:+919876543210" className="nav-phone-mobile">
              <PhoneIcon size={16} />
              <span>+91 9818783388</span>
            </a>
            <a href="mailto:itrysa@gmail.com" className="nav-phone-mobile">
              <MailIcon size={16} />
              <span>itrysa@gmail.com</span>
            </a>
          </div>
        </nav>

        <div className="mobile-drawer-footer">
          <NavLink
            to="/book-consultation"
            className="btn-consultation"
            onClick={closeMenu}
          >
            <CalendarIcon size={15} />
            <span>Book Consultation</span>
          </NavLink>
          <p className="mobile-drawer-contact">Mon – Sat, 10:00 AM – 6:00 PM</p>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
