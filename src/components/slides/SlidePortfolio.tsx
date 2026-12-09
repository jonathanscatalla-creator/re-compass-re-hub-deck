"use client";

import React from "react";
import { ReiLogo } from "@/components/ReiLogo";

interface SlidePortfolioProps {
  isActive: boolean;
  logoSrc: string | null;
  onTriggerLogoUpload: () => void;
  onOpenModal: (key: string) => void;
}

export function SlidePortfolio({
  isActive,
  logoSrc,
  onTriggerLogoUpload,
  onOpenModal,
}: SlidePortfolioProps) {
  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      id="slide-1"
      data-hash="portfolio"
    >
      <div className="print-slide-header">
        <span className="mono-tag tag-ochre">
          02 / 07 · 6-Prototype Portfolio
        </span>
        <ReiLogo logoSrc={logoSrc} onTriggerUpload={onTriggerLogoUpload} />
      </div>

      <div className="s23-layout">
        {/* HUB BANNER */}
        <div
          className="bento-tile hub-tile"
          style={{
            padding: "20px 28px",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            flexShrink: 0,
            background:
              "linear-gradient(135deg, #192B41 0%, #015193 58%, #155B65 100%)",
          }}
        >
          <div style={{ flex: 1.45 }}>
            <span
              className="mono-tag tag-dark-green"
              style={{ marginBottom: "6px" }}
            >
              REI PHILIPPINES &bull; FULL 6-PROTOTYPE PORTFOLIO &amp; EQUIPMENT WASTE
            </span>
            <h2 style={{ fontSize: "30px", marginBottom: "4px" }}>
              Six Philippine Prototypes Moving from Design to Field Testing
            </h2>
            <p
              style={{
                fontSize: "17px",
                color: "#E6EEF7",
                lineHeight: 1.38,
              }}
            >
              Addressing land &amp; marine competition, ecological/social risk,
              renewable energy equipment waste, community co-ownership, and
              responsible finance&mdash;with a goal to{" "}
              <strong>field-test all 6 and move at least 3 into pilots</strong>.
            </p>
          </div>
          <div
            style={{
              flex: 0.78,
              background: "rgba(255,255,255,0.13)",
              borderRadius: "12px",
              padding: "12px 16px",
              borderLeft: "4px solid var(--green)",
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "12.5px",
                color: "#A6F04A",
                textTransform: "uppercase",
                marginBottom: "3px",
              }}
            >
              Current Stage
            </div>
            <p
              style={{
                fontSize: "15px",
                color: "var(--white)",
                lineHeight: 1.35,
              }}
            >
              Stronger coalition alignment, shared risk framing, and early
              milestones&mdash;moving into field proof before impact at scale.
            </p>
          </div>
        </div>

        {/* 3x2 BENTO GRID OF ALL 6 PROTOTYPES */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "repeat(2, 1fr)",
            gap: "16px",
            flex: 1,
            minHeight: 0,
          }}
        >
          <div
            className="bento-tile clickable"
            style={{ borderTop: "5px solid var(--eco-teal)", padding: "18px 22px" }}
            onClick={() => onOpenModal("pf-1")}
          >
            <span className="mono-tag tag-teal" style={{ marginBottom: "8px" }}>
              01 &middot; Lead Prototype &bull; Site Visit Done
            </span>
            <h3 className="card-title-lg">RE Hub (Shared Land &amp; Marine Use)</h3>
            <p className="card-body">
              Regenerative multi-use models protecting food systems and
              ecosystems. First floating-solar learning visit completed in
              Laguna de Bay.
            </p>
            <div className="card-cue teal-cue">More Info &rarr;</div>
          </div>

          <div
            className="bento-tile clickable"
            style={{ borderTop: "5px solid var(--blue)", padding: "18px 22px" }}
            onClick={() => onOpenModal("pf-2")}
          >
            <span className="mono-tag tag-blue" style={{ marginBottom: "8px" }}>
              02 &middot; Lead Prototype &bull; Beta App Live
            </span>
            <h3 className="card-title-lg">
              RE Compass (Ecological &amp; Social Risk)
            </h3>
            <p className="card-body">
              Open-source siting intelligence connecting with NAMRIA&rsquo;s
              existing government data and standards rather than building a
              standalone platform.
            </p>
            <div className="card-cue">More Info &rarr;</div>
          </div>

          <div
            className="bento-tile clickable"
            style={{ borderTop: "5px solid var(--ochre)", padding: "18px 22px" }}
            onClick={() => onOpenModal("pf-3")}
          >
            <span className="mono-tag tag-ochre" style={{ marginBottom: "8px" }}>
              03 &middot; Lead Prototype &bull; White Paper
            </span>
            <h3 className="card-title-lg">
              Circular RE Futures (Equipment Waste)
            </h3>
            <p className="card-body">
              Planning for solar, wind, and storage equipment waste before it
              overwhelms existing infrastructure. Circular RE Futures white
              paper published.
            </p>
            <div className="card-cue ochre-cue">More Info &rarr;</div>
          </div>

          <div
            className="bento-tile clickable"
            style={{ borderTop: "5px solid var(--green)", padding: "18px 22px" }}
            onClick={() => onOpenModal("pf-4")}
          >
            <span className="mono-tag tag-green" style={{ marginBottom: "8px" }}>
              04 &middot; Community Equity &bull; Scoping
            </span>
            <h3 className="card-title-lg">
              Co-Own Energy Futures (Co-Ownership)
            </h3>
            <p className="card-body">
              Community participation and shared-benefit models&mdash;proposed
              to converge with RE Hub and RE Compass in San Miguel Bay (being
              scoped).
            </p>
            <div className="card-cue green-cue">More Info &rarr;</div>
          </div>

          <div
            className="bento-tile clickable"
            style={{ borderTop: "5px solid var(--climate-blue)", padding: "18px 22px" }}
            onClick={() => onOpenModal("pf-5")}
          >
            <span className="mono-tag tag-climate" style={{ marginBottom: "8px" }}>
              05 &middot; Finance Track &bull; Visayas Pilot
            </span>
            <h3 className="card-title-lg">
              Catalytic Capital for Innovations
            </h3>
            <p className="card-body">
              Directing capital toward promising responsible RE innovations;
              earlier in development with a first pilot opportunity identified
              in the Visayas.
            </p>
            <div className="card-cue">More Info &rarr;</div>
          </div>

          <div
            className="bento-tile clickable"
            style={{ borderTop: "5px solid var(--navy)", padding: "18px 22px" }}
            onClick={() => onOpenModal("pf-6")}
          >
            <span className="mono-tag tag-navy" style={{ marginBottom: "8px" }}>
              06 &middot; Finance Track &bull; Early Stage
            </span>
            <h3 className="card-title-lg">Rural Bank RE Financing</h3>
            <p className="card-body">
              Helping rural banks finance decentralized, community-aligned
              renewable energy projects as part of the six-prototype Philippine
              portfolio.
            </p>
            <div className="card-cue">More Info &rarr;</div>
          </div>
        </div>
      </div>
    </section>
  );
}
