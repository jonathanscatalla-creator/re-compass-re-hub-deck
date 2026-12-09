"use client";

import React, { useState } from "react";
import { AUDIENCE_LENS_COPY, AudienceLens } from "@/data/deckData";
import { ReiLogo } from "@/components/ReiLogo";

interface SlideOverviewProps {
  isActive: boolean;
  logoSrc: string | null;
  isFacilitator: boolean;
  onTriggerLogoUpload: () => void;
  onOpenModal: (key: string) => void;
  onOpenFacilitatorLogin: () => void;
}

export function SlideOverview({
  isActive,
  logoSrc,
  isFacilitator,
  onTriggerLogoUpload,
  onOpenModal,
  onOpenFacilitatorLogin,
}: SlideOverviewProps) {
  const [lens, setLens] = useState<AudienceLens>("all");

  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      id="slide-0"
      data-hash="overview"
    >
      <div className="print-slide-header">
        <span className="mono-tag tag-navy">01 / 07 · Overview &amp; REI History</span>
        <ReiLogo logoSrc={logoSrc} onTriggerUpload={onTriggerLogoUpload} />
      </div>

      <div className="s1-grid">
        {/* HUB HERO TILE */}
        <div
          className="bento-tile hub-tile"
          style={{
            padding: "24px 32px",
            justifyContent: "space-between",
            flex: 0.96,
          }}
        >
          <div>
            <span
              className="mono-tag tag-dark-green"
              style={{ marginBottom: "10px" }}
            >
              REI PHILIPPINES &bull; LAUNCHED INDIA 2021 &middot; PHILIPPINES 2023 &middot; 50+ ORGANIZATIONS
            </span>
            <h1
              style={{
                fontSize: "44px",
                letterSpacing: "-0.4px",
                marginBottom: "8px",
              }}
            >
              From Rapid to Responsible: RE Compass &amp; RE Hub
            </h1>
            <p
              style={{
                fontFamily: "'Nunito Sans', sans-serif",
                fontSize: "19px",
                color: "#E6F0F8",
                lineHeight: 1.4,
                maxWidth: "1260px",
              }}
            >
              Advancing the Philippines&rsquo; <strong>35% RE by 2030</strong>{" "}
              and <strong>50% by 2040</strong> mandate by uniting developers,
              financiers, manufacturers, buyers, civil society, and policymakers
              to address community, ecological, and equipment-waste risks from
              the start.
            </p>
          </div>
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.18)",
              paddingTop: "12px",
              marginTop: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <p
              style={{
                fontSize: "16.5px",
                color: "var(--atmo-blue)",
                fontWeight: 600,
              }}
            >
              <strong>Philippines-First Regional Strategy:</strong> Demonstrating
              what works in PH to inform Southeast Asia&mdash;exploring
              Singapore-based financiers, buyers &amp; infrastructure, with
              Indonesia or Malaysia as possible future initiatives.
            </p>
            <span className="mono-tag tag-dark-blue" style={{ flexShrink: 0 }}>
              OVERVIEW &amp; 2027&ndash;2029 PLANS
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

      {!isFacilitator && (
        <button
          type="button"
          onClick={onOpenFacilitatorLogin}
          aria-label="Facilitator login"
          style={{
            position: "absolute",
            right: "18px",
            bottom: "10px",
            background: "transparent",
            border: "none",
            color: "rgba(25, 43, 65, 0.38)",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11.5px",
            fontWeight: 600,
            letterSpacing: "0.03em",
            cursor: "pointer",
            padding: "4px 8px",
            borderRadius: "6px",
          }}
        >
          Facilitator
        </button>
      )}
    </section>
  );
}
