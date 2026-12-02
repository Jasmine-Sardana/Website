import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import {
  ShieldCheckIcon,
  TrendingUpIcon,
  UsersIcon,
  ClockIcon,
  AwardIcon,
  CheckIcon,
  ArrowRightIcon,
} from "../components/Icons";

const statBadges = [
  { number: "500+", label: "Satisfied Clients" },
  { number: "12+", label: "Years of Excellence" },
  { number: "100%", label: "Compliance Rate" },
  { number: "24h", label: "Partner Response SLA" },
];

const credentials = [
  "Registered with the Institute of Chartered Accountants of India (ICAI)",
  "Adherence to Standards on Auditing (SA) and Ind AS / IGAAP frameworks",
  "Dedicated direct-tax, GST, corporate law, and virtual CFO practice desks",
  "Multi-sector experience across SaaS, manufacturing, retail, and NBFCs",
  "Strict client confidentiality and encrypted working-paper archival",
];

const values = [
  {
    title: "Uncompromising Integrity",
    description:
      "We uphold the highest ethical and professional standards prescribed by the ICAI across every audit opinion and tax representation.",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Technical Excellence",
    description:
      "Continuous mastery of evolving Income Tax, GST, and Companies Act regulations ensures resilient, defensible advisory.",
    Icon: TrendingUpIcon,
  },
  {
    title: "Long-Term Partnership",
    description:
      "We go beyond year-end filings—working alongside founders and finance teams year-round to support strategic decisions.",
    Icon: UsersIcon,
  },
  {
    title: "Disciplined Timeliness",
    description:
      "Structured compliance trackers and early reconciliations protect our clients from statutory interest, late fees, and penalties.",
    Icon: ClockIcon,
  },
];

function About() {
  return (
    <>
      <PageHero
        breadcrumb="About Firm"
        tag="About Our Practice"
        title="Committed to Financial Precision & Regulatory Trust"
        subtitle="For over a decade, YSA & Associates has served as a trusted Chartered Accountancy partner to businesses, startups, and individuals seeking clarity in an increasingly complex regulatory landscape."
      />

      {/* Key Metrics */}
      <section className="section section-compact">
        <div className="container">
          <div className="stats-grid">
            {statBadges.map((badge) => (
              <div key={badge.label} className="stat-card stat-card-dark">
                <p className="stat-number">{badge.number}</p>
                <p className="stat-label">{badge.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision & Governance Card */}
      <section className="section section-subtle">
        <div className="container">
          <div className="about-grid">
            <div>
              <div className="about-block">
                <span className="section-badge">Our Purpose</span>
                <h2 className="about-title">Our Mission</h2>
                <p className="about-text">
                  To deliver authoritative taxation, assurance, and financial
                  advisory services that empower businesses to scale with
                  confidence—combining regulatory accuracy, transparent
                  communication, and proactive tax efficiency at every stage.
                </p>
              </div>

              <div className="about-block">
                <h2 className="about-title">Our Vision</h2>
                <p className="about-text">
                  To be recognized as a premier Chartered Accountancy practice
                  where modern financial workflows meet timeless professional
                  integrity—turning statutory compliance into a durable strategic
                  advantage for our clients.
                </p>
              </div>
            </div>

            <aside className="credentials-card">
              <div className="credentials-card-header">
                <div className="credentials-icon">
                  <AwardIcon size={22} />
                </div>
                <div>
                  <h3>Governance &amp; Credentials</h3>
                  <p>YSA &amp; Associates, Chartered Accountants</p>
                </div>
              </div>
              <ul className="credentials-list">
                {credentials.map((item) => (
                  <li key={item}>
                    <CheckIcon size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Core Values</span>
            <h2 className="section-title">The Principles That Guide Us</h2>
            <p className="section-subtitle">
              Every engagement—whether a routine return or a complex statutory
              audit—is anchored in four foundational commitments.
            </p>
            <div className="section-divider" />
          </div>

          <div className="features-grid">
            {values.map((value) => {
              const IconComponent = value.Icon;
              return (
                <div key={value.title} className="feature-card">
                  <div className="feature-icon">
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <h3 className="feature-title">{value.title}</h3>
                    <p className="feature-description">{value.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <h2 className="cta-title">Partner with Experienced Chartered Accountants</h2>
          <p className="cta-description">
            Schedule a confidential discovery call to discuss your company&apos;s
            taxation, audit, or financial governance roadmap.
          </p>
          <div className="cta-actions">
            <Link to="/book-consultation" className="btn btn-primary">
              <span>Book a Consultation</span>
              <ArrowRightIcon size={16} />
            </Link>
            <Link to="/services" className="btn btn-outline-light">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
