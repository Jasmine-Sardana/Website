import { useState } from "react";
import { Link } from "react-router-dom";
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

const statBadges = [
  { number: "500+", label: "Corporate & Individual Clients" },
  { number: "12+", label: "Years of Practice Excellence" },
  { number: "100%", label: "On-Time Statutory Filing" },
  { number: "₹450Cr+", label: "Tax & Audit Portfolios Handled" },
];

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
      "Strategic domestic and corporate tax structuring to optimize liabilities legally while maintaining rigorous statutory compliance.",
    Icon: TrendingUpIcon,
    items: [
      "Income Tax Return (ITR) Filing",
      "Corporate Tax & MAT Advisory",
      "TDS / TCS Compliance & Returns",
      "Tax Representation & Scrutiny",
    ],
  },
  {
    code: "02 / INDIRECT TAX",
    title: "GST Compliance & Audit",
    description:
      "End-to-end Goods & Services Tax lifecycle management, reconciliation, departmental representation, and monthly filings.",
    Icon: ShieldCheckIcon,
    items: [
      "GST Registration & Amendments",
      "GSTR-1, 3B & Annual Returns",
      "ITC Reconciliation & Audits",
      "E-Invoicing & Refund Claims",
    ],
  },
  {
    code: "03 / ASSURANCE",
    title: "Audit & Assurance",
    description:
      "Independent statutory, internal, and tax audits delivering clarity to boards, lenders, and regulatory authorities.",
    Icon: AwardIcon,
    items: [
      "Statutory & Companies Act Audit",
      "Internal Risk & Control Audit",
      "Tax Audit (Form 3CA/3CB-3CD)",
      "Due Diligence & Certification",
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
    text: "YSA Chartered Accountants restructured our corporate tax and TDS workflows. Their precision eliminated recurring compliance notices and improved cash-flow predictability.",
    author: "Rajesh Kumar",
    role: "Chief Executive Officer, TechSolutions Pvt. Ltd.",
    initials: "RK",
  },
  {
    text: "Timely, methodical, and deeply versed in GST law. Their team manages our multi-state returns and annual audit reconciliations without a single missed deadline.",
    author: "Priya Sharma",
    role: "Founder & Director, GreenLeaf Retail LLP",
    initials: "PS",
  },
  {
    text: "From company incorporation to Series A financial due diligence, YSA has been our most dependable advisory partner for over five years.",
    author: "Amit Patel",
    role: "Managing Director, Capital Ventures India",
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
      {/* Executive Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-eyebrow">
              ICAI Member Firm &bull; Chartered Accountants
            </span>
            <h1 className="hero-title">
              Precision Tax, Audit &amp; <span>Financial Advisory</span> for
              Growing Enterprises
            </h1>
            <p className="hero-description">
              YSA &amp; Associates partners with founders, CFOs, and high-net-worth
              individuals to simplify taxation, strengthen statutory compliance,
              and build resilient financial governance.
            </p>
            <div className="hero-actions">
              <Link to="/book-consultation" className="btn btn-primary">
                <span>Book a Consultation</span>
                <ArrowRightIcon size={16} />
              </Link>
              <Link to="/services" className="btn btn-outline">
                Explore Practice Areas
              </Link>
            </div>
            <div className="hero-assurance">
              <span className="hero-assurance-item">
                <ShieldCheckIcon size={16} />
                <span>ICAI Standards Compliant</span>
              </span>
              <span className="hero-assurance-item">
                <LockIcon size={16} />
                <span>100% Confidential Advisory</span>
              </span>
              <span className="hero-assurance-item">
                <ClockIcon size={16} />
                <span>24-Hour Response SLA</span>
              </span>
            </div>
          </div>

          {/* Executive Practice Snapshot Card */}
          <div className="hero-panel">
            <div className="hero-panel-header">
              <span className="hero-panel-title">Firm Practice Snapshot</span>
              <span className="hero-panel-status">Accepting FY Clients</span>
            </div>
            <div className="hero-stats-grid">
              {statBadges.map((badge) => (
                <div key={badge.label} className="hero-stat-box">
                  <p className="hero-stat-number">{badge.number}</p>
                  <p className="hero-stat-label">{badge.label}</p>
                </div>
              ))}
            </div>
            <div className="hero-panel-footer">
              <span>Need an urgent tax or audit review?</span>
              <Link to="/how-we-work" className="hero-panel-link">
                <span>Our Process</span>
                <ArrowRightIcon size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Sectors */}
      <section className="trust-section" aria-label="Industries Served">
        <div className="container">
          <p className="trust-label">
            Trusted Across Industries &amp; Growth Stages
          </p>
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
          <div className="section-header">
            <span className="section-badge">Core Practice Areas</span>
            <h2 className="section-title">
              Comprehensive Accounting &amp; Regulatory Solutions
            </h2>
            <p className="section-subtitle">
              Specialized advisory built around Indian direct &amp; indirect tax
              laws, statutory audit standards, and corporate governance.
            </p>
            <div className="section-divider" />
          </div>

          <div className="services-grid">
            {coreServices.map((service) => {
              const IconComponent = service.Icon;
              return (
                <article key={service.title} className="service-card">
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
                        <CheckIcon size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/book-consultation?service=${encodeURIComponent(service.title)}`}
                    className="service-link"
                  >
                    <span>Schedule Advisory</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="text-center" style={{ marginTop: "2.75rem", textAlign: "center" }}>
            <Link to="/services" className="btn btn-outline">
              <span>View All 6 Practice Areas</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose YSA */}
      <section className="section section-subtle">
        <div className="container">
          <div className="advantage-grid">
            <div className="advantage-summary">
              <span className="section-badge">The YSA Advantage</span>
              <h2 className="section-title">
                Built for Accuracy, Accountability &amp; Long-Term Growth
              </h2>
              <p className="section-subtitle">
                Unlike transactional filing portals, YSA &amp; Associates acts as
                your extended finance office—combining deep statutory expertise
                with responsive, partner-level counsel.
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link to="/about" className="btn btn-secondary">
                  About Our Firm
                </Link>
                <Link to="/how-we-work" className="btn btn-outline">
                  See Engagement Model
                </Link>
              </div>
            </div>

            <div className="advantage-points">
              {firmAdvantages.map((item) => {
                const IconComponent = item.Icon;
                return (
                  <div key={item.title} className="advantage-card">
                    <div className="advantage-icon">
                      <IconComponent size={20} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Client Endorsements</span>
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle">
              Long-standing relationships with founders, directors, and family
              businesses across Delhi NCR and pan-India.
            </p>
            <div className="section-divider" />
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <article key={t.author} className="testimonial-card">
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
            ))}
          </div>
        </div>
      </section>

      {/* Regulatory Briefing Newsletter */}
      <section className="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <h2>Stay Ahead of Tax &amp; MCA Deadlines</h2>
            <p>
              Monthly executive summaries covering Income Tax circulars, GST
              council updates, and statutory due dates.
            </p>
            {subscribed ? (
              <div className="newsletter-success" role="status">
                <CheckCircleIcon size={18} />
                <span>
                  Thank you for subscribing to YSA Regulatory Briefings.
                </span>
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleNewsletter}>
                <label htmlFor="home-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="home-newsletter-email"
                  type="email"
                  placeholder="Enter your business email"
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
        </div>
      </section>
    </>
  );
}

export default Home;
