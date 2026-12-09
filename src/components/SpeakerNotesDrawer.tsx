"use client";

import React from "react";
import { SPEAKER_NOTES } from "@/data/deckData";

interface SpeakerNotesDrawerProps {
  isOpen: boolean;
  currentSlide: number;
  onClose: () => void;
}

export function SpeakerNotesDrawer({
  isOpen,
  currentSlide,
  onClose,
}: SpeakerNotesDrawerProps) {
  return (
    <aside
      className={`notes-drawer${isOpen ? " open" : ""}`}
      id="notesDrawer"
      aria-label="Presenter Speaker Notes"
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(255,255,255,0.16)",
          paddingBottom: "12px",
          marginBottom: "16px",
        }}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "14px",
            color: "#A6F04A",
            textTransform: "uppercase",
            fontWeight: 700,
          }}
        >
          Presenter Notes
        </span>
        <button
          type="button"
          id="closeNotes"
          onClick={onClose}
          aria-label="Close speaker notes"
          style={{
            background: "none",
            border: "none",
            color: "var(--white)",
            fontSize: "24px",
            cursor: "pointer",
            lineHeight: 1,
          }}
        >
          &times;
        </button>
      </div>
      <div
        id="notesBody"
        style={{ fontSize: "17.5px", lineHeight: 1.58, color: "#E6EEF7" }}
        dangerouslySetInnerHTML={{ __html: SPEAKER_NOTES[currentSlide] || "" }}
      />
    </aside>
  );
}
