import React from "react";
import "./About.css";
import linkedinicon from "/linkedin_icon.png";
import phoneicon from "/phone_icon.png";
import emailicon from "/email_icon.png";
import synapseLogo from "/synapseLogo.png";

export default function About() {
  return (
    <div className="about-page">
      <a href="/" className="logo-link">
        <img
          src={synapseLogo}
          alt="Synapse Solutions Logo"
          className="site-logo"
        />
      </a>
      <section id="about" className="about-panel">
        <div className="about-content">
          <h1>About</h1>
          <p className="tagline">
            AI solutions. Software delivered fast. Platforms that scale.
          </p>
          <p className="description">
            Synapse Solutions helps enterprises build what matters next —
            across AI products, software delivered with agentic development
            practices, and the platform and infrastructure foundations those
            systems depend on.
          </p>
          <p className="description">
            AI is one pillar of the work, not the whole story. We ship software
            quickly when speed is the advantage, and we design secure,
            cost-aware platforms so teams can iterate without trading away
            reliability or control.
          </p>
          <p className="description">
            Rooted in insight, grounded in execution. Durable outcomes come from
            clear purpose, sound systems design, and a relentless focus on
            impact.
          </p>
        </div>
        <div className="values">
          <div>
            Precision
            <p className="value-description">
              Rigorous delivery — measurable outcomes, clear boundaries, and
              production-grade quality across products, software, and platforms.
            </p>
          </div>
          <div>
            Adaptability
            <p className="value-description">
              Evolving with model advances, agentic tooling, infrastructure
              shifts, and the realities of enterprise change.
            </p>
          </div>
          <div>
            Collaboration
            <p className="value-description">
              Partnering with engineering, platform, and business leaders to
              ship capabilities the organization can own.
            </p>
          </div>
          <div>
            Impact
            <p className="value-description">
              Focused on durable value — systems that scale, stay secure, and
              change how work gets done.
            </p>
          </div>
        </div>
      </section>
      <section className="mission-panel">
        <div className="mission-card">
          <h3>Our Purpose</h3>
          <p>
            To help enterprises move from ambition to operable systems —
            shipping AI solutions, accelerating software delivery, and
            strengthening the platforms underneath both.
          </p>
        </div>
        <div className="focus-areas">
          <div className="focus-item">AI Solutions &amp; Products</div>
          <div className="focus-item">
            Software Delivery &amp; Agentic Practices
          </div>
          <div className="focus-item">
            Enterprise Platform &amp; Infrastructure
          </div>
          <div className="focus-item">Security, Cost &amp; Operability</div>
        </div>
      </section>
      <footer className="about-footer">
        <div id="contact" className="contact-methods">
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
        <p>© 2026 Synapse Solutions LLC. All rights reserved.</p>
      </footer>
    </div>
  );
}
