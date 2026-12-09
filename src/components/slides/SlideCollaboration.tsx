"use client";

import React from "react";
import { ReiLogo } from "@/components/ReiLogo";

interface SlideCollaborationProps {
  isActive: boolean;
  logoSrc: string | null;
  onTriggerLogoUpload: () => void;
  onOpenModal: (key: string) => void;
}

export function SlideCollaboration({
  isActive,
  logoSrc,
  onTriggerLogoUpload,
  onOpenModal,
}: SlideCollaborationProps) {
  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      id="slide-6"
      data-hash="collaboration"
    >
      <div className="print-slide-header">
        <span className="mono-tag tag-green">07 / 07 · Collaboration</span>
        <ReiLogo logoSrc={logoSrc} onTriggerUpload={onTriggerLogoUpload} />
      </div>

      <div className="s6-layout">
        {/* HUB BANNER */}
        <div
          className="bento-tile hub-tile"
          style={{
            padding: "26px 32px",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            flexShrink: 0,
          }}
        >
          <div>
            <span
              className="mono-tag tag-dark-green"
              style={{ marginBottom: "8px" }}
            >
              PARTNERING FOR 2027&ndash;2029 &bull; SHARED STEWARDSHIP
            </span>
            <h2 style={{ fontSize: "36px", marginBottom: "6px" }}>
              Advancing Clean Energy at the Speed of Trust
            </h2>
            <p
              style={{
                fontSize: "19px",
                color: "#E6F0F8",
                lineHeight: 1.4,
              }}
            >
              Aligning coalition expertise and catalytic support behind open
              spatial infrastructure and regenerative site models.
            </p>
          </div>
        </div>

        {/* 3 BALANCED COLLABORATION CARDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "18px",
            flex: 1,
            minHeight: 0,
          }}
        >
          <div
            className="bento-tile clickable"
            style={{
              borderTop: "5px solid var(--blue)",
              padding: "24px 26px",
            }}
            onClick={() => onOpenModal("collab-1")}
          >
            <span
              className="mono-tag tag-blue"
              style={{ marginBottom: "12px" }}
            >
              For REI-PH Coalition Members
            </span>
            <h3 className="card-title-lg">
              Co-Design, Validate &amp; Align Field Work
            </h3>
            <p className="card-body-lg">
              Join MVP user-journey mapping, contribute technical/ecological
              validation, and synchronize field work in priority landscapes.
            </p>
            <div className="card-cue">More Info &rarr;</div>
          </div>

          <div
            className="bento-tile clickable"
            style={{
              borderTop: "5px solid var(--eco-teal)",
              padding: "24px 26px",
            }}
            onClick={() => onOpenModal("collab-2")}
          >
            <span
              className="mono-tag tag-teal"
              style={{ marginBottom: "12px" }}
            >
              For Philanthropic &amp; Funding Partners
            </span>
            <h3 className="card-title-lg">
              Catalyze Public-Interest Infrastructure
            </h3>
            <p className="card-body-lg">
              Support open-source spatial governance, community data
              sovereignty, and replicable multi-use planning models.
            </p>
            <div className="card-cue teal-cue">More Info &rarr;</div>
          </div>

          <div
            className="bento-tile clickable"
            style={{
              borderTop: "5px solid var(--green)",
              padding: "24px 26px",
            }}
            onClick={() => onOpenModal("collab-3")}
          >
            <span
              className="mono-tag tag-green"
              style={{ marginBottom: "12px" }}
            >
              Shared 2027 Success Measures
            </span>
            <h3 className="card-title-lg">Measurable Decision Influence</h3>
            <p className="card-body-lg">
              Proven when shared spatial evidence and regenerative multi-use
              models visibly improve siting, CLUPs, and project design.
            </p>
            <div className="card-cue green-cue">More Info &rarr;</div>
          </div>
        </div>
      </div>
    </section>
  );
}
