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
          AI systems. Infrastructure. Architecture that scales.
        </h1>
        <p className="hero-support">
          We design and deliver enterprise AI platforms — from model pipelines
          and inference fabric to the software architectures that run them in
          production.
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
        <p>Enterprise AI consulting rooted in systems thinking.</p>
        <Link to="/about" className="panel-link">
          → Explore
        </Link>
      </section>

      <section id="services" className="panel">
        <h2>Services</h2>
        <p>AI Systems · AI Infrastructure · Enterprise Architecture</p>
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
        <p>Ready to architect your AI future?</p>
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
