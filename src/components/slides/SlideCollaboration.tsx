"use client";

import React, { useEffect, useState } from "react";
import { STORAGE_KEYS } from "@/data/deckData";
import {
  readStorage,
  removeStorage,
  writeStorage,
} from "@/hooks/useDeckStorage";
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
  const [notes, setNotes] = useState("");
  const [savedStatus, setSavedStatus] = useState("Auto-saved");
  const [copied, setCopied] = useState(false);
  const [clearArmed, setClearArmed] = useState(false);

  useEffect(() => {
    const saved = readStorage(STORAGE_KEYS.NOTES);
    if (saved) setNotes(saved);
  }, []);

  const handleNotesChange = (value: string) => {
    setNotes(value);
    writeStorage(STORAGE_KEYS.NOTES, value);
    setSavedStatus("Saved");
  };

  const handleCopyNotes = () => {
    navigator.clipboard?.writeText(notes).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleClearNotes = () => {
    if (!clearArmed) {
      setClearArmed(true);
      setTimeout(() => setClearArmed(false), 2500);
    } else {
      setNotes("");
      removeStorage(STORAGE_KEYS.NOTES);
      setClearArmed(false);
      setSavedStatus("Cleared");
    }
  };

  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      id="slide-5"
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
            padding: "20px 28px",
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
              style={{ marginBottom: "6px" }}
            >
              PARTNERING FOR 2027 &bull; SHARED STEWARDSHIP
            </span>
            <h2 style={{ fontSize: "32px", marginBottom: "4px" }}>
              Advancing Clean Energy at the Speed of Trust
            </h2>
            <p
              style={{
                fontSize: "18px",
                color: "#E6F0F8",
                lineHeight: 1.38,
              }}
            >
              Aligning coalition expertise and catalytic support behind open
              spatial infrastructure and regenerative site models.
            </p>
          </div>
        </div>

        {/* MAIN SPLIT: 3 COLLABORATION CARDS LEFT + LIVE DISCUSSION NOTES RIGHT */}
        <div className="s6-main">
          <div className="s6-cards-col">
            <div
              className="bento-tile clickable"
              style={{
                flex: 1,
                borderLeft: "5px solid var(--blue)",
                padding: "18px 22px",
              }}
              onClick={() => onOpenModal("collab-1")}
            >
              <span
                className="mono-tag tag-blue"
                style={{ marginBottom: "8px" }}
              >
                For REI-PH Coalition Members
              </span>
              <h3 className="card-title">
                Co-Design, Validate &amp; Align Field Work
              </h3>
              <p className="card-body">
                Join MVP user-journey mapping, contribute technical/ecological
                validation, and synchronize field work in priority landscapes.
              </p>
              <div className="card-cue">More Info &rarr;</div>
            </div>

            <div
              className="bento-tile clickable"
              style={{
                flex: 1,
                borderLeft: "5px solid var(--eco-teal)",
                padding: "18px 22px",
              }}
              onClick={() => onOpenModal("collab-2")}
            >
              <span
                className="mono-tag tag-teal"
                style={{ marginBottom: "8px" }}
              >
                For Philanthropic &amp; Funding Partners
              </span>
              <h3 className="card-title">
                Catalyze Public-Interest Infrastructure
              </h3>
              <p className="card-body">
                Support open-source spatial governance, community data
                sovereignty, and replicable multi-use planning models.
              </p>
              <div className="card-cue teal-cue">More Info &rarr;</div>
            </div>

            <div
              className="bento-tile clickable"
              style={{
                flex: 1,
                borderLeft: "5px solid var(--green)",
                padding: "18px 22px",
              }}
              onClick={() => onOpenModal("collab-3")}
            >
              <span
                className="mono-tag tag-green"
                style={{ marginBottom: "8px" }}
              >
                Shared 2027 Success Measures
              </span>
              <h3 className="card-title">Measurable Decision Influence</h3>
              <p className="card-body">
                Proven when shared spatial evidence and regenerative multi-use
                models visibly improve siting, CLUPs, and project design.
              </p>
              <div className="card-cue green-cue">More Info &rarr;</div>
            </div>
          </div>

          {/* LIVE SESSION NOTES TILE */}
          <div
            className="bento-tile"
            style={{
              borderTop: "5px solid var(--eco-teal)",
              padding: "20px 22px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span className="mono-tag tag-teal">
                LIVE DISCUSSION &amp; NOTES
              </span>
              <span
                id="notesSavedBadge"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "13px",
                  color: "var(--green-deep)",
                  fontWeight: 700,
                }}
              >
                {savedStatus}
              </span>
            </div>
            <textarea
              id="liveNotes"
              className="notes-textarea"
              placeholder="Capture joint discussion points, alignment opportunities, and 2027 follow-up actions here..."
              aria-label="Live discussion notes"
              value={notes}
              onChange={(e) => handleNotesChange(e.target.value)}
            />
            <div
              style={{
                display: "flex",
                gap: "10px",
                justifyContent: "flex-end",
              }}
            >
              <button
                type="button"
                className="util-btn"
                id="btnClearNotes"
                onClick={handleClearNotes}
              >
                {clearArmed ? "Confirm?" : "Clear"}
              </button>
              <button
                type="button"
                className="util-btn active"
                id="btnCopyNotes"
                onClick={handleCopyNotes}
              >
                {copied ? "Copied!" : "Copy Notes"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
