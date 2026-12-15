import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import BackToTop from "./components/BackToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import BookConsultation from "./pages/BookConsultation";

function NotFound() {
  return (
    <section className="section hero-motif" style={{ paddingTop: "8.5rem" }}>
      <div className="container">
        <div className="card-elevated success-card">
          <span className="pill-badge">
            <span className="pill-badge-dot" aria-hidden="true" />
            <span>404 &bull; Page Not Found</span>
          </span>
          <h1 className="section-title" style={{ marginTop: "0.5rem" }}>
            We Couldn&apos;t Find{" "}
            <span className="heading-accent">That Page</span>
          </h1>
          <p className="section-subtitle" style={{ marginBottom: "1.75rem" }}>
            The page you requested may have moved or is unavailable. Return to
            our homepage or explore our practice areas.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/" className="btn btn-primary">
              Go to Homepage
            </Link>
            <Link to="/book-consultation" className="btn btn-outline">
              Book Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-layout">
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book-consultation" element={<BookConsultation />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
        <BackToTop />
      </div>
    </BrowserRouter>
  );
}

export default App;
