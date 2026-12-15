import { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import {
  TrendingUpIcon,
  ShieldCheckIcon,
  AwardIcon,
  CheckIcon,
  ArrowRightIcon,
  BuildingIcon,
  BriefcaseIcon,
  LandmarkIcon,
  CalculatorIcon,
  FileTextIcon,
  LockIcon,
  ClockIcon,
  UsersIcon,
  StarFilledIcon,
  CheckCircleIcon,
} from "../components/Icons";

const sectors = [
  { name: "Technology & SaaS", Icon: TrendingUpIcon },
  { name: "Manufacturing", Icon: BuildingIcon },
  { name: "Banking & NBFCs", Icon: LandmarkIcon },
  { name: "Healthcare & Pharma", Icon: ShieldCheckIcon },
  { name: "Retail & D2C", Icon: BriefcaseIcon },
  { name: "Real Estate & Infra", Icon: FileTextIcon },
];

const coreServices = [
  {
    code: "01 / DIRECT TAX",
    title: "Tax Planning & Advisory",
    description:
      "Strategic tax optimization to minimize liabilities and maximize savings through expert analysis and compliance management.",
    Icon: TrendingUpIcon,
    items: ["Income Tax", "Corporate Tax", "Tax Filing", "TDS Compliance"],
  },
  {
    code: "02 / INDIRECT TAX",
    title: "GST Services",
    description:
      "Complete GST registration, filing, and compliance management for businesses of all sizes.",
    Icon: ShieldCheckIcon,
    items: [
      "GST Registration",
      "GST Return Filing",
      "GST Audit",
      "GST Advisory",
    ],
  },
  {
    code: "03 / ASSURANCE",
    title: "Audit & Assurance",
    description:
      "Independent financial audits ensuring accuracy, regulatory compliance, and business integrity.",
    Icon: AwardIcon,
    items: [
      "Statutory Audit",
      "Internal Audit",
      "Tax Audit",
      "Concurrent Audit",
    ],
  },
];

const firmAdvantages = [
  {
    title: "Partner-Led Oversight",
    description:
      "Every engagement is directly reviewed by senior Chartered Accountants rather than delegated solely to junior staff.",
    Icon: UsersIcon,
  },
  {
    title: "Proactive Compliance Calendar",
    description:
      "Automated reminders and pre-deadline reconciliations ensure zero penalties across Income Tax, GST, and ROC filings.",
    Icon: ClockIcon,
  },
  {
    title: "Strict Data Confidentiality",
    description:
      "Encrypted document exchange and role-restricted access safeguard your financial statements and statutory records.",
    Icon: LockIcon,
  },
  {
    title: "Audit-Ready Documentation",
    description:
      "Structured working papers and reconciliations built to withstand regulatory scrutiny, investor due diligence, and bank reviews.",
    Icon: CalculatorIcon,
  },
];

const testimonials = [
  {
    text: "YSA Chartered Accountants transformed our tax compliance process. Their expertise saved us significant time and money.",
    author: "Rajesh Kumar",
    role: "CEO, TechSolutions Pvt Ltd",
    initials: "RK",
  },
  {
    text: "Professional, timely, and highly knowledgeable. The team handled our GST filing and audit with complete precision.",
    author: "Priya Sharma",
    role: "Founder, GreenLeaf Retail",
    initials: "PS",
  },
  {
    text: "Exceptional financial advisory services. YSA has been our trusted partner for over 5 years now.",
    author: "Amit Patel",
    role: "MD, Capital Ventures",
    initials: "AP",
  },
];

function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      {/* Hero Section with Faint Maroon Grid Motif */}
      <section className="hero hero-motif">
        <div className="hero-container">
          <div className="hero-content">
            <span className="pill-badge">
              <span className="pill-badge-dot" aria-hidden="true" />
              <span>ICAI Member Firm &bull; Chartered Accountants</span>
            </span>
            <h1 className="hero-title">
              Expert Tax &amp;{" "}
              <span className="heading-accent">Financial Advisory</span>{" "}
              Services
            </h1>
            <p className="hero-description">
              Helping individuals and businesses manage taxes, compliance, and
              financial growth with precision, integrity, and trust.
            </p>
            <div className="hero-actions">
              <Link to="/book-consultation" className="btn btn-primary">
                <span>Book a Consultation</span>
                <ArrowRightIcon size={16} />
              </Link>
              <Link to="/services" className="btn btn-outline">
                Explore Services
              </Link>
            </div>
            <div className="hero-trust-row">
              <span className="hero-trust-item">
                <ShieldCheckIcon size={17} />
                <span>ICAI Standards Compliant</span>
              </span>
              <span className="hero-trust-item">
                <LockIcon size={17} />
                <span>100% Confidential Advisory</span>
              </span>
              <span className="hero-trust-item">
                <ClockIcon size={17} />
                <span>24-Hour Response SLA</span>
              </span>
            </div>
          </div>

          {/* Right Key Stat Card + Decorative Chart + Floating Chip */}
          <div className="hero-visual">
            <div className="hero-floating-chip">
              <CheckCircleIcon size={16} />
              <span>100% on-time statutory filing</span>
            </div>

            <div className="hero-stat-card">
              <p className="hero-card-eyebrow">Practice Portfolio</p>
              <p className="hero-key-stat">₹450Cr+</p>
              <p className="hero-key-label">
                Tax &amp; Audit Portfolios Handled
              </p>

              <div className="hero-chart-box" aria-hidden="true">
                <svg
                  className="hero-chart-svg"
                  viewBox="0 0 360 110"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id="ysaChartFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="110"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#9B1C1F" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#9B1C1F" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  <line
                    x1="0"
                    y1="28"
                    x2="360"
                    y2="28"
                    stroke="#EFE4E3"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="0"
                    y1="62"
                    x2="360"
                    y2="62"
                    stroke="#EFE4E3"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M8 92 C 58 84, 82 68, 124 64 C 168 60, 196 38, 244 32 C 288 26, 318 16, 352 10 L 352 106 L 8 106 Z"
                    fill="url(#ysaChartFill)"
                  />
                  <path
                    d="M8 92 C 58 84, 82 68, 124 64 C 168 60, 196 38, 244 32 C 288 26, 318 16, 352 10"
                    stroke="#9B1C1F"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="124" cy="64" r="4" fill="#FFFFFF" stroke="#9B1C1F" strokeWidth="2" />
                  <circle cx="244" cy="32" r="4" fill="#FFFFFF" stroke="#9B1C1F" strokeWidth="2" />
                  <circle cx="352" cy="10" r="5" fill="#9B1C1F" stroke="#FFFFFF" strokeWidth="2" />
                </svg>
              </div>

              <div className="hero-mini-tiles">
                <div className="hero-mini-tile">
                  <p className="hero-mini-num">500+</p>
                  <p className="hero-mini-label">Clients Served</p>
                </div>
                <div className="hero-mini-tile">
                  <p className="hero-mini-num">12+</p>
                  <p className="hero-mini-label">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Industries Strip */}
      <section className="trust-section" aria-label="Industries Served">
        <div className="container">
          <p className="trust-label">Trusted by Leading Businesses</p>
          <div className="trust-grid">
            {sectors.map((sector) => {
              const IconComponent = sector.Icon;
              return (
                <div key={sector.name} className="trust-item">
                  <IconComponent size={18} />
                  <span>{sector.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Practice Areas */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Our Expertise</span>
              <h2 className="section-title">
                Comprehensive Accounting &amp;{" "}
                <span className="heading-accent">Tax Services</span>
              </h2>
              <p className="section-subtitle">
                Explore our specialized range of services designed to meet all
                your accounting, taxation, and compliance needs.
              </p>
            </div>
          </Reveal>

          <div className="services-grid">
            {coreServices.map((service, index) => {
              const IconComponent = service.Icon;
              return (
                <Reveal key={service.title} delay={index * 70}>
                  <article className="service-card">
                    <div className="service-card-top">
                      <div className="service-icon">
                        <IconComponent size={22} />
                      </div>
                      <span className="service-code">{service.code}</span>
                    </div>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-description">{service.description}</p>
                    <ul className="service-checklist">
                      {service.items.map((item) => (
                        <li key={item}>
                          <CheckIcon size={16} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={`/book-consultation?service=${encodeURIComponent(service.title)}`}
                      className="service-link"
                    >
                      <span>Learn More</span>
                      <ArrowRightIcon size={15} />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div style={{ marginTop: "2.75rem", textAlign: "center" }}>
            <Link to="/services" className="btn btn-outline">
              <span>Explore All Services</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Firm Advantage */}
      <section className="section section-blush">
        <div className="container">
          <div className="advantage-grid">
            <Reveal>
              <div className="advantage-summary">
                <span className="eyebrow">Why YSA &amp; Associates</span>
                <h2 className="section-title">
                  Built for Accuracy &amp;{" "}
                  <span className="heading-accent">Accountability</span>
                </h2>
                <p className="section-subtitle">
                  Partner-led oversight, proactive deadline tracking, and
                  audit-ready documentation for businesses and individuals.
                </p>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <Link to="/about" className="btn btn-primary">
                    About Our Firm
                  </Link>
                  <Link to="/services" className="btn btn-outline">
                    Explore Services
                  </Link>
                </div>
              </div>
            </Reveal>

            <div className="advantage-points">
              {firmAdvantages.map((item, index) => {
                const IconComponent = item.Icon;
                return (
                  <Reveal key={item.title} delay={index * 60}>
                    <div className="advantage-card">
                      <div className="advantage-icon">
                        <IconComponent size={20} />
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Client Success Stories</span>
              <h2 className="section-title">
                What Our <span className="heading-accent">Clients Say</span>
              </h2>
              <p className="section-subtitle">
                Hear from businesses and individuals who trust YSA with their
                financial success.
              </p>
            </div>
          </Reveal>

          <div className="testimonials-grid">
            {testimonials.map((t, index) => (
              <Reveal key={t.author} delay={index * 70}>
                <article className="testimonial-card">
                  <div className="testimonial-rating" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, idx) => (
                      <StarFilledIcon key={idx} size={15} />
                    ))}
                  </div>
                  <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar" aria-hidden="true">
                      {t.initials}
                    </div>
                    <div className="testimonial-info">
                      <h4>{t.author}</h4>
                      <p>{t.role}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section section-blush">
        <div className="container">
          <Reveal>
            <div className="newsletter-card">
              <span className="eyebrow">Tax &amp; Compliance Briefings</span>
              <h2>
                Stay Updated with{" "}
                <span className="heading-accent">Financial Insights</span>
              </h2>
              <p>
                Subscribe to our newsletter for the latest tax updates,
                compliance news, and financial advisory tips.
              </p>
              {subscribed ? (
                <div className="newsletter-success" role="status">
                  <CheckCircleIcon size={18} />
                  <span>Thank you for subscribing to our updates.</span>
                </div>
              ) : (
                <form className="newsletter-form" onSubmit={handleNewsletter}>
                  <label htmlFor="home-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="home-newsletter-email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-primary">
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Maroon CTA Band */}
      <section className="cta-band-wrap" style={{ paddingTop: "5rem" }}>
        <div className="container">
          <div className="cta-maroon">
            <span className="cta-eyebrow">Schedule Your Session</span>
            <h2 className="cta-title">
              Ready for Clarity in Your Tax &amp; Compliance?
            </h2>
            <p className="cta-description">
              Speak directly with our Chartered Accountants to review your tax
              structure, GST filings, or statutory audit requirements.
            </p>
            <div className="cta-actions">
              <Link to="/book-consultation" className="btn btn-white">
                <span>Book a Consultation</span>
                <ArrowRightIcon size={16} />
              </Link>
              <Link to="/contact" className="btn btn-outline-light">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
