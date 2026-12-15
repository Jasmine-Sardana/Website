import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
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
  { number: "24/7", label: "Dedicated Support" },
];

const credentials = [
  "Registered with the Institute of Chartered Accountants of India (ICAI)",
  "Adherence to Standards on Auditing (SA) and applicable accounting frameworks",
  "Dedicated direct-tax, GST, corporate setup, and advisory practice desks",
  "Multi-sector experience across technology, manufacturing, retail, and finance",
  "Strict client confidentiality and structured working-paper documentation",
];

const values = [
  {
    title: "Integrity",
    description:
      "Upholding the highest ethical standards in all our professional dealings.",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Excellence",
    description:
      "Delivering superior quality services that exceed client expectations.",
    Icon: TrendingUpIcon,
  },
  {
    title: "Partnership",
    description:
      "Building lasting relationships based on trust and mutual success.",
    Icon: UsersIcon,
  },
  {
    title: "Timeliness",
    description:
      "Ensuring prompt delivery without compromising on quality or accuracy.",
    Icon: ClockIcon,
  },
];

function About() {
  return (
    <>
      <PageHero
        breadcrumb="About"
        tag="About Our Firm"
        title="Committed to Your"
        accent="Financial Success"
        subtitle="With over a decade of expertise, YSA Chartered Accountants has been the trusted partner for businesses and individuals seeking comprehensive financial advisory and tax solutions."
      />

      {/* Key Firm Numbers */}
      <section className="section section-compact">
        <div className="container">
          <div className="stats-grid">
            {statBadges.map((badge, index) => (
              <Reveal key={badge.label} delay={index * 60}>
                <div className="stat-card">
                  <p className="stat-number">{badge.number}</p>
                  <p className="stat-label">{badge.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision & Governance Card */}
      <section className="section section-blush">
        <div className="container">
          <div className="about-grid">
            <Reveal>
              <div>
                <div className="about-block">
                  <span className="eyebrow">Our Purpose</span>
                  <h2 className="about-title">
                    Our <span className="heading-accent">Mission</span>
                  </h2>
                  <p className="about-text">
                    To provide exceptional financial and taxation services that
                    empower our clients to achieve sustainable growth, ensuring
                    compliance, transparency, and financial excellence at every
                    step.
                  </p>
                </div>

                <div className="about-block">
                  <h2 className="about-title">
                    Our <span className="heading-accent">Vision</span>
                  </h2>
                  <p className="about-text">
                    To be the most trusted financial advisory firm, recognized
                    for innovation, integrity, and delivering value that
                    transforms businesses and secures financial futures.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <aside className="credentials-card">
                <div className="credentials-card-header">
                  <div className="credentials-icon">
                    <AwardIcon size={22} />
                  </div>
                  <div>
                    <h3>Governance &amp; Credentials</h3>
                    <p>Yash Sardana &amp; Associates</p>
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Our Core Values</span>
              <h2 className="section-title">
                The Principles That{" "}
                <span className="heading-accent">Guide Us</span>
              </h2>
              <p className="section-subtitle">
                Ethical rigor, technical mastery, and timely execution across
                every client engagement.
              </p>
            </div>
          </Reveal>

          <div className="features-grid">
            {values.map((value, index) => {
              const IconComponent = value.Icon;
              return (
                <Reveal key={value.title} delay={index * 60}>
                  <div className="feature-card">
                    <div className="feature-icon">
                      <IconComponent size={20} />
                    </div>
                    <div>
                      <h3 className="feature-title">{value.title}</h3>
                      <p className="feature-description">{value.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Maroon CTA Band */}
      <section className="cta-band-wrap">
        <div className="container">
          <div className="cta-maroon">
            <span className="cta-eyebrow">Work With Us</span>
            <h2 className="cta-title">
              Partner With Experienced Cost Accountant
            </h2>
            <p className="cta-description">
              Schedule a confidential consultation to discuss your taxation,
              audit, or business advisory needs.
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

export default About;
