import { useState } from "react";
import PageHero from "../components/PageHero";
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
    title: "Call Advisory Desk",
    text: "+91 98765 43210",
    href: "tel:+919876543210",
  },
  {
    Icon: MailIcon,
    title: "Email Inquiries",
    text: "contact@ysaca.com",
    href: "mailto:contact@ysaca.com",
  },
  {
    Icon: MapPinIcon,
    title: "Head Office",
    text: "Knowledge Park IV, Greater Noida, UP",
    href: null,
  },
  {
    Icon: ClockIcon,
    title: "Office Hours",
    text: "Mon – Sat, 10:00 AM – 7:00 PM IST",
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
        breadcrumb="Contact Us"
        tag="Get In Touch"
        title="Contact YSA Chartered Accountants"
        subtitle="Have questions regarding tax filings, GST notices, statutory audits, or entity incorporation? Reach out to our advisory desk."
      />

      <section className="section">
        <div className="container">
          {submitted ? (
            <div className="card-elevated success-card">
              <div className="success-icon-wrap">
                <CheckCircleIcon size={28} />
              </div>
              <h2 className="section-title" style={{ fontSize: "1.85rem" }}>
                Inquiry Received
              </h2>
              <p className="section-subtitle">
                Thank you for contacting YSA &amp; Associates. A member of our
                advisory team will review your note and respond within one
                business day.
              </p>
              <div className="success-summary">
                <div><strong>Name:</strong> {formData.name}</div>
                <div><strong>Email:</strong> {formData.email}</div>
                {formData.service && (
                  <div><strong>Service:</strong> {formData.service}</div>
                )}
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="btn btn-primary"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <div className="contact-grid">
              {/* Contact Information */}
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

                <div className="office-card">
                  <h4>Head Office &mdash; Greater Noida</h4>
                  <p>
                    Plot No. 123, Knowledge Park IV, Greater Noida, Uttar
                    Pradesh 201310
                  </p>
                  <p>In-person partner meetings available by prior appointment.</p>
                </div>
              </div>

              {/* Inquiry Form */}
              <div className="card-elevated">
                <h2
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.55rem",
                    marginBottom: "0.4rem",
                  }}
                >
                  Send Us a Message
                </h2>
                <p
                  style={{
                    fontSize: "0.94rem",
                    marginBottom: "1.5rem",
                    color: "var(--color-text-secondary)",
                  }}
                >
                  Share a brief overview of your requirement and our team will
                  get back to you promptly.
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
                        placeholder="e.g. Ananya Verma"
                      />
                      {errors.name && <p className="form-error">{errors.name}</p>}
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
                        placeholder="name@company.com"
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
                        placeholder="+91 98XXX XXXXX"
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
                        <option value="">Select a practice area</option>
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
                      placeholder="Briefly describe your business or compliance inquiry..."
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
                      {submitting ? "Sending Inquiry..." : "Send Message"}
                    </span>
                    {!submitting && <ArrowRightIcon size={16} />}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Contact;
