import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./ProductPage.css";
import synapseLogo from "/synapseLogo.png";

function ProposalVisual() {
  return (
    <div className="mock-frame" aria-hidden="true">
      <div className="mock-chrome">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-chrome-title">Proposal Factory · Estimate</span>
      </div>
      <div className="mock-body">
        <div className="estimate-grid">
          <div className="estimate-path">
            <div className="estimate-node">
              <strong>Critical path</strong>
              Auth service → API gateway → ATO package
            </div>
            <div className="estimate-node">
              <strong>Component</strong>
              Zero Trust controls · multi-env deploy
            </div>
            <div className="estimate-node">
              <strong>Basis of estimate</strong>
              Linked to SoW language + KB row
            </div>
          </div>
          <div className="estimate-stats">
            <div className="estimate-stat">
              <span>Timeline</span>
              <strong>26 wks</strong>
            </div>
            <div className="estimate-stat">
              <span>Staffing</span>
              <strong>7 roles</strong>
            </div>
            <div className="estimate-stat">
              <span>Labor + resources</span>
              <strong>Traceable</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectVisual() {
  return (
    <div className="mock-frame" aria-hidden="true">
      <div className="mock-chrome">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-chrome-title">Project Factory · Backlog</span>
      </div>
      <div className="mock-body">
        <div className="backlog-mock">
          <div className="backlog-row">
            <span className="badge">Epic</span>
            <span className="title">Identity &amp; access</span>
            <div className="bar">
              <i style={{ width: "72%" }} />
            </div>
          </div>
          <div className="backlog-row">
            <span className="badge">Feature</span>
            <span className="title">SSO + session hardening</span>
            <div className="bar">
              <i style={{ width: "54%" }} />
            </div>
          </div>
          <div className="backlog-row">
            <span className="badge">Story</span>
            <span className="title">Token rotation for edge nodes</span>
            <div className="bar">
              <i style={{ width: "38%" }} />
            </div>
          </div>
        </div>
        <div className="timeline-strip">
          <div className="timeline-cell">
            <span>Sprint 1</span>
          </div>
          <div className="timeline-cell">
            <span>Sprint 2</span>
          </div>
          <div className="timeline-cell">
            <span>Sprint 3</span>
          </div>
          <div className="timeline-cell">
            <span>Sprint 4</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SoftwareFactoryVisual() {
  return (
    <div className="mock-frame" aria-hidden="true">
      <div className="mock-chrome">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-chrome-title">AI Software Factory · Preview</span>
      </div>
      <div className="mock-body">
        <div className="suite-flow" style={{ marginTop: 0 }}>
          <div className="suite-flow-step">
            <div className="step-num">Define</div>
            <h3>Work</h3>
            <p>Stories ready for agentic build</p>
          </div>
          <div className="suite-flow-step">
            <div className="step-num">Assist</div>
            <h3>Build</h3>
            <p>AI-guided implementation loops</p>
          </div>
          <div className="suite-flow-step suite-flow-step--soon">
            <div className="step-num">Ship</div>
            <h3>Release</h3>
            <p>Industrialized delivery path</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FactorySuite() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location]);

  return (
    <div className="product-page">
      <a href="/" className="logo-link">
        <img
          src={synapseLogo}
          alt="Synapse Solutions Logo"
          className="site-logo"
        />
      </a>

      <div className="product-back">
        <Link to="/solutions">← All solutions</Link>
      </div>

      <header className="product-hero">
        <p className="product-eyebrow">AI solutions · Factory suite</p>
        <h1>Factory Suite</h1>
        <p className="product-lede">
          A connected product line for winning work, turning approved plans into
          executable backlogs, and — next — industrializing AI-assisted software
          delivery. Proposal Factory and Project Factory are available today; AI
          Software Factory is coming soon.
        </p>
        <div className="product-hero-actions">
          <a className="panel-link" href="#proposal-factory">
            Proposal Factory
          </a>
          <a className="panel-link panel-link--ghost" href="#project-factory">
            Project Factory
          </a>
        </div>
      </header>

      <section className="product-section" aria-labelledby="suite-flow-heading">
        <h2 id="suite-flow-heading">How the suite connects</h2>
        <p className="product-section-lede">
          Each factory hands off to the next — from defensible proposal artifacts
          to a living delivery plan, then into AI-assisted build and release.
        </p>
        <div className="suite-flow">
          <div className="suite-flow-step">
            <div className="step-num">01</div>
            <h3>Proposal Factory</h3>
            <p>RFP / SoW → plan, staffing, cost, draft proposal</p>
          </div>
          <div className="suite-flow-step">
            <div className="step-num">02</div>
            <h3>Project Factory</h3>
            <p>Approved estimate → epics, features, stories, timeline</p>
          </div>
          <div className="suite-flow-step suite-flow-step--soon">
            <div className="step-num">03</div>
            <h3>AI Software Factory</h3>
            <p>Defined work → AI-assisted build and release · Coming soon</p>
          </div>
        </div>
      </section>

      <section
        id="proposal-factory"
        className="product-section"
        aria-labelledby="proposal-heading"
      >
        <h2 id="proposal-heading">Proposal Factory</h2>
        <div className="product-split">
          <div className="product-copy">
            <h3>Defensible proposals from the whole RFP</h3>
            <p>
              Turn RFPs and statements of work into timelines, role-based
              staffing, cost estimates, and draft proposals — with a clear basis
              of estimate behind every figure.
            </p>
            <ul className="product-list">
              <li>Whole-RFP chunking: SoW features, imposed components, resources</li>
              <li>Human-reviewed technical plan before any number is trusted</li>
              <li>Critical-path timeline with crashable vs calendar-driven work</li>
              <li>Role-based staffing and resource estimates from public baselines</li>
              <li>Traceability from cost and schedule back to plan components</li>
              <li>Draft proposal shaped by submission instructions and evaluation criteria</li>
            </ul>
          </div>
          <div className="product-visual">
            <ProposalVisual />
          </div>
        </div>
      </section>

      <section
        id="project-factory"
        className="product-section"
        aria-labelledby="project-heading"
      >
        <h2 id="project-heading">Project Factory</h2>
        <div className="product-split product-split--reverse">
          <div className="product-copy">
            <h3>From approved plan to executable backlog</h3>
            <p>
              Import a Proposal Factory technical plan and estimate, then generate
              an editable product plan — epics, features, stories, and a delivery
              timeline teams can work from day one.
            </p>
            <ul className="product-list">
              <li>Components become epics with calendar windows from the estimate</li>
              <li>Named features, interfaces, stores, and flows become backlog items</li>
              <li>Timeline, story board, and hierarchy views for day-to-day execution</li>
              <li>Create, edit, or delete any epic, feature, or story in the UI</li>
              <li>Designed as the handoff from estimate to delivery — not a dead export</li>
            </ul>
          </div>
          <div className="product-visual">
            <ProjectVisual />
          </div>
        </div>
      </section>

      <section
        id="ai-software-factory"
        className="product-section"
        aria-labelledby="software-heading"
      >
        <h2 id="software-heading">AI Software Factory</h2>
        <div className="product-split">
          <div className="product-copy">
            <span className="product-status-pill">Coming soon</span>
            <h3>Industrialize AI-assisted delivery</h3>
            <p>
              The next link in the suite: take defined work from Project Factory
              through AI-assisted software delivery — build and release loops that
              keep humans in control of scope, quality, and production readiness.
            </p>
            <ul className="product-list">
              <li>Continuity from priced plan to implemented software</li>
              <li>Agentic development practices as a productized workflow</li>
              <li>Aligned with Synapse software delivery and platform pillars</li>
            </ul>
          </div>
          <div className="product-visual">
            <SoftwareFactoryVisual />
          </div>
        </div>
      </section>

      <section className="product-cta">
        <p>Want a walkthrough of the Factory suite?</p>
        <a className="panel-link" href="mailto:hello@synapsesolves.com">
          Talk to us
        </a>
      </section>

      <footer className="product-footer">
        AI solutions. Software delivered fast. Platforms that scale.
      </footer>
    </div>
  );
}
