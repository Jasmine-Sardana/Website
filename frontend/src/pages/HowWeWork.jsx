import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import {
  CheckIcon,
  ArrowRightIcon,
  ShieldCheckIcon,
  ClockIcon,
  FileTextIcon,
  UsersIcon,
} from "../components/Icons";

const steps = [
  {
    number: "01",
    title: "Discovery & Consultation",
    description:
      "We begin with a structured consultation to understand your entity type, transaction volume, past filings, and upcoming business milestones.",
    deliverables: [
      "Requirement & Risk Scoping",
      "Transparent Engagement Letter",
      "Dedicated Partner Assignment",
    ],
  },
  {
    number: "02",
    title: "Diagnostic Financial Analysis",
    description:
      "Our specialists review prior returns, trial balances, GST portals, and statutory notices to uncover compliance gaps or tax-saving opportunities.",
    deliverables: [
      "Prior Filing Health Check",
      "ITC & TDS Reconciliation",
      "Compliance Calendar Setup",
    ],
  },
  {
    number: "03",
    title: "Precision Execution",
    description:
      "Every return, audit report, and advisory memorandum undergoes a two-tier maker-checker review before final submission or sign-off.",
    deliverables: [
      "Partner-Reviewed Submissions",
      "Documented Working Papers",
      "Filing Acknowledgements",
    ],
  },
  {
    number: "04",
    title: "Ongoing Advisory & Support",
    description:
      "Beyond statutory deadlines, we provide proactive alerts on regulatory amendments, quarterly MIS reviews, and notice representation.",
    deliverables: [
      "Proactive Deadline Tracking",
      "Quarterly Tax Planning",
      "On-Call Partner Counsel",
    ],
  },
];

const standards = [
  {
    title: "Two-Tier Maker-Checker Review",
    description:
      "No statutory return or financial statement leaves our desk without independent senior review.",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Pre-Deadline Buffer Policy",
    description:
      "We collect reconciliations ahead of statutory cutoffs so filings are never rushed on the final day.",
    Icon: ClockIcon,
  },
  {
    title: "Structured Digital Trail",
    description:
      "Every acknowledgment, computation sheet, and working paper is archived systematically for future audits.",
    Icon: FileTextIcon,
  },
  {
    title: "Single Point of Accountability",
    description:
      "Work with an assigned relationship lead backed by specialized direct tax, GST, and audit teams.",
    Icon: UsersIcon,
  },
];

function HowWeWork() {
  return (
    <>
      <PageHero
        breadcrumb="How We Work"
        tag="Engagement Methodology"
        title="A Disciplined Process Built for Zero Surprises"
        subtitle="From initial onboarding to year-round statutory governance, our four-phase methodology keeps your financials accurate, compliant, and audit-ready."
      />

      {/* Four-Phase Engagement Grid */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Four-Stage Workflow</span>
            <h2 className="section-title">From Onboarding to Ongoing Governance</h2>
            <p className="section-subtitle">
              Clear milestones, documented deliverables, and predictable
              turnaround times across every mandate.
            </p>
            <div className="section-divider" />
          </div>

          <div className="process-grid">
            {steps.map((step) => (
              <article key={step.number} className="process-card">
                <span className="process-step-num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <ul className="process-deliverables">
                  {step.deliverables.map((item) => (
                    <li key={item}>
                      <CheckIcon size={14} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Standards */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Quality Standards</span>
            <h2 className="section-title">How We Protect Your Compliance Posture</h2>
            <div className="section-divider" />
          </div>

          <div className="features-grid">
            {standards.map((item) => {
              const IconComponent = item.Icon;
              return (
                <div key={item.title} className="feature-card">
                  <div className="feature-icon">
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <h3 className="feature-title">{item.title}</h3>
                    <p className="feature-description">{item.description}</p>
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
          <h2 className="cta-title">Ready to Streamline Your Compliance?</h2>
          <p className="cta-description">
            Book a 30-minute consultation to walk through your current tax and
            accounting workflows with our team.
          </p>
          <div className="cta-actions">
            <Link to="/book-consultation" className="btn btn-primary">
              <span>Book a Consultation</span>
              <ArrowRightIcon size={16} />
            </Link>
            <Link to="/services" className="btn btn-outline-light">
              Review Practice Areas
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default HowWeWork;
