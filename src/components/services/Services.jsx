import React from "react";
import "./Services.css";
import linkedinicon from "/linkedin_icon.png";
import phoneicon from "/phone_icon.png";
import emailicon from "/email_icon.png";
import synapseLogo from "/synapseLogo.png";

export default function Services() {
  const services = [
    {
      title: "AI Systems & Strategy",
      desc: "From use-case selection to production models — we design AI systems that create measurable enterprise value, not experiments that stall.",
      mark: "01",
      id: "ai-systems",
    },
    {
      title: "AI Infrastructure",
      desc: "GPU fleets, inference platforms, vector stores, and MLOps pipelines — the foundation that makes AI reliable, observable, and cost-aware at scale.",
      mark: "02",
      id: "ai-infrastructure",
    },
    {
      title: "Enterprise Software Architecture",
      desc: "Reference architectures, integration patterns, and governance for AI-native applications that fit your enterprise landscape.",
      mark: "03",
      id: "enterprise-architecture",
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
        <h1 className="services-title">AI. Infrastructure. Architecture.</h1>
        <p className="services-lede">
          Synapse partners with enterprises to design, build, and operationalize
          AI — from strategy through the platforms and architectures that keep
          it running in production.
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
        <div id="ai-systems" className="services-detail-card">
          <h2>AI Systems & Strategy</h2>
          <p>
            We help leadership teams decide where AI belongs — and then engineer
            the systems that make those decisions real. That means framing
            high-value use cases, selecting the right model approaches, and
            designing human-in-the-loop workflows that earn trust across the
            organization.{" "}
            <i>
              We do not chase demos — we engineer AI that survives contact with
              production.
            </i>
          </p>
          <h3>Our AI Systems & Strategy services include:</h3>
          <ul className="ul">
            <li>AI Opportunity Assessment & Roadmapping</li>
            <li>LLM & Generative AI Solution Design</li>
            <li>Agentic Workflows & Orchestration</li>
            <li>Retrieval-Augmented Generation (RAG) Systems</li>
            <li>Model Evaluation, Guardrails & Safety</li>
            <li>AI Governance, Risk & Responsible Use</li>
          </ul>
        </div>
        <div id="ai-infrastructure" className="services-detail-card">
          <h2>AI Infrastructure</h2>
          <p>
            AI only creates lasting value when the infrastructure underneath it
            is deliberate: compute that can scale, data pipelines that stay
            trustworthy, and MLOps that turn models into operable services. We
            build the inference fabric, training environments, and platform
            tooling your teams need to ship and iterate safely.{" "}
            <i>
              We do not just deploy models — we engineer the substrate AI runs
              on.
            </i>
          </p>
          <h3>Our AI Infrastructure services include:</h3>
          <ul className="ul">
            <li>Inference Platforms & Model Serving</li>
            <li>GPU / Accelerator Fleet Architecture</li>
            <li>MLOps, Feature Stores & Experiment Tracking</li>
            <li>Vector Databases & Embedding Pipelines</li>
            <li>Data Foundations for Training & Evaluation</li>
            <li>Cost, Latency & Reliability Optimization</li>
          </ul>
        </div>
        <div id="enterprise-architecture" className="services-detail-card">
          <h2>Enterprise Software Architecture</h2>
          <p>
            Enterprise AI succeeds when it fits the systems already running the
            business. We architect AI-native applications and integration
            layers that respect security, compliance, and existing domain
            boundaries — so new capabilities land without fracturing the
            landscape.{" "}
            <i>
              We do not bolt AI onto legacy sprawl — we design architectures that
              absorb it cleanly.
            </i>
          </p>
          <h3>Our Enterprise Software Architecture services include:</h3>
          <ul className="ul">
            <li>AI-Native Application Architecture</li>
            <li>Event-Driven & Microservice Integration Patterns</li>
            <li>API Strategy & Domain Boundaries</li>
            <li>Security, Identity & Zero-Trust for AI Workloads</li>
            <li>Reference Architectures & Technology Roadmaps</li>
            <li>Modernization for AI-Ready Systems</li>
          </ul>
          <p>
            <i>
              See intelligent delivery in action with our product,{" "}
              <a
                href="https://synapsesolves.com/solutions/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pathways
              </a>
              .
            </i>
          </p>
        </div>
      </section>

      <footer className="services-footer">
        <p>Engineering intelligence. Shaping outcomes.</p>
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
