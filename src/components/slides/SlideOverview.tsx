"use client";

import React, { useState } from "react";
import { AUDIENCE_LENS_COPY, AudienceLens } from "@/data/deckData";
import { ReiLogo } from "@/components/ReiLogo";

interface SlideOverviewProps {
  isActive: boolean;
  logoSrc: string | null;
  onTriggerLogoUpload: () => void;
  onOpenModal: (key: string) => void;
}

export function SlideOverview({
  isActive,
  logoSrc,
  onTriggerLogoUpload,
  onOpenModal,
}: SlideOverviewProps) {
  const [lens, setLens] = useState<AudienceLens>("all");

  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      id="slide-0"
      data-hash="overview"
    >
      <div className="print-slide-header">
        <span className="mono-tag tag-navy">01 / 06 · Overview</span>
        <ReiLogo logoSrc={logoSrc} onTriggerUpload={onTriggerLogoUpload} />
      </div>

      <div className="s1-grid">
        {/* HUB HERO TILE */}
        <div
          className="bento-tile hub-tile"
          style={{
            padding: "28px 34px",
            justifyContent: "space-between",
            flex: 0.92,
          }}
        >
          <div>
            <span
              className="mono-tag tag-dark-green"
              style={{ marginBottom: "12px" }}
            >
              REI PHILIPPINES &bull; BRIEFING FOR MEMBERS &amp; TARA CLIMATE
              FOUNDATION
            </span>
            <h1
              style={{
                fontSize: "46px",
                letterSpacing: "-0.4px",
                marginBottom: "10px",
              }}
            >
              From Rapid to Responsible: RE Compass &amp; RE Hub
            </h1>
            <p
              style={{
                fontFamily: "'Nunito Sans', sans-serif",
                fontSize: "20px",
                color: "#E6F0F8",
                lineHeight: 1.42,
                maxWidth: "1240px",
              }}
            >
              Advancing the Philippines&rsquo; <strong>35% RE by 2030</strong>{" "}
              and <strong>50% by 2040</strong> mandate through shared spatial
              intelligence and regenerative multi-use design&mdash;backed by a{" "}
              <strong>50+ organization</strong> coalition.
            </p>
          </div>
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.18)",
              paddingTop: "14px",
              marginTop: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <p
              style={{
                fontSize: "18px",
                color: "var(--atmo-blue)",
                fontWeight: 600,
              }}
            >
              Shifting clean energy from <em>least-cost</em> extraction to{" "}
              <em>most-benefit</em> stewardship.
            </p>
            <span className="mono-tag tag-dark-blue">
              HIGH-LEVEL OVERVIEW &amp; 2027 PLANS
            </span>
          </div>
        </div>

        {/* INTERACTIVE AUDIENCE LENS BAR */}
        <div className="s1-lens-bar">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "13.5px",
                fontWeight: 700,
                color: "var(--muted)",
                textTransform: "uppercase",
              }}
            >
              Lens:
            </span>
            <div className="seg-toggle" id="audienceLensToggle">
              <button
                type="button"
                className={`seg-btn${lens === "all" ? " active" : ""}`}
                onClick={() => setLens("all")}
              >
                All Partners
              </button>
              <button
                type="button"
                className={`seg-btn${lens === "coalition" ? " active" : ""}`}
                onClick={() => setLens("coalition")}
              >
                REI Coalition
              </button>
              <button
                type="button"
                className={`seg-btn${lens === "philanthropy" ? " active" : ""}`}
                onClick={() => setLens("philanthropy")}
              >
                Philanthropic Partners
              </button>
            </div>
          </div>
          <p
            id="audienceLensText"
            style={{
              fontSize: "17px",
              fontWeight: 700,
              color: "var(--navy)",
              lineHeight: 1.35,
              textAlign: "right",
              flex: 1,
            }}
          >
            {AUDIENCE_LENS_COPY[lens]}
          </p>
        </div>

        {/* 3 SPOKE BENTO CARDS */}
        <div className="s1-spokes">
          <div
            className="bento-tile clickable"
            style={{ borderTop: "5px solid var(--ochre)" }}
            onClick={() => onOpenModal("s1-gap")}
          >
            <span
              className="mono-tag tag-ochre"
              style={{ marginBottom: "10px" }}
            >
              01 &middot; The Structural Gap
            </span>
            <h3 className="card-title-lg">Spatial Friction Slows Clean Energy</h3>
            <p className="card-body-lg">
              <strong>56% of CREZ</strong> overlap ancestral domains and{" "}
              <strong>~70 GW</strong> of offshore wind advance without a
              National Marine Spatial Plan.
            </p>
            <div className="card-cue ochre-cue">More Info &rarr;</div>
          </div>

          <div
            className="bento-tile clickable"
            style={{ borderTop: "5px solid var(--blue)" }}
            onClick={() => onOpenModal("s1-compass")}
          >
            <span
              className="mono-tag tag-blue"
              style={{ marginBottom: "10px" }}
            >
              02 &middot; Layer 1 · Spatial Foundation
            </span>
            <h3 className="card-title-lg">RE Compass</h3>
            <p className="card-body-lg">
              Open-source geospatial decision-support platform unifying agency,
              scientific, and community data early in siting.
            </p>
            <div className="card-cue">More Info &rarr;</div>
          </div>

          <div
            className="bento-tile clickable"
            style={{ borderTop: "5px solid var(--eco-teal)" }}
            onClick={() => onOpenModal("s1-hub")}
          >
            <span
              className="mono-tag tag-teal"
              style={{ marginBottom: "10px" }}
            >
              03 &middot; Layer 2 · Site Innovation
            </span>
            <h3 className="card-title-lg">RE Hub</h3>
            <p className="card-body-lg">
              Pre-competitive testing ground proving regenerative co-existence
              across clean energy, ecosystems, and local livelihoods.
            </p>
            <div className="card-cue teal-cue">More Info &rarr;</div>
          </div>
        </div>
      </div>
    </section>
  );
}
