"use client";

import React from "react";
import { MODAL_DATA, SLIDE_MODAL_GROUPS } from "@/data/deckData";

interface SlideDetailModalProps {
  activeModalKey: string | null;
  currentSlide: number;
  onClose: () => void;
  onStep: (dir: -1 | 1) => void;
}

export function SlideDetailModal({
  activeModalKey,
  currentSlide,
  onClose,
  onStep,
}: SlideDetailModalProps) {
  const modal = activeModalKey ? MODAL_DATA[activeModalKey] : null;
  const isOpen = Boolean(modal);

  const group = SLIDE_MODAL_GROUPS[currentSlide] || [];
  const pos = activeModalKey ? group.indexOf(activeModalKey) : -1;
  const hasGroupNav = pos >= 0 && group.length > 1;

  return (
    <div
      className={`modal-backdrop${isOpen ? " open" : ""}`}
      id="modalBackdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box">
        <div className="modal-header">
          <div>
            <div
              id="modalTag"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "13.5px",
                color: "#A6F04A",
                textTransform: "uppercase",
                marginBottom: "6px",
              }}
            >
              {modal?.tag || ""}
            </div>
            <h3
              id="modalTitle"
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "28px",
                fontWeight: 800,
                lineHeight: 1.2,
              }}
            >
              {modal?.title || ""}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            id="modalClose"
            aria-label="Close modal"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <div
          className="modal-body"
          id="modalBody"
          dangerouslySetInnerHTML={{ __html: modal?.body || "" }}
        />

        <div className="modal-footer">
          <span
            id="modalCounter"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "14px",
              color: "var(--muted)",
            }}
          >
            {hasGroupNav
              ? `Card ${pos + 1} of ${group.length} · Slide ${currentSlide + 1}`
              : `Slide ${currentSlide + 1}`}
          </span>
          <div className="modal-nav-group">
            {hasGroupNav && (
              <>
                <button
                  type="button"
                  className="step-btn"
                  id="modalPrev"
                  disabled={pos === 0}
                  onClick={() => onStep(-1)}
                >
                  &larr; Prev Card
                </button>
                <button
                  type="button"
                  className="step-btn"
                  id="modalNext"
                  disabled={pos === group.length - 1}
                  onClick={() => onStep(1)}
                >
                  Next Card &rarr;
                </button>
              </>
            )}
            <button
              type="button"
              className="step-btn primary"
              onClick={onClose}
            >
              Close (Esc)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
