"use client";

import React, { useState } from "react";
import { ReiLogo } from "@/components/ReiLogo";

interface SlideSynergyProps {
  isActive: boolean;
  logoSrc: string | null;
  onTriggerLogoUpload: () => void;
  onOpenModal: (key: string) => void;
}

type GeoFilter = "all" | "smb" | "guimaras" | "laguna" | "agro";

export function SlideSynergy({
  isActive,
  logoSrc,
  onTriggerLogoUpload,
  onOpenModal,
}: SlideSynergyProps) {
  const [geo, setGeo] = useState<GeoFilter>("all");

  const cardClass = (cardGeo: Exclude<GeoFilter, "all">) => {
    if (geo === "all") return "bento-tile clickable";
    return `bento-tile clickable ${geo === cardGeo ? "highlighted" : "dimmed"}`;
  };

  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      id="slide-3"
      data-hash="synergy"
    >
      <div className="print-slide-header">
        <span className="mono-tag tag-green">
          05 / 07 · Synergy &amp; Landscapes
        </span>
        <ReiLogo logoSrc={logoSrc} onTriggerUpload={onTriggerLogoUpload} />
      </div>

      <div className="s4-layout">
        {/* HUB FLOW DIAGRAM */}
        <div className="bento-tile hub-tile hub-synergy s4-flow-hub">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span className="mono-tag tag-dark-green">
              PORTFOLIO CONVERGENCE &bull; LAYERED SYSTEM DESIGN
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "13.5px",
                color: "#D4ECF7",
              }}
            >
              Where to Build &rarr; How to Co-Design &rarr; Shared Value
            </span>
          </div>
          <div className="s4-flow-row">
            <div className="s4-flow-node">
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "12.5px",
                  color: "#A6F04A",
                  fontWeight: 700,
                  marginBottom: "3px",
                }}
              >
                01 &middot; RE COMPASS
              </div>
              <div
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "var(--white)",
                  marginBottom: "3px",
                }}
              >
                Spatial Baseline
              </div>
              <div style={{ fontSize: "15.5px", color: "#E6EEF7" }}>
                Shared risk, tenure &amp; ecological maps.
              </div>
            </div>
            <div className="s4-flow-arrow">&rarr;</div>
            <div className="s4-flow-node">
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "12.5px",
                  color: "#A6F04A",
                  fontWeight: 700,
                  marginBottom: "3px",
                }}
              >
                02 &middot; RE HUB
              </div>
              <div
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "var(--white)",
                  marginBottom: "3px",
                }}
              >
                Multi-Use Design
              </div>
              <div style={{ fontSize: "15.5px", color: "#E6EEF7" }}>
                Regenerative land &amp; marine models.
              </div>
            </div>
            <div className="s4-flow-arrow">&rarr;</div>
            <div className="s4-flow-node">
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "12.5px",
                  color: "#A6F04A",
                  fontWeight: 700,
                  marginBottom: "3px",
                }}
              >
                03 &middot; CO-OWN &amp; FINANCE
              </div>
              <div
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "var(--white)",
                  marginBottom: "3px",
                }}
              >
                Durable Equity
              </div>
              <div style={{ fontSize: "15.5px", color: "#E6EEF7" }}>
                Community agency &amp; ESG capital.
              </div>
            </div>
          </div>
        </div>

        {/* LANDSCAPE FILTER BAR */}
        <div className="s4-filter-bar">
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "13.5px",
                fontWeight: 700,
                color: "var(--muted)",
                textTransform: "uppercase",
              }}
            >
              Landscape Filter:
            </span>
            <div className="seg-toggle" id="geoFilterToggle">
              {(
                [
                  ["all", "All Landscapes"],
                  ["smb", "San Miguel Bay"],
                  ["guimaras", "Guimaras Strait"],
                  ["laguna", "Laguna de Bay"],
                  ["agro", "Mindanao & LGUs"],
                ] as [GeoFilter, string][]
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={`seg-btn${geo === value ? " active" : ""}`}
                  onClick={() => setGeo(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "13px",
              color: "var(--muted)",
              fontWeight: 700,
            }}
          >
            4 Priority Testbeds
          </span>
        </div>

        {/* 2x2 PRIORITY LANDSCAPE CARDS */}
        <div className="s4-pilots-grid">
          <div
            className={cardClass("smb")}
            style={{ borderLeft: "5px solid var(--blue)" }}
            onClick={() => onOpenModal("geo-smb")}
          >
            <span
              className="mono-tag tag-blue"
              style={{ marginBottom: "8px" }}
            >
              Offshore Wind Flagship &bull; Multi-Prototype
            </span>
            <h3 className="card-title-lg">
              San Miguel Bay (Integrated Flagship)
            </h3>
            <p className="card-body">
              Unites RE Compass fisheries mapping, RE Hub marine spatial
              planning, and Co-Own community benefit-sharing.
            </p>
            <div className="card-cue">More Info &rarr;</div>
          </div>

          <div
            className={cardClass("guimaras")}
            style={{ borderLeft: "5px solid var(--climate-blue)" }}
            onClick={() => onOpenModal("geo-guimaras")}
          >
            <span
              className="mono-tag tag-climate"
              style={{ marginBottom: "8px" }}
            >
              Offshore Wind Corridor
            </span>
            <h3 className="card-title-lg">Guimaras Strait (OSW Corridor)</h3>
            <p className="card-body">
              Ecological, artisanal fisheries, and social sensitivity mapping
              guiding responsible offshore wind siting.
            </p>
            <div className="card-cue">More Info &rarr;</div>
          </div>

          <div
            className={cardClass("laguna")}
            style={{ borderLeft: "5px solid var(--eco-teal)" }}
            onClick={() => onOpenModal("geo-laguna")}
          >
            <span
              className="mono-tag tag-teal"
              style={{ marginBottom: "8px" }}
            >
              Floating Solar Testbed
            </span>
            <h3 className="card-title-lg">
              Laguna de Bay (FPV &amp; Aquavoltaics)
            </h3>
            <p className="card-body">
              Empirical lake carrying-capacity monitoring, fisherfolk inclusion,
              and SUC/IUCN technical collaboration.
            </p>
            <div className="card-cue teal-cue">More Info &rarr;</div>
          </div>

          <div
            className={cardClass("agro")}
            style={{ borderLeft: "5px solid var(--green)" }}
            onClick={() => onOpenModal("geo-agro")}
          >
            <span
              className="mono-tag tag-green"
              style={{ marginBottom: "8px" }}
            >
              Agro-Fishery &amp; Municipal Track
            </span>
            <h3 className="card-title-lg">
              Mindanao &amp; Coastal/Island LGUs
            </h3>
            <p className="card-body">
              Productive RE in agro-fishery systems, Solar Gulayan agrivoltaics,
              and LGU negotiation playbooks.
            </p>
            <div className="card-cue green-cue">More Info &rarr;</div>
          </div>
        </div>
      </div>
    </section>
  );
}
