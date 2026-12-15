import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import {
  FileTextIcon,
  ShieldCheckIcon,
  BuildingIcon,
  AwardIcon,
  CalculatorIcon,
  BriefcaseIcon,
  LockIcon,
  CheckCircleIcon,
  CheckIcon,
  ArrowRightIcon,
} from "../components/Icons";

const categories = [
  "All Services",
  "Taxation & GST",
  "Audit & Accounting",
  "Advisory & Setup",
];

const services = [
  {
    code: "TAX-01",
    category: "Taxation & GST",
    title: "Tax Filing & Planning",
    description:
      "Comprehensive tax preparation and strategic planning to minimize your tax liability legally and maximize your savings.",
    Icon: FileTextIcon,
    items: [
      "Income Tax Return Filing",
      "Tax Advisory Services",
      "Corporate Tax Planning",
      "TDS Compliance",
    ],
  },
  {
    code: "GST-02",
    category: "Taxation & GST",
    title: "GST Services",
    description:
      "Complete GST registration, filing, and compliance management for businesses of all sizes.",
    Icon: ShieldCheckIcon,
    items: [
      "GST Registration",
      "GST Return Filing",
      "GST Audit & Assessment",
      "GST Advisory",
    ],
  },
  {
    code: "INC-03",
    category: "Advisory & Setup",
    title: "Business Setup & Registration",
    description:
      "End-to-end assistance with company registration, incorporation, and regulatory compliance.",
    Icon: BuildingIcon,
    items: [
      "Company Incorporation",
      "LLP Registration",
      "Trademark Registration",
      "MSME Registration",
    ],
  },
  {
    code: "AUD-04",
    category: "Audit & Accounting",
    title: "Audit & Assurance",
    description:
      "Independent financial audits and assurance services for regulatory compliance and business integrity.",
    Icon: AwardIcon,
    items: [
      "Statutory Audit",
      "Internal Audit",
      "Tax Audit",
      "Concurrent Audit",
    ],
  },
  {
    code: "ACC-05",
    category: "Audit & Accounting",
    title: "Accounting & Bookkeeping",
    description:
      "Professional bookkeeping, financial reporting, and comprehensive accounting support services.",
    Icon: CalculatorIcon,
    items: [
      "Financial Statements",
      "Monthly Bookkeeping",
      "MIS Reports",
      "Payroll Management",
    ],
  },
  {
    code: "ADV-06",
    category: "Advisory & Setup",
    title: "Financial Advisory",
    description:
      "Strategic financial planning and advisory services to help you achieve your business goals.",
    Icon: BriefcaseIcon,
    items: [
      "Investment Advisory",
      "Business Valuation",
      "Financial Planning",
      "Risk Management",
    ],
  },
];

const trustBadges = [
  { title: "ICAI Member Firm", sub: "Regulated Practice", Icon: AwardIcon },
  {
    title: "GST Compliance Certified",
    sub: "Indirect Tax Desk",
    Icon: CheckCircleIcon,
  },
  { title: "ISO 9001:2015 Certified", sub: "Quality Standards", Icon: ShieldCheckIcon },
  {
    title: "Data Security Compliant",
    sub: "Confidential Handling",
    Icon: LockIcon,
  },
];

const steps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "Initial discussion to understand your requirements, financial situation, and goals.",
    deliverables: ["Scope Review", "Compliance Assessment"],
  },
  {
    number: "02",
    title: "Analysis",
    description:
      "Thorough analysis of your financial documents, tax position, and compliance needs.",
    deliverables: ["Document Audit", "Tax Position Review"],
  },
  {
    number: "03",
    title: "Execution",
    description:
      "Implementation of solutions with precision and expertise by our certified professionals.",
    deliverables: ["Timely Filings", "Partner Sign-Off"],
  },
  {
    number: "04",
    title: "Support",
    description:
      "Ongoing support and advisory for sustained success and regulatory compliance.",
    deliverables: ["Deadline Alerts", "Ongoing Advisory"],
  },
];

function Services() {
  const [selectedCategory, setSelectedCategory] = useState("All Services");

  const filteredServices =
    selectedCategory === "All Services"
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <>
      <PageHero
        breadcrumb="Services"
        tag="Comprehensive Solutions"
        title="Our Professional"
        accent="Services"
        subtitle="From tax planning to financial advisory, we offer a complete suite of services designed to meet all your accounting and compliance needs."
      />

      {/* Certifications Strip */}
      <section className="section section-compact section-blush">
        <div className="container">
          <div className="certifications-grid">
            {trustBadges.map((badge) => {
              const IconComponent = badge.Icon;
              return (
                <div key={badge.title} className="certification-card">
                  <div className="certification-icon">
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <p className="certification-title">{badge.title}</p>
                    <p className="certification-sub">{badge.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Card Grid */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Our Offerings</span>
              <h2 className="section-title">
                Tailored Services for{" "}
                <span className="heading-accent">Every Need</span>
              </h2>
              <p className="section-subtitle">
                Filter by practice area or schedule a consultation directly for
                the service you need.
              </p>
            </div>
          </Reveal>

          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Filter services by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-tab ${selectedCategory === category ? "active" : ""}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="services-grid">
            {filteredServices.map((service, index) => {
              const IconComponent = service.Icon;
              return (
                <Reveal key={service.title} delay={index * 60}>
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
                      className="btn btn-primary service-card-cta"
                    >
                      <span>Get Started</span>
                      <ArrowRightIcon size={15} />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integrated Numbered Step Timeline */}
      <section className="section section-blush">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Our Process</span>
              <h2 className="section-title">
                How We <span className="heading-accent">Work</span>
              </h2>
              <p className="section-subtitle">
                Our streamlined process ensures efficient and effective service
                delivery at every step of your financial journey.
              </p>
            </div>
          </Reveal>

          <div className="timeline">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 70}>
                <div className="timeline-step">
                  <div className="timeline-marker">{step.number}</div>
                  <div className="timeline-card">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <ul className="timeline-deliverables">
                      {step.deliverables.map((d) => (
                        <li key={d}>
                          <CheckIcon size={15} />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Maroon CTA Band */}
      <section className="cta-band-wrap" style={{ paddingTop: "5rem" }}>
        <div className="container">
          <div className="cta-maroon">
            <span className="cta-eyebrow">Expert Guidance</span>
            <h2 className="cta-title">
              Need Help Choosing the Right Service?
            </h2>
            <p className="cta-description">
              Our experts can guide you to the best solution for your business
              needs. Schedule a free initial consultation today.
            </p>
            <div className="cta-actions">
              <Link to="/book-consultation" className="btn btn-white">
                <span>Book Free Consultation</span>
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

export default Services;
