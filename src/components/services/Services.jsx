import React from "react";
import { Link } from "react-router-dom";
import "./Services.css";
import linkedinicon from "/linkedin_icon.png";
import phoneicon from "/phone_icon.png";
import emailicon from "/email_icon.png";
import synapseLogo from "/synapseLogo.png";

export default function Services() {
  const services = [
    {
      title: "AI Solutions",
      desc: "Productized AI systems and solution design — from strategy through operable platforms in the Solutions portfolio.",
      mark: "01",
      id: "ai-solutions",
    },
    {
      title: "Software Delivery",
      desc: "Software solutions delivered quickly with agentic development practices — from scoped outcomes to production releases.",
      mark: "02",
      id: "software-delivery",
    },
    {
      title: "Platform & Infrastructure",
      desc: "Enterprise platforms and infrastructure that support AI systems, agentic development, secure practices, and cost optimization.",
      mark: "03",
      id: "platform-infrastructure",
    },
  ];

  return (
    <div className="services-page">
      <a href="/" className="logo-link">
        <img
          src={synapseLogo}
          alt="Synapse Solutions Logo"
          className="site-logo"
        />
      </a>
      <section className="services-intro">
        <p className="services-eyebrow">What we deliver</p>
        <h1 className="services-title">
          AI. Software delivery. Platforms.
        </h1>
        <p className="services-lede">
          Synapse partners with enterprises across three pillars — AI
          solutions, software delivered with agentic practices, and the
          platforms and infrastructure that keep both secure, efficient, and
          production-ready.
        </p>
        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card"
              onClick={() => {
                document
                  .getElementById(service.id)
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{ cursor: "pointer" }}
            >
              <div className="service-mark">{service.mark}</div>
              <h2>{service.title}</h2>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="services-details">
        <div id="ai-solutions" className="services-detail-card">
          <h2>AI Solutions</h2>
          <p>
            We help organizations decide where AI belongs — then design and
            deliver the systems that make those decisions real. That includes
            productized capabilities in our{" "}
            <Link to="/solutions">Solutions</Link> portfolio and custom
            solution work that turns ambition into operable platforms.{" "}
            <i>
              We do not chase demos — we engineer AI that survives contact with
              production.
            </i>
          </p>
          <h3>Our AI Solutions services include:</h3>
          <ul className="ul">
            <li>AI Opportunity Assessment &amp; Roadmapping</li>
            <li>LLM &amp; Generative AI Solution Design</li>
            <li>Agentic Workflows &amp; Orchestration</li>
            <li>Retrieval-Augmented Generation (RAG) Systems</li>
            <li>Model Evaluation, Guardrails &amp; Safety</li>
            <li>AI Governance, Risk &amp; Responsible Use</li>
          </ul>
        </div>
        <div id="software-delivery" className="services-detail-card">
          <h2>Software Delivery</h2>
          <p>
            Speed matters when the window is short. We deliver software
            solutions quickly by combining clear scoping, modern engineering
            practice, and agentic development workflows — so teams move from
            defined outcomes to working software without the usual drag.{" "}
            <i>
              We do not confuse motion with progress — we ship software that
              lands in production.
            </i>
          </p>
          <h3>Our Software Delivery services include:</h3>
          <ul className="ul">
            <li>Outcome-Scoped Delivery Engagements</li>
            <li>Agentic Development Practices &amp; Tooling</li>
            <li>Application Design, Build &amp; Release</li>
            <li>Backlog Shaping, Estimation &amp; Execution Support</li>
            <li>Integration with Existing Enterprise Systems</li>
            <li>Delivery Intelligence &amp; Operating Cadence</li>
          </ul>
        </div>
        <div id="platform-infrastructure" className="services-detail-card">
          <h2>Platform &amp; Infrastructure</h2>
          <p>
            Durable AI and fast software delivery both depend on the platform
            underneath: compute and data foundations, secure access patterns,
            observability, and cost-aware operations. We design enterprise
            platforms and infrastructure that support AI systems, agentic
            development, and the teams running them day to day.{" "}
            <i>
              We do not treat infrastructure as an afterthought — we engineer
              the substrate work runs on.
            </i>
          </p>
          <h3>Our Platform &amp; Infrastructure services include:</h3>
          <ul className="ul">
            <li>Enterprise Platform Architecture &amp; Roadmaps</li>
            <li>Inference, Serving &amp; MLOps Foundations</li>
            <li>Secure Practices, Identity &amp; Zero-Trust Patterns</li>
            <li>Cost, Latency &amp; Reliability Optimization</li>
            <li>Data Foundations for Training, Evaluation &amp; Ops</li>
            <li>Environments that Support Agentic Development</li>
          </ul>
          <p>
            <i>
              See how we productize delivery intelligence across our{" "}
              <Link to="/solutions">Solutions</Link> portfolio.
            </i>
          </p>
        </div>
      </section>

      <footer className="services-footer">
        <p>
          AI solutions. Software delivered fast. Platforms that scale.
        </p>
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
      </footer>
    </div>
  );
}
