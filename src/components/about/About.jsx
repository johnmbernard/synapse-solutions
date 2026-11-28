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
          <p className="tagline">Engineering intelligence. Shaping outcomes.</p>
          <p className="description">
            Synapse Solutions is an AI consulting and systems architecture
            studio specializing in artificial intelligence, AI infrastructure,
            and enterprise software design. We partner with organizations to
            turn AI ambition into operable platforms and architectures.
          </p>
          <p className="description">
            Our approach blends model fluency with infrastructure discipline and
            enterprise architecture — so intelligence is not a side project, but
            a first-class capability in your software landscape.
          </p>
          <p className="description">
            Rooted in insight, grounded in execution. True innovation in AI
            requires clarity of purpose, sound systems design, and relentless
            focus on impact.
          </p>
        </div>
        <div className="values">
          <div>
            Precision
            <p className="value-description">
              Architecting AI systems with rigor — measurable outcomes, clear
              boundaries, and production-grade quality.
            </p>
          </div>
          <div>
            Adaptability
            <p className="value-description">
              Evolving with model advances, infrastructure shifts, and the
              realities of enterprise change.
            </p>
          </div>
          <div>
            Collaboration
            <p className="value-description">
              Partnering with engineering, data, and business leaders to ship AI
              that the organization can own.
            </p>
          </div>
          <div>
            Impact
            <p className="value-description">
              Focused on durable value — systems that scale, govern well, and
              change how work gets done.
            </p>
          </div>
        </div>
      </section>
      <section className="mission-panel">
        <div className="mission-card">
          <h3>Our Purpose</h3>
          <p>
            To engineer clarity in complex AI systems — helping enterprises
            architect infrastructure and scale intelligence with confidence.
          </p>
        </div>
        <div className="focus-areas">
          <div className="focus-item">AI Systems & Strategy</div>
          <div className="focus-item">AI Infrastructure & MLOps</div>
          <div className="focus-item">Enterprise Software Architecture</div>
          <div className="focus-item">Intelligent Products & Automation</div>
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
