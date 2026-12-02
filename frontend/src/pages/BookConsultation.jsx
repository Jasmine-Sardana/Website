import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { createAppointment } from "../services/appointmentService";
import {
  CheckCircleIcon,
  CheckIcon,
  LockIcon,
  AlertCircleIcon,
  CalendarIcon,
} from "../components/Icons";

const services = [
  "Tax Planning & Advisory",
  "GST Services",
  "Audit & Assurance",
  "Business Setup & Registration",
  "Accounting & Bookkeeping",
  "Financial Advisory",
];

const serviceAliasMap = {
  "GST Compliance & Audit": "GST Services",
};

function BookConsultation() {
  const [searchParams] = useSearchParams();
  const initialService = useMemo(() => {
    const requested = searchParams.get("service");
    if (!requested) return services[0];
    const mapped = serviceAliasMap[requested] || requested;
    return services.includes(mapped) ? mapped : services[0];
  }, [searchParams]);

  const todayISO = useMemo(() => new Date().toISOString().split("T")[0], []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: initialService,
    date: "",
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
    if (!formData.date) newErrors.date = "Please select a preferred date";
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setErrors({});
    try {
      await createAppointment(formData);
      setSubmitted(true);
    } catch (err) {
      setErrors({
        submit:
          err?.response?.data?.detail ||
          err.message ||
          "Unable to schedule your consultation right now. Please try again or call our advisory desk.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleBookAnother = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: initialService,
      date: "",
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      <PageHero
        breadcrumb="Book Consultation"
        tag="Schedule An Appointment"
        title="Book a Chartered Accountant Consultation"
        subtitle="Reserve a focused 30-minute discovery session with a senior member of our tax, audit, or corporate advisory practice."
      />

      <section className="section">
        <div className="container">
          {submitted ? (
            <div className="card-elevated success-card">
              <div className="success-icon-wrap">
                <CheckCircleIcon size={28} />
              </div>
              <h2 className="section-title" style={{ fontSize: "1.85rem" }}>
                Consultation Confirmed
              </h2>
              <p className="section-subtitle">
                Thank you for booking with YSA &amp; Associates. Our team will
                reach out shortly to confirm your slot and share meeting
                details.
              </p>
              <div className="success-summary">
                <div><strong>Client Name:</strong> {formData.name}</div>
                <div><strong>Email:</strong> {formData.email}</div>
                <div><strong>Practice Area:</strong> {formData.service}</div>
                <div><strong>Preferred Date:</strong> {formData.date}</div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "1rem",
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <button
                  type="button"
                  onClick={handleBookAnother}
                  className="btn btn-primary"
                >
                  Book Another Consultation
                </button>
                <Link to="/" className="btn btn-outline">
                  Return to Home
                </Link>
              </div>
            </div>
          ) : (
            <div className="consultation-grid">
              {/* Briefing Sidebar */}
              <aside className="briefing-card">
                <h3>What to Expect in Your Session</h3>
                <p>
                  Our initial consultation is designed to clarify your
                  regulatory requirements and outline a clear path forward.
                </p>
                <ul className="briefing-list">
                  <li>
                    <CheckIcon size={17} />
                    <span>
                      <strong>30-Minute Partner Review:</strong> Discuss your
                      tax structure, audit scope, or incorporation timeline.
                    </span>
                  </li>
                  <li>
                    <CheckIcon size={17} />
                    <span>
                      <strong>Actionable Checklist:</strong> Leave with clarity
                      on required filings, documents, and immediate deadlines.
                    </span>
                  </li>
                  <li>
                    <CheckIcon size={17} />
                    <span>
                      <strong>Transparent Scope &amp; Fees:</strong> Receive a
                      clear engagement proposal with zero hidden charges.
                    </span>
                  </li>
                </ul>

                <div className="privacy-note">
                  <LockIcon size={18} />
                  <span>
                    All consultation details are protected under strict ICAI
                    professional confidentiality standards.
                  </span>
                </div>
              </aside>

              {/* Appointment Booking Form */}
              <div className="card-elevated">
                <h2
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.55rem",
                    marginBottom: "0.4rem",
                  }}
                >
                  Appointment Details
                </h2>
                <p
                  style={{
                    fontSize: "0.94rem",
                    marginBottom: "1.5rem",
                    color: "var(--color-text-secondary)",
                  }}
                >
                  Fill in your contact details and preferred consultation date.
                </p>

                {errors.submit && (
                  <div className="form-alert-error" role="alert">
                    <AlertCircleIcon size={18} />
                    <span>{errors.submit}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="form" noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="book-name">
                        Full Name <span className="form-required">*</span>
                      </label>
                      <input
                        type="text"
                        id="book-name"
                        name="name"
                        className={`form-input ${errors.name ? "error" : ""}`}
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your full name"
                      />
                      {errors.name && <p className="form-error">{errors.name}</p>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="book-email">
                        Email Address <span className="form-required">*</span>
                      </label>
                      <input
                        type="email"
                        id="book-email"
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

                  <div className="form-group">
                    <label className="form-label" htmlFor="book-phone">
                      Phone Number <span className="form-required">*</span>
                    </label>
                    <input
                      type="tel"
                      id="book-phone"
                      name="phone"
                      className={`form-input ${errors.phone ? "error" : ""}`}
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 98XXX XXXXX"
                    />
                    {errors.phone && <p className="form-error">{errors.phone}</p>}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="book-service">
                        Practice Area <span className="form-required">*</span>
                      </label>
                      <select
                        id="book-service"
                        name="service"
                        className="form-select"
                        value={formData.service}
                        onChange={handleChange}
                      >
                        {services.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="form-error">{errors.service}</p>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="book-date">
                        Preferred Date <span className="form-required">*</span>
                      </label>
                      <input
                        type="date"
                        id="book-date"
                        name="date"
                        min={todayISO}
                        className={`form-input ${errors.date ? "error" : ""}`}
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />
                      {errors.date && <p className="form-error">{errors.date}</p>}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                    style={{ width: "100%" }}
                  >
                    <CalendarIcon size={17} />
                    <span>
                      {submitting
                        ? "Confirming Appointment..."
                        : "Confirm Consultation"}
                    </span>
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

export default BookConsultation;
