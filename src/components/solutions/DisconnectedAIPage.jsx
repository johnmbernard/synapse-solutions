import React from "react";
import { Link } from "react-router-dom";
import "./ProductPage.css";
import synapseLogo from "/synapseLogo.png";

function PhasesVisual() {
  return (
    <div className="mock-frame" aria-hidden="true">
      <div className="mock-chrome">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-chrome-title">Disconnected AI · Operating model</span>
      </div>
      <div className="mock-body">
        <div className="ddil-phases">
          <div className="ddil-phase">
            <h4>Connected</h4>
            <ul>
              <li>Ingest documents &amp; corpora</li>
              <li>Chunk · embed · index</li>
              <li>Package knowledge for the edge</li>
            </ul>
          </div>
          <div className="ddil-arrow" aria-hidden="true">
            →
          </div>
          <div className="ddil-phase">
            <h4>Disconnected</h4>
            <ul>
              <li>Local retrieval on-device</li>
              <li>On-box language model</li>
              <li>Answers without the cloud</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function RagVisual() {
  return (
    <div className="mock-frame" aria-hidden="true">
      <div className="mock-chrome">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-chrome-title">Local RAG · Offline query</span>
      </div>
      <div className="mock-body">
        <div className="rag-mock">
          <div className="rag-query">
            <span>Query · edge node</span>
            What are the floodplain constraints for this sector?
          </div>
          <div className="rag-chunks">
            <div className="rag-chunk">k=1</div>
            <div className="rag-chunk">k=2</div>
            <div className="rag-chunk">k=3</div>
          </div>
          <div className="rag-answer">
            <span>Local model · grounded response</span>
            Retrieved from the packaged knowledge base. No outbound network call
            required for inference.
          </div>
        </div>
      </div>
    </div>
  );
}

function NodeVisual() {
  return (
    <div className="mock-frame" aria-hidden="true">
      <div className="mock-chrome">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-chrome-title">Portable intelligence node</span>
      </div>
      <div className="mock-body">
        <div className="node-mock">
          <div className="node-card">
            <strong>Knowledge</strong>
            <span>Indexed corpus on disk</span>
          </div>
          <div className="node-card">
            <strong>Retrieval</strong>
            <span>Local vector search</span>
          </div>
          <div className="node-card">
            <strong>Inference</strong>
            <span>On-device LLM runtime</span>
          </div>
          <div className="node-card">
            <strong>Footprint</strong>
            <span>Backpack-scale hardware</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DisconnectedAIPage() {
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
        <p className="product-eyebrow">AI solutions · Edge &amp; DDIL</p>
        <h1>Disconnected AI</h1>
        <p className="product-lede">
          AI that keeps working when connectivity cannot be assumed — build and
          package knowledge while connected, then run local intelligence in DDIL
          and other disconnected environments.
        </p>
        <div className="product-hero-actions">
          <a className="panel-link" href="mailto:hello@synapsesolves.com">
            Talk to us
          </a>
          <a className="panel-link panel-link--ghost" href="#how-it-works">
            How it works
          </a>
        </div>
      </header>

      <section className="product-section" aria-labelledby="ddil-overview">
        <h2 id="ddil-overview">Overview</h2>
        <p className="product-section-lede">
          Disconnected AI is built for Denied, Disrupted, Intermittent, or Limited
          connectivity — and for any setting where cloud round-trips are
          unreliable or unavailable. Prepare knowledge on the network you trust;
          operate on the network you have.
        </p>
      </section>

      <section
        id="how-it-works"
        className="product-section"
        aria-labelledby="phases-heading"
      >
        <h2 id="phases-heading">Connected prepare · disconnected operate</h2>
        <div className="product-split">
          <div className="product-copy">
            <h3>Two phases, one capability</h3>
            <p>
              While connected, ingest and structure the knowledge your mission or
              operation needs. When the link drops — or never existed — retrieval
              and generation stay on the local node.
            </p>
            <ul className="product-list">
              <li>Ingest documents and curated corpora during connected windows</li>
              <li>Chunk, embed, and index into a portable knowledge package</li>
              <li>Run retrieval-augmented answers with a local model offline</li>
              <li>Designed for intermittent and denied-link realities, not demos that assume 5G</li>
            </ul>
          </div>
          <div className="product-visual">
            <PhasesVisual />
          </div>
        </div>
      </section>

      <section className="product-section" aria-labelledby="rag-heading">
        <h2 id="rag-heading">Local intelligence at the edge</h2>
        <div className="product-split product-split--reverse">
          <div className="product-copy">
            <h3>Grounded answers without the cloud</h3>
            <p>
              Query a packaged knowledge base on-device: retrieve the most relevant
              material, then generate with a local language model — so answers stay
              available when outbound connectivity is limited, intermittent, or
              gone.
            </p>
            <ul className="product-list">
              <li>Top-k retrieval against the packaged index</li>
              <li>On-box inference for grounded responses</li>
              <li>Works for general knowledge packs and domain corpora</li>
              <li>Operationally useful when networks are contested or constrained</li>
            </ul>
          </div>
          <div className="product-visual">
            <RagVisual />
          </div>
        </div>
      </section>

      <section className="product-section" aria-labelledby="portable-heading">
        <h2 id="portable-heading">Portable by design</h2>
        <div className="product-split">
          <div className="product-copy">
            <h3>Intelligence that fits the mission footprint</h3>
            <p>
              The stack targets portable hardware — local embeddings, vector
              search, and compact chat models sized for constrained disk and power
              — so teams can carry knowledge and inference with them.
            </p>
            <ul className="product-list">
              <li>Knowledge, retrieval, and inference co-located on the node</li>
              <li>Footprint choices tuned for edge and field use</li>
              <li>Adjacent to Synapse platform work on secure, cost-aware AI ops</li>
            </ul>
          </div>
          <div className="product-visual">
            <NodeVisual />
          </div>
        </div>
      </section>

      <section className="product-cta">
        <p>Interested in Disconnected AI for DDIL or edge environments?</p>
        <a className="panel-link" href="mailto:hello@synapsesolves.com">
          Request a briefing
        </a>
      </section>

      <footer className="product-footer">
        AI solutions. Software delivered fast. Platforms that scale.
      </footer>
    </div>
  );
}
