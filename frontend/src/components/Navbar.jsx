import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { PhoneIcon, MailIcon, CalendarIcon } from "./Icons";
import "./Navbar.css";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "How We Work", path: "/how-we-work" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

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
            <div className="logo-circle" aria-hidden="true">
              <span>YSA</span>
            </div>
            <div className="brand-text">
              <span className="brand-name">
                YSA <span className="brand-accent">&amp; Associates</span>
              </span>
              <span className="brand-tagline">Chartered Accountants</span>
            </div>
          </Link>

          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-links-list">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      isActive ? "nav-item-link active" : "nav-item-link"
                    }
                    end={link.path === "/"}
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>

            <NavLink
              to="/book-consultation"
              className={({ isActive }) =>
                isActive ? "btn-consultation active" : "btn-consultation"
              }
            >
              <CalendarIcon size={15} />
              <span>Book Consultation</span>
            </NavLink>
          </nav>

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
            <div className="logo-circle" aria-hidden="true">
              <span>YSA</span>
            </div>
            <div className="brand-text">
              <span className="brand-name">YSA</span>
              <span className="brand-tagline">Chartered Accountants</span>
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
              <span>+91 98765 43210</span>
            </a>
            <a href="mailto:contact@ysaca.com" className="nav-phone-mobile">
              <MailIcon size={16} />
              <span>contact@ysaca.com</span>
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
          <p className="mobile-drawer-contact">Mon – Sat, 10:00 AM – 7:00 PM</p>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
