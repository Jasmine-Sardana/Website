import { Link } from "react-router-dom";
import { ChevronRightIcon } from "./Icons";
import ysaLogo from "../assets/ysa-logo.png";

function PageHero({ tag, title, accent, subtitle, breadcrumb, showLogo = false }) {
  return (
    <section className="page-hero hero-motif">
      <div className="container">
        <div className={showLogo ? "page-hero-layout" : "page-hero-content"}>
          <div className="page-hero-content">
            {breadcrumb && (
              <nav className="page-breadcrumb" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <ChevronRightIcon size={14} />
                <span aria-current="page">{breadcrumb}</span>
              </nav>
            )}
            {tag && (
              <span className="pill-badge">
                <span className="pill-badge-dot" aria-hidden="true" />
                <span>{tag}</span>
              </span>
            )}
            <h1 className="page-hero-title">
              {title}
              {accent && (
                <>
                  {" "}
                  <span className="heading-accent">{accent}</span>
                </>
              )}
            </h1>
            {subtitle && <p className="page-hero-subtitle">{subtitle}</p>}
          </div>

          {showLogo && (
            <div className="page-hero-logo-wrap">
              <div className="page-hero-logo-card">
                <img
                  src={ysaLogo}
                  alt="YSA & Associates logo"
                  className="page-hero-logo-img"
                  width="156"
                  height="156"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default PageHero;
