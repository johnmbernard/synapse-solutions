import React from "react";
import "./Solutions.css";
import synapseLogo from "/synapseLogo.png";

export default function Solutions() {
  return (
    <div className="solutions-page">
      <a href="/" className="logo-link">
        <img
          src={synapseLogo}
          alt="Synapse Solutions Logo"
          className="site-logo"
        />
      </a>

      <section className="solutions-intro">
        <div className="solutions-hero">
          <p className="solutions-eyebrow">Intelligent product</p>
          <h1>Pathways</h1>
          <p className="tagline">
            AI-assisted delivery intelligence — so teams spend less time on
            coordination and more time on outcomes.
          </p>
          <span className="coming-soon">
            <a
              href="https://pathways.synapsesolves.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Check out the Demo
            </a>
          </span>
        </div>
      </section>

      <section className="solutions-features">
        <h2>What Pathways Automates with AI</h2>
        <ul className="feature-list">
          <li>
            <strong>Capacity Intelligence</strong>
            <span>
              Model and allocate resource capacity with predictive signals — not
              spreadsheets.
            </span>
          </li>
          <li>
            <strong>Schedule Forecasting</strong>
            <span>
              Predict delivery dates from historical throughput and live
              constraints.
            </span>
          </li>
          <li>
            <strong>Dependency Detection</strong>
            <span>
              Surface cross-team blockers and risk patterns before they stall
              the plan.
            </span>
          </li>
          <li>
            <strong>Stakeholder Reporting</strong>
            <span>
              Roll up metrics and narrative insights without manual status
              theater.
            </span>
          </li>
        </ul>
      </section>

      <section className="solutions-cta">
        <div className="cta">
          <p>Want early access to Pathways?</p>
          <a className="panel-link" href="mailto:hello@synapsesolves.com">
            Request Access
          </a>
        </div>
      </section>

      <footer className="solutions-footer">
        Building the future of intelligent enterprise delivery.
      </footer>
    </div>
  );
}
