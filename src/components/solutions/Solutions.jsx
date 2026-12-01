import React from "react";
import { Link } from "react-router-dom";
import "./Solutions.css";
import synapseLogo from "/synapseLogo.png";

const factoryProducts = [
  {
    id: "proposal-factory",
    name: "Proposal Factory",
    to: "/solutions/factory#proposal-factory",
    status: null,
    description:
      "Turn RFPs and statements of work into defensible timelines, staffing plans, cost estimates, and draft proposals — with a clear basis of estimate.",
  },
  {
    id: "project-factory",
    name: "Project Factory",
    to: "/solutions/factory#project-factory",
    status: null,
    description:
      "Convert an approved plan and estimate into an editable product backlog — epics, features, stories, and a delivery timeline teams can execute.",
  },
  {
    id: "ai-software-factory",
    name: "AI Software Factory",
    to: "/solutions/factory#ai-software-factory",
    status: "Coming soon",
    description:
      "The next link in the factory suite: AI-assisted software delivery from defined work through build and release. Details coming soon.",
  },
];

const otherProducts = [
  {
    id: "pathways",
    name: "Pathways",
    to: "/solutions/pathways",
    status: null,
    description:
      "AI-assisted delivery intelligence — capacity, schedule forecasting, dependency detection, and stakeholder reporting so teams spend less time coordinating and more time delivering.",
  },
  {
    id: "disconnected-ai",
    name: "Disconnected AI",
    to: "/solutions/disconnected-ai",
    status: null,
    description:
      "AI that keeps working in DDIL and other disconnected environments — build and package knowledge while connected, then run local intelligence when the network is limited, intermittent, or unavailable.",
  },
];

function ProductTile({ product }) {
  const isComingSoon = Boolean(product.status);

  return (
    <Link
      id={product.id}
      to={product.to}
      className={`product-tile${isComingSoon ? " product-tile--soon" : ""}`}
    >
      <div className="product-tile-header">
        <h3>{product.name}</h3>
        {product.status ? (
          <span className="product-status">{product.status}</span>
        ) : null}
      </div>
      <p>{product.description}</p>
    </Link>
  );
}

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
          <p className="solutions-eyebrow">AI solutions portfolio</p>
          <h1>Solutions</h1>
          <p className="tagline">
            Productized AI and delivery capabilities — from proposal and
            planning through software execution, and into environments where
            connectivity cannot be assumed.
          </p>
        </div>
      </section>

      <section className="solutions-suite" aria-labelledby="factory-suite-heading">
        <h2 id="factory-suite-heading">Factory suite</h2>
        <p className="suite-lede">
          A connected line of products: win and price the work, turn it into a
          plan teams can execute, then industrialize AI-assisted software
          delivery.
        </p>
        <div className="product-grid">
          {factoryProducts.map((product) => (
            <ProductTile key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="solutions-products" aria-labelledby="products-heading">
        <h2 id="products-heading">Delivery &amp; edge</h2>
        <div className="product-grid">
          {otherProducts.map((product) => (
            <ProductTile key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="solutions-cta">
        <div className="cta">
          <p>Want a walkthrough or early access?</p>
          <a className="panel-link" href="mailto:hello@synapsesolves.com">
            Talk to us
          </a>
        </div>
      </section>

      <footer className="solutions-footer">
        AI solutions. Software delivered fast. Platforms that scale.
      </footer>
    </div>
  );
}
