import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from "../components/Icons";

const contactItems = [
  {
    Icon: PhoneIcon,
    title: "Call Us",
    text: "+91 9818783388",
    href: "tel:+919818783388",
  },
  {
    Icon: MailIcon,
    title: "Email Us",
    text: "itrysa@gmail.com",
    href: "mailto:itrysa@gmail.com",
  },
  {
    Icon: MapPinIcon,
    title: "Visit Us",
    text: "G-17, H-6 Aggarwal Tower, Netaji Subhash Place, Delhi-110034, India",
    href: null,
  },
  {
    Icon: ClockIcon,
    title: "Business Hours",
    text: "Mon - Sat, 10:00 AM - 6:00 PM",
    href: null,
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.message.trim()) newErrors.message = "Please enter your message";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      <PageHero
        breadcrumb="Contact"
        tag="Get In Touch"
        title="Contact YSA"
        accent="Cost Accountant"
        subtitle="Have questions about audit requirements, taxation, or financial planning? Reach out to our dedicated advisory team."
        showLogo
      />

      <section className="section">
        <div className="container">
          {submitted ? (
            <Reveal>
              <div className="card-elevated success-card">
                <div className="success-icon-wrap">
                  <CheckCircleIcon size={28} />
                </div>
                <h2 className="section-title" style={{ fontSize: "1.9rem" }}>
                  Message Sent Successfully
                </h2>
                <p className="section-subtitle">
                  Thank you for reaching out to YSA Chartered Accountants. Our
                  team will review your inquiry and get back to you within 24
                  hours.
                </p>
                <div className="success-summary">
                  <div>
                    <strong>Name:</strong> {formData.name}
                  </div>
                  <div>
                    <strong>Email:</strong> {formData.email}
                  </div>
                  {formData.service && (
                    <div>
                      <strong>Service:</strong> {formData.service}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn btn-primary"
                >
                  Send Another Message
                </button>
              </div>
            </Reveal>
          ) : (
            <div className="contact-grid">
              {/* Contact Info */}
              <Reveal>
                <div className="contact-info">
                  {contactItems.map((item) => {
                    const IconComponent = item.Icon;
                    const content = (
                      <>
                        <div className="contact-item-icon">
                          <IconComponent size={20} />
                        </div>
                        <div>
                          <p className="contact-item-title">{item.title}</p>
                          <p className="contact-item-text">{item.text}</p>
                        </div>
                      </>
                    );

                    return item.href ? (
                      <a key={item.title} href={item.href} className="contact-item">
                        {content}
                      </a>
                    ) : (
                      <div key={item.title} className="contact-item">
                        {content}
                      </div>
                    );
                  })}
                </div>
              </Reveal>

              {/* Contact Form */}
              <Reveal delay={80}>
                <div className="card-elevated">
                  <h2
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.65rem",
                      marginBottom: "0.45rem",
                    }}
                  >
                    Send Us a{" "}
                    <span className="heading-accent">Message</span>
                  </h2>
                  <p
                    style={{
                      fontSize: "0.95rem",
                      marginBottom: "1.5rem",
                      color: "var(--color-body)",
                    }}
                  >
                    Share your details and our team will respond promptly.
                  </p>

                  <form onSubmit={handleSubmit} className="form" noValidate>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="contact-name">
                          Full Name <span className="form-required">*</span>
                        </label>
                        <input
                          type="text"
                          id="contact-name"
                          name="name"
                          className={`form-input ${errors.name ? "error" : ""}`}
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Enter your full name"
                        />
                        {errors.name && (
                          <p className="form-error">{errors.name}</p>
                        )}
                      </div>

                      <div className="form-group">
                        <label className="form-label" htmlFor="contact-email">
                          Email Address <span className="form-required">*</span>
                        </label>
                        <input
                          type="email"
                          id="contact-email"
                          name="email"
                          className={`form-input ${errors.email ? "error" : ""}`}
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="Enter your email address"
                        />
                        {errors.email && (
                          <p className="form-error">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="contact-phone">
                          Phone Number <span className="form-required">*</span>
                        </label>
                        <input
                          type="tel"
                          id="contact-phone"
                          name="phone"
                          className={`form-input ${errors.phone ? "error" : ""}`}
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="Enter your phone number"
                        />
                        {errors.phone && (
                          <p className="form-error">{errors.phone}</p>
                        )}
                      </div>

                      <div className="form-group">
                        <label className="form-label" htmlFor="contact-service">
                          Service of Interest
                        </label>
                        <select
                          id="contact-service"
                          name="service"
                          className="form-select"
                          value={formData.service}
                          onChange={handleChange}
                        >
                          <option value="">Select a service</option>
                          <option value="Tax Planning & Advisory">
                            Tax Planning &amp; Advisory
                          </option>
                          <option value="GST Services">GST Services</option>
                          <option value="Audit & Assurance">
                            Audit &amp; Assurance
                          </option>
                          <option value="Business Setup & Registration">
                            Business Setup &amp; Registration
                          </option>
                          <option value="Accounting & Bookkeeping">
                            Accounting &amp; Bookkeeping
                          </option>
                          <option value="Financial Advisory">
                            Financial Advisory
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-message">
                        Message <span className="form-required">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        className={`form-textarea ${errors.message ? "error" : ""}`}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="How can we help you?"
                      />
                      {errors.message && (
                        <p className="form-error">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={submitting}
                      style={{ width: "100%" }}
                    >
                      <span>
                        {submitting ? "Sending Message..." : "Send Message"}
                      </span>
                      {!submitting && <ArrowRightIcon size={16} />}
                    </button>
                  </form>
                </div>
              </Reveal>
            </div>
          )}
        </div>
      </section>

      {/* Maroon CTA Band */}
      <section className="cta-band-wrap">
        <div className="container">
          <div className="cta-maroon">
            <span className="cta-eyebrow">Direct Appointment</span>
            <h2 className="cta-title">
              Prefer a Scheduled Video or Office Session?
            </h2>
            <p className="cta-description">
              Select a preferred date directly to reserve a consultation slot
              with one of our Chartered Accountants.
            </p>
            <div className="cta-actions">
              <Link to="/book-consultation" className="btn btn-white">
                <span>Book a Consultation</span>
                <ArrowRightIcon size={16} />
              </Link>
              <Link to="/services" className="btn btn-outline-light">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
