import { Link } from "react-router-dom";
import { ChevronRightIcon } from "./Icons";

function PageHero({ tag, title, subtitle, breadcrumb }) {
  return (
    <section className="page-hero">
      <div className="container">
        {breadcrumb && (
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRightIcon size={14} />
            <span aria-current="page">{breadcrumb}</span>
          </nav>
        )}
        {tag && <span className="page-hero-tag">{tag}</span>}
        <h1 className="page-hero-title">{title}</h1>
        {subtitle && <p className="page-hero-subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}

export default PageHero;
