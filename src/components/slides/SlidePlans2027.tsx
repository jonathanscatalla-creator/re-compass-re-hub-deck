"use client";

import React, { useState } from "react";
import { ReiLogo } from "@/components/ReiLogo";

interface SlidePlans2027Props {
  isActive: boolean;
  logoSrc: string | null;
  onTriggerLogoUpload: () => void;
  onOpenModal: (key: string) => void;
}

type WorkstreamFilter = "all" | "compass" | "hub";
type HorizonFilter = "full" | "h1" | "h2";

export function SlidePlans2027({
  isActive,
  logoSrc,
  onTriggerLogoUpload,
  onOpenModal,
}: SlidePlans2027Props) {
  const [ws, setWs] = useState<WorkstreamFilter>("all");
  const [horizon, setHorizon] = useState<HorizonFilter>("full");

  const planClass = (
    cardWs: "compass" | "hub",
    cardH: "h1" | "h2" | "both"
  ) => {
    const wsMatch = ws === "all" || cardWs === ws;
    const hMatch = horizon === "full" || cardH === "both" || cardH === horizon;
    const active = wsMatch && hMatch;
    const hasFilter = ws !== "all" || horizon !== "full";

    if (!active) return "bento-tile clickable plan-card dimmed";
    if (hasFilter) return "bento-tile clickable plan-card highlighted";
    return "bento-tile clickable plan-card";
  };

  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      id="slide-5"
      data-hash="plans-2027"
    >
      <div className="print-slide-header">
        <span className="mono-tag tag-blue">06 / 07 · 2027–2029 Horizon</span>
        <ReiLogo logoSrc={logoSrc} onTriggerUpload={onTriggerLogoUpload} />
      </div>

      <div className="s5-layout">
        {/* 2027–2029 INSTITUTIONAL HORIZON & SECRETARIAT ROLE BANNER */}
        <div
          className="bento-tile hub-tile"
          style={{
            padding: "14px 24px",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
            flexShrink: 0,
            background: "linear-gradient(135deg, #192B41 0%, #015193 100%)",
          }}
        >
          <div style={{ flex: 1.5 }}>
            <span
              className="mono-tag tag-dark-green"
              style={{ marginBottom: "4px" }}
            >
              2027&ndash;2029 INSTITUTIONAL HORIZON &bull; FROM PROTOTYPES TO SUSTAINED USE
            </span>
            <p
              style={{
                fontSize: "16.5px",
                color: "#E6F0F8",
                lineHeight: 1.35,
                margin: 0,
              }}
            >
              Building a lasting institutional presence that puts{" "}
              <strong>RE Hub, RE Compass, and Circular RE Futures</strong>{" "}
              into sustained use across priority Philippine landscapes.
            </p>
          </div>
          <div
            style={{
              flex: 0.9,
              background: "rgba(255,255,255,0.12)",
              borderRadius: "10px",
              padding: "10px 14px",
              borderLeft: "4px solid var(--green)",
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "12px",
                color: "#A6F04A",
                textTransform: "uppercase",
                marginBottom: "2px",
              }}
            >
              REI Secretariat &amp; Partners
            </div>
            <p
              style={{
                fontSize: "14.5px",
                color: "var(--white)",
                lineHeight: 1.32,
                margin: 0,
              }}
            >
              <strong>REI Secretariat</strong> coordinates the work while
              regional &amp; institutional partners put tools into practice.
            </p>
          </div>
        </div>

        {/* DUAL FILTER BAR: WORKSTREAM + HORIZON */}
        <div className="s5-filters">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "13.5px",
                fontWeight: 700,
                color: "var(--muted)",
                textTransform: "uppercase",
              }}
            >
              Workstream:
            </span>
            <div className="seg-toggle" id="wsFilterToggle">
              {(
                [
                  ["all", "All"],
                  ["compass", "RE Compass"],
                  ["hub", "RE Hub"],
                ] as [WorkstreamFilter, string][]
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={`seg-btn${ws === value ? " active" : ""}`}
                  onClick={() => setWs(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "13.5px",
                fontWeight: 700,
                color: "var(--muted)",
                textTransform: "uppercase",
              }}
            >
              Horizon:
            </span>
            <div className="seg-toggle" id="horizonFilterToggle">
              {(
                [
                  ["full", "Full 2027"],
                  ["h1", "H1 2027"],
                  ["h2", "H2 2027"],
                ] as [HorizonFilter, string][]
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={`seg-btn${horizon === value ? " active" : ""}`}
                  onClick={() => setHorizon(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* TWO BALANCED COLUMNS (3 CARDS EACH) */}
        <div className="s5-cols">
          {/* LEFT COLUMN: RE COMPASS 2027 */}
          <div className="plan-col">
            <div className="plan-col-header">
              <span>RE Compass &middot; 2027 Plans</span>
              <span className="mono-tag tag-blue">Spatial Infrastructure</span>
            </div>

            <div
              className={planClass("compass", "h1")}
              style={{ borderLeft: "5px solid var(--blue)" }}
              onClick={() => onOpenModal("plan-rc-1")}
            >
              <span
                className="mono-tag tag-blue"
                style={{ marginBottom: "8px" }}
              >
                H1 2027 &middot; User-Centered MVP
              </span>
              <h3 className="card-title">Customer Journey Mapping &amp; MVP</h3>
              <p className="card-body">
                Validate decision workflows across communities, LGUs, agencies,
                and developers to anchor MVP features.
              </p>
              <div className="card-cue">More Info &rarr;</div>
            </div>

            <div
              className={planClass("compass", "both")}
              style={{ borderLeft: "5px solid var(--climate-blue)" }}
              onClick={() => onOpenModal("plan-rc-2")}
            >
              <span
                className="mono-tag tag-climate"
                style={{ marginBottom: "8px" }}
              >
                2027 &middot; Institutional Data Governance
              </span>
              <h3 className="card-title">
                NAMRIA &amp; Agency Interoperability
              </h3>
              <p className="card-body">
                Formalize GeoPH Thematic Node hosting, 4-tier confidentiality
                rules, and cross-agency data feeds.
              </p>
              <div className="card-cue">More Info &rarr;</div>
            </div>

            <div
              className={planClass("compass", "h2")}
              style={{ borderLeft: "5px solid var(--navy)" }}
              onClick={() => onOpenModal("plan-rc-3")}
            >
              <span
                className="mono-tag tag-navy"
                style={{ marginBottom: "8px" }}
              >
                H2 2027 &middot; Priority Corridor Proof
              </span>
              <h3 className="card-title">
                San Miguel Bay &amp; Priority Pilots
              </h3>
              <p className="card-body">
                Deploy participatory mapping and spatial screening in priority
                corridors, measured by decision influence.
              </p>
              <div className="card-cue">More Info &rarr;</div>
            </div>
          </div>

          {/* RIGHT COLUMN: RE HUB 2027 */}
          <div className="plan-col">
            <div className="plan-col-header">
              <span>RE Hub &middot; 2027 Plans</span>
              <span className="mono-tag tag-teal">Regenerative Innovation</span>
            </div>

            <div
              className={planClass("hub", "h1")}
              style={{ borderLeft: "5px solid var(--eco-teal)" }}
              onClick={() => onOpenModal("plan-rh-1")}
            >
              <span
                className="mono-tag tag-teal"
                style={{ marginBottom: "8px" }}
              >
                H1 2027 &middot; Methodological Rigor
              </span>
              <h3 className="card-title">
                Learning Framework v2 &amp; Science
              </h3>
              <p className="card-body">
                Codify standardized engagement protocols and formalize
                scientific partnerships with IUCN and SUCs.
              </p>
              <div className="card-cue teal-cue">More Info &rarr;</div>
            </div>

            <div
              className={planClass("hub", "both")}
              style={{ borderLeft: "5px solid var(--green)" }}
              onClick={() => onOpenModal("plan-rh-2")}
            >
              <span
                className="mono-tag tag-green"
                style={{ marginBottom: "8px" }}
              >
                2027 &middot; Multi-Site Delivery
              </span>
              <h3 className="card-title">
                4-Site Portfolio &amp; SMB Flagship
              </h3>
              <p className="card-body">
                Launch unified San Miguel Bay implementation alongside a
                diversified 4-site testing portfolio.
              </p>
              <div className="card-cue green-cue">More Info &rarr;</div>
            </div>

            <div
              className={planClass("hub", "h2")}
              style={{ borderLeft: "5px solid var(--ochre)" }}
              onClick={() => onOpenModal("plan-rh-3")}
            >
              <span
                className="mono-tag tag-ochre"
                style={{ marginBottom: "8px" }}
              >
                H2 2027 &middot; Municipal Empowerment
              </span>
              <h3 className="card-title">
                LGU Playbook &amp; Multi-Use Standards
              </h3>
              <p className="card-body">
                Equip coastal and island LGUs with CLUP-aligned negotiation
                tools and multi-use guidelines.
              </p>
              <div className="card-cue ochre-cue">More Info &rarr;</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
