import React from "react";
import "./landing.css";
import linkedinicon from "/linkedin_icon.png";
import phoneicon from "/phone_icon.png";
import emailicon from "/email_icon.png";
import { Link } from "react-router-dom";
import synapseLogo from "/synapseLogo.png";

export default function Landing() {
  return (
    <div className="page">
      <img
        src={synapseLogo}
        alt="Synapse Solutions Logo"
        className="site-logo"
      />

      <section className="hero" aria-label="Synapse Solutions">
        <p className="hero-brand">Synapse</p>
        <h1 className="hero-headline">
          AI solutions. Software delivered fast. Platforms that scale.
        </h1>
        <p className="hero-support">
          We build AI products, ship software with agentic development
          practices, and design the enterprise platforms and infrastructure that
          keep those systems secure, efficient, and production-ready.
        </p>
        <div className="hero-cta">
          <Link to="/services" className="cta-primary">
            Explore services
          </Link>
          <a href="#contact" className="cta-secondary">
            Talk to us
          </a>
        </div>
      </section>

      <section id="about" className="panel">
        <h2>About</h2>
        <p>
          Three pillars: AI solutions, rapid software delivery, and enterprise
          platforms.
        </p>
        <Link to="/about" className="panel-link">
          → Explore
        </Link>
      </section>

      <section id="services" className="panel">
        <h2>Services</h2>
        <p>AI Solutions · Software Delivery · Platform &amp; Infrastructure</p>
        <Link to="/services" className="panel-link">
          → Explore
        </Link>
      </section>

      <section id="solutions" className="panel">
        <h2>Solutions</h2>
        <p>
          Pathways, the Factory suite, and Disconnected AI — products for
          delivery and edge environments.
        </p>
        <Link to="/solutions" className="panel-link">
          → Explore
        </Link>
      </section>

      <section id="contact" className="panel">
        <h2>Contact</h2>
        <p>Ready to build what comes next?</p>
        <div className="contact-methods">
          <a
            href="https://www.linkedin.com/company/synapsesolutionsllc"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={linkedinicon}
              alt="LinkedIn"
              style={{ width: "40px", height: "40px" }}
            />
          </a>
          <a href="tel:+13015584771">
            <img
              src={phoneicon}
              alt="Phone"
              style={{ width: "40px", height: "40px" }}
            />
          </a>
          <a href="mailto:jmbernard@synapsesolves.com">
            <img
              src={emailicon}
              alt="Email"
              style={{ width: "40px", height: "40px" }}
            />
          </a>
        </div>
      </section>
    </div>
  );
}
