"use client";

import React, { useState } from "react";
import { CardFeedbackItem, MODAL_DATA, SLIDE_MODAL_GROUPS } from "@/data/deckData";

interface SlideDetailModalProps {
  activeModalKey: string | null;
  currentSlide: number;
  feedbackItems: CardFeedbackItem[];
  onSubmitFeedback: (payload: {
    slideIndex: number;
    cardKey: string;
    cardTitle: string;
    kind: "question" | "comment";
    author: string;
    text: string;
  }) => void;
  onClose: () => void;
  onStep: (dir: -1 | 1) => void;
}

export function SlideDetailModal({
  activeModalKey,
  currentSlide,
  feedbackItems,
  onSubmitFeedback,
  onClose,
  onStep,
}: SlideDetailModalProps) {
  const [kind, setKind] = useState<"question" | "comment">("question");
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [justSubmitted, setJustSubmitted] = useState(false);

  const modal = activeModalKey ? MODAL_DATA[activeModalKey] : null;
  const isOpen = Boolean(modal);
  const canComment = currentSlide >= 1 && Boolean(activeModalKey && modal);

  const group = SLIDE_MODAL_GROUPS[currentSlide] || [];
  const pos = activeModalKey ? group.indexOf(activeModalKey) : -1;
  const hasGroupNav = pos >= 0 && group.length > 1;

  const cardFeedback = activeModalKey
    ? feedbackItems.filter((item) => item.cardKey === activeModalKey)
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalKey || !modal) return;
    const trimmed = text.trim();
    if (!trimmed) return;

    onSubmitFeedback({
      slideIndex: currentSlide,
      cardKey: activeModalKey,
      cardTitle: modal.title,
      kind,
      author: author.trim(),
      text: trimmed,
    });

    setText("");
    setJustSubmitted(true);
    setTimeout(() => setJustSubmitted(false), 2200);
  };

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
      <div className="modal-box" style={{ maxHeight: "920px", display: "flex", flexDirection: "column" }}>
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

        <div style={{ overflowY: "auto", flex: 1 }}>
          <div
            className="modal-body"
            id="modalBody"
            dangerouslySetInnerHTML={{ __html: modal?.body || "" }}
          />

          {canComment && (
            <div
              style={{
                borderTop: "1px solid #E3DDD2",
                padding: "18px 28px 22px",
                background: "#FAF6EE",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    color: "#015193",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                  }}
                >
                  Participant Question or Comment
                </span>
                <div className="seg-toggle" role="group" aria-label="Feedback type">
                  <button
                    type="button"
                    className={`seg-btn${kind === "question" ? " active" : ""}`}
                    onClick={() => setKind("question")}
                    style={{ padding: "4px 12px", fontSize: "13px" }}
                  >
                    Question
                  </button>
                  <button
                    type="button"
                    className={`seg-btn${kind === "comment" ? " active" : ""}`}
                    onClick={() => setKind("comment")}
                    style={{ padding: "4px 12px", fontSize: "13px" }}
                  >
                    Comment
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your name / organization (optional — leave blank to stay anonymous)"
                  aria-label="Your name or organization (optional)"
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: "8px",
                    border: "1px solid #D4CEC2",
                    background: "#FFFFFF",
                    fontSize: "14.5px",
                    color: "#192B41",
                    fontFamily: "'Nunito Sans', sans-serif",
                  }}
                />
                <textarea
                  rows={2}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={
                    kind === "question"
                      ? "Type your question for the facilitator..."
                      : "Share a comment, insight, or suggestion on this topic..."
                  }
                  aria-label="Question or comment text"
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #D4CEC2",
                    background: "#FFFFFF",
                    fontSize: "15px",
                    color: "#192B41",
                    fontFamily: "'Nunito Sans', sans-serif",
                    resize: "vertical",
                  }}
                />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "12.5px",
                      color: justSubmitted ? "#3D7A00" : "#5D6D7E",
                      fontWeight: justSubmitted ? 700 : 600,
                    }}
                  >
                    {justSubmitted
                      ? "Saved & facilitator notified!"
                      : "Stored locally & alerts the facilitator"}
                  </span>
                  <button
                    type="submit"
                    className="step-btn primary"
                    disabled={!text.trim()}
                    style={{ padding: "7px 18px", fontSize: "14px" }}
                  >
                    Send {kind === "question" ? "Question" : "Comment"}
                  </button>
                </div>
              </form>

              {cardFeedback.length > 0 && (
                <div style={{ marginTop: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "#5D6D7E",
                      textTransform: "uppercase",
                    }}
                  >
                    Submitted on this card ({cardFeedback.length})
                  </div>
                  {cardFeedback.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        background: "#FFFFFF",
                        border: "1px solid #E3DDD2",
                        borderLeft: `4px solid ${item.kind === "question" ? "#004FFF" : "#015193"}`,
                        borderRadius: "8px",
                        padding: "9px 12px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "8px",
                          marginBottom: "4px",
                          fontSize: "12.5px",
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        <span style={{ fontWeight: 700, color: item.kind === "question" ? "#004FFF" : "#015193" }}>
                          {item.kind === "question" ? "QUESTION" : "COMMENT"} &middot;{" "}
                          {item.author || "Anonymous"}
                        </span>
                        <span style={{ color: "#7B8794" }}>
                          {new Date(item.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <p style={{ margin: 0, fontSize: "14.5px", color: "#192B41", lineHeight: 1.4 }}>
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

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
