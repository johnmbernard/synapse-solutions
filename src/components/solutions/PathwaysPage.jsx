import React from "react";
import { Link } from "react-router-dom";
import "./ProductPage.css";
import synapseLogo from "/synapseLogo.png";

function CapacityVisual() {
  return (
    <div className="mock-frame" aria-hidden="true">
      <div className="mock-chrome">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-chrome-title">Pathways · Capacity &amp; forecast</span>
      </div>
      <div className="mock-body">
        <div className="pathways-dash">
          <div className="pathways-kpi">
            <span>Throughput</span>
            <strong>12.4 / wk</strong>
          </div>
          <div className="pathways-kpi">
            <span>P85 date</span>
            <strong>Apr 18</strong>
          </div>
          <div className="pathways-kpi">
            <span>Load</span>
            <strong>86%</strong>
          </div>
        </div>
        <div className="forecast-bars">
          <div />
          <div />
          <div />
          <div />
          <div />
          <div />
          <div />
        </div>
      </div>
    </div>
  );
}

function DependencyVisual() {
  return (
    <div className="mock-frame" aria-hidden="true">
      <div className="mock-chrome">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-chrome-title">Pathways · Dependencies</span>
      </div>
      <div className="mock-body">
        <div className="dep-graph">
          <div className="dep-node">
            <strong>Platform</strong>
            API contracts freeze
          </div>
          <div className="dep-node">
            <strong>Delivery</strong>
            Mobile client sprint
          </div>
          <div className="dep-link">→ blocks →</div>
          <div className="dep-node">
            <strong>Risk</strong>
            Shared auth library lag
          </div>
          <div className="dep-node">
            <strong>Action</strong>
            Re-sequence roadmap
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportingVisual() {
  return (
    <div className="mock-frame" aria-hidden="true">
      <div className="mock-chrome">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-chrome-title">Pathways · Stakeholder brief</span>
      </div>
      <div className="mock-body">
        <div className="report-mock">
          <div className="report-line">
            <i />
          </div>
          <div className="report-line">
            <i />
          </div>
          <div className="report-line">
            <i />
          </div>
          <div className="report-line">
            <i />
          </div>
          <div className="report-status">
            <span>Status narrative ready</span>
            <em>Auto-synced</em>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PathwaysPage() {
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
        <p className="product-eyebrow">AI solutions · Delivery intelligence</p>
        <h1>Pathways</h1>
        <p className="product-lede">
          AI-assisted delivery intelligence for engineering organizations —
          capacity, schedule forecasting, dependency detection, and stakeholder
          reporting so teams spend less time coordinating and more time
          delivering.
        </p>
        <div className="product-hero-actions">
          <a
            className="panel-link"
            href="https://pathways.synapsesolves.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open demo
          </a>
          <a
            className="panel-link panel-link--ghost"
            href="mailto:hello@synapsesolves.com"
          >
            Talk to us
          </a>
        </div>
      </header>

      <section className="product-section" aria-labelledby="pathways-overview">
        <h2 id="pathways-overview">Overview</h2>
        <p className="product-section-lede">
          Pathways sits in the AI solutions portfolio as the operating layer for
          delivery teams — connecting strategy to execution with forecasts that
          update as work moves, async refinement instead of endless meetings, and
          reporting leaders can trust.
        </p>
      </section>

      <section className="product-section" aria-labelledby="capacity-heading">
        <h2 id="capacity-heading">Capacity &amp; schedule forecasting</h2>
        <div className="product-split">
          <div className="product-copy">
            <h3>Probabilistic dates, not wishful thinking</h3>
            <p>
              Automated forecasting uses team throughput and capacity signals to
              produce realistic delivery windows — so roadmaps reflect how work
              actually flows, not how a spreadsheet hoped it would.
            </p>
            <ul className="product-list">
              <li>Monte Carlo–style schedule forecasts from historical throughput</li>
              <li>Visibility into load, cycle time, and delivery confidence</li>
              <li>Dynamic roadmaps that update as the backlog changes</li>
              <li>Less time rebuilding dates; more time deciding what ships</li>
            </ul>
          </div>
          <div className="product-visual">
            <CapacityVisual />
          </div>
        </div>
      </section>

      <section className="product-section" aria-labelledby="deps-heading">
        <h2 id="deps-heading">Dependencies &amp; prioritization</h2>
        <div className="product-split product-split--reverse">
          <div className="product-copy">
            <h3>See what blocks the path</h3>
            <p>
              Surface cross-team dependencies and capacity constraints so
              prioritization is grounded in reality — sequence work for strategic
              value without pretending blockers do not exist.
            </p>
            <ul className="product-list">
              <li>Dependency detection across projects and teams</li>
              <li>Smart prioritization against objectives and constraints</li>
              <li>Async refinement sessions with consensus tracking</li>
              <li>Alignment from daily work up to organizational goals</li>
            </ul>
          </div>
          <div className="product-visual">
            <DependencyVisual />
          </div>
        </div>
      </section>

      <section className="product-section" aria-labelledby="reporting-heading">
        <h2 id="reporting-heading">Stakeholder reporting</h2>
        <div className="product-split">
          <div className="product-copy">
            <h3>Status without the spreadsheet grind</h3>
            <p>
              Give leaders a clear picture of progress, risk, and forecast
              movement — drawn from the same system teams use to plan and execute,
              not a parallel reporting ritual.
            </p>
            <ul className="product-list">
              <li>Stakeholder-ready views of schedule and throughput</li>
              <li>Fewer status meetings; clearer decisions</li>
              <li>One source of truth for delivery conversations</li>
            </ul>
          </div>
          <div className="product-visual">
            <ReportingVisual />
          </div>
        </div>
      </section>

      <section className="product-cta">
        <p>Explore the live Pathways demo, or ask for a guided walkthrough.</p>
        <div className="product-hero-actions">
          <a
            className="panel-link"
            href="https://pathways.synapsesolves.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Launch demo
          </a>
          <a
            className="panel-link panel-link--ghost"
            href="mailto:hello@synapsesolves.com"
          >
            Contact
          </a>
        </div>
      </section>

      <footer className="product-footer">
        AI solutions. Software delivered fast. Platforms that scale.
      </footer>
    </div>
  );
}
