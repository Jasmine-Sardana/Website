import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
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
    title: "Tax Planning & Advisory",
    description:
      "Comprehensive direct tax preparation, corporate structuring, and assessment representation to optimize liability within the law.",
    Icon: FileTextIcon,
    items: [
      "Income Tax Return (ITR) Filing",
      "Corporate Tax & MAT Structuring",
      "Quarterly TDS / TCS Filings",
      "Scrutiny & Appeals Representation",
    ],
  },
  {
    code: "GST-02",
    category: "Taxation & GST",
    title: "GST Services",
    description:
      "Complete Goods & Services Tax registration, monthly return filings, ITC reconciliations, and departmental advisory.",
    Icon: ShieldCheckIcon,
    items: [
      "New GST Registration & Amendments",
      "Monthly & Quarterly GSTR Filings",
      "GSTR-2B Reconciliation & Audits",
      "GST Refunds & Notice Replies",
    ],
  },
  {
    code: "INC-03",
    category: "Advisory & Setup",
    title: "Business Setup & Registration",
    description:
      "End-to-end entity incorporation, statutory registrations, and ROC secretarial compliance for domestic and foreign-owned startups.",
    Icon: BuildingIcon,
    items: [
      "Private Limited & OPC Incorporation",
      "LLP & Partnership Registration",
      "MSME, Startup India & IEC Setup",
      "Annual ROC / MCA Filings",
    ],
  },
  {
    code: "AUD-04",
    category: "Audit & Accounting",
    title: "Audit & Assurance",
    description:
      "Independent statutory, internal, and tax audits ensuring financial statement accuracy, control hygiene, and stakeholder confidence.",
    Icon: AwardIcon,
    items: [
      "Statutory Audit (Companies Act)",
      "Internal & Process Control Audit",
      "Income Tax Audit (Sec 44AB)",
      "Stock, Concurrent & Special Audits",
    ],
  },
  {
    code: "ACC-05",
    category: "Audit & Accounting",
    title: "Accounting & Bookkeeping",
    description:
      "Structured monthly ledger maintenance, Ind AS / IGAAP financial reporting, payroll processing, and executive MIS packs.",
    Icon: CalculatorIcon,
    items: [
      "Monthly Cloud Bookkeeping",
      "P&L, Balance Sheet & Cash Flow",
      "Board-Ready MIS Dashboards",
      "Payroll, PF & ESIC Compliance",
    ],
  },
  {
    code: "ADV-06",
    category: "Advisory & Setup",
    title: "Financial Advisory",
    description:
      "Strategic CFO-level counsel covering capital raising readiness, business valuation, debt syndication, and risk frameworks.",
    Icon: BriefcaseIcon,
    items: [
      "Virtual CFO & Budgeting Support",
      "Business Valuation & CMA Data",
      "Financial Due Diligence",
      "Working Capital & Risk Advisory",
    ],
  },
];

const trustBadges = [
  { title: "ICAI Member Firm", sub: "Regulated Practice", Icon: AwardIcon },
  { title: "GST & Direct Tax Desk", sub: "Specialist Teams", Icon: CheckCircleIcon },
  { title: "Standards-Driven", sub: "SA & Ind AS Ready", Icon: ShieldCheckIcon },
  { title: "Data Confidentiality", sub: "Encrypted Workflows", Icon: LockIcon },
];

const steps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "Focused discovery call to understand your entity structure, compliance history, and commercial goals.",
    deliverables: ["Scope Alignment", "Fee Proposal"],
  },
  {
    number: "02",
    title: "Analysis",
    description:
      "Thorough diagnostic review of historical returns, ledgers, notices, and tax exposure.",
    deliverables: ["Gap Assessment", "Compliance Roadmap"],
  },
  {
    number: "03",
    title: "Execution",
    description:
      "Partner-reviewed filings, reconciliations, audit fieldwork, and statutory submissions.",
    deliverables: ["Verified Filings", "Working Papers"],
  },
  {
    number: "04",
    title: "Ongoing Support",
    description:
      "Continuous calendar monitoring, quarterly reviews, and on-call advisory throughout the year.",
    deliverables: ["Due-Date Alerts", "MIS & Advisory"],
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
        tag="Comprehensive Practice Areas"
        title="Our Professional Services"
        subtitle="From strategic tax planning and GST governance to statutory audit and virtual CFO advisory—tailored solutions for businesses and individuals."
      />

      {/* Certifications Strip */}
      <section className="section section-compact section-subtle">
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

      {/* Services Grid with Filter */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Offerings</span>
            <h2 className="section-title">Tailored Services for Every Stage</h2>
            <p className="section-subtitle">
              Filter by practice desk or schedule a consultation directly for
              the engagement you need.
            </p>
            <div className="section-divider" />
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter services by category">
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
            {filteredServices.map((service) => {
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
                    className="btn btn-primary service-card-cta"
                  >
                    <span>Book This Service</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Preview */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Engagement Workflow</span>
            <h2 className="section-title">How We Deliver Every Mandate</h2>
            <p className="section-subtitle">
              A disciplined four-stage process built for audit readiness and
              zero compliance surprises.
            </p>
            <div className="section-divider" />
          </div>

          <div className="process-grid">
            {steps.map((step) => (
              <div key={step.number} className="process-card">
                <span className="process-step-num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <ul className="process-deliverables">
                  {step.deliverables.map((d) => (
                    <li key={d}>
                      <CheckIcon size={14} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <h2 className="cta-title">Need Guidance Choosing the Right Mandate?</h2>
          <p className="cta-description">
            Speak directly with a Chartered Accountant to assess your compliance
            scope and get a transparent retainer or engagement quote.
          </p>
          <div className="cta-actions">
            <Link to="/book-consultation" className="btn btn-primary">
              <span>Book Free Initial Consultation</span>
              <ArrowRightIcon size={16} />
            </Link>
            <Link to="/contact" className="btn btn-outline-light">
              Send an Inquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
