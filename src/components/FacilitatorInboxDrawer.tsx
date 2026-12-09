"use client";

import React, { useState } from "react";
import { CardFeedbackItem, SLIDES } from "@/data/deckData";

interface FacilitatorInboxDrawerProps {
  isOpen: boolean;
  items: CardFeedbackItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onClearAll: () => void;
  onJumpToCard: (slideIndex: number, cardKey: string) => void;
}

export function FacilitatorInboxDrawer({
  isOpen,
  items,
  onClose,
  onMarkAllRead,
  onClearAll,
  onJumpToCard,
}: FacilitatorInboxDrawerProps) {
  const [copied, setCopied] = useState(false);
  const [clearArmed, setClearArmed] = useState(false);

  const unreadCount = items.filter((i) => !i.read).length;

  const handleCopyAll = () => {
    const formatted = items
      .map((item) => {
        const slideLabel = SLIDES[item.slideIndex]?.navLabel || `Slide ${item.slideIndex + 1}`;
        const who = item.author || "Anonymous";
        return `[${slideLabel} | ${item.cardTitle}] (${item.kind.toUpperCase()} — ${who}): ${item.text}`;
      })
      .join("\n");
    navigator.clipboard?.writeText(formatted).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleClear = () => {
    if (!clearArmed) {
      setClearArmed(true);
      setTimeout(() => setClearArmed(false), 2500);
    } else {
      onClearAll();
      setClearArmed(false);
    }
  };

  return (
    <aside
      className={`notes-drawer${isOpen ? " open" : ""}`}
      id="facilitatorInboxDrawer"
      aria-label="Facilitator Feedback & Questions"
      style={{ width: "470px" }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(255,255,255,0.16)",
          paddingBottom: "12px",
          marginBottom: "14px",
        }}
      >
        <div>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "14px",
              color: "#A6F04A",
              textTransform: "uppercase",
              fontWeight: 700,
              display: "block",
            }}
          >
            Facilitator Prompt Inbox ({items.length})
          </span>
          {unreadCount > 0 && (
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "12px",
                color: "#9CC4FF",
              }}
            >
              {unreadCount} unread
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close facilitator inbox"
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

      {items.length > 0 && (
        <div
          style={{
            display: "flex",
            gap: "8px",
            marginBottom: "14px",
            flexWrap: "wrap",
          }}
        >
          {unreadCount > 0 && (
            <button
              type="button"
              className="util-btn active"
              onClick={onMarkAllRead}
              style={{ fontSize: "12.5px", padding: "5px 10px" }}
            >
              Mark All Read
            </button>
          )}
          <button
            type="button"
            className="util-btn"
            onClick={handleCopyAll}
            style={{ fontSize: "12.5px", padding: "5px 10px" }}
          >
            {copied ? "Copied!" : "Copy All"}
          </button>
          <a
            href={`mailto:j.catalla@forumforthefuture.org?subject=${encodeURIComponent(
              "[REI-PH Deck] Session Questions & Comments Digest"
            )}&body=${encodeURIComponent(
              items
                .map((item) => {
                  const slideLabel =
                    SLIDES[item.slideIndex]?.navLabel ||
                    `Slide ${item.slideIndex + 1}`;
                  const who = item.author || "Anonymous";
                  return `[${slideLabel} | ${item.cardTitle}] (${item.kind.toUpperCase()} — ${who}): ${item.text}`;
                })
                .join("\n\n")
            )}`}
            className="util-btn"
            style={{
              fontSize: "12.5px",
              padding: "5px 10px",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            Email Digest
          </a>
          <button
            type="button"
            className="util-btn"
            onClick={handleClear}
            style={{ fontSize: "12.5px", padding: "5px 10px" }}
          >
            {clearArmed ? "Confirm Clear?" : "Clear All"}
          </button>
        </div>
      )}

      {items.length === 0 ? (
        <p style={{ fontSize: "15.5px", color: "#B8CCE0", lineHeight: 1.5 }}>
          No participant questions or comments yet. When a participant clicks any
          card from Slide 2 onwards and submits a note, it will appear here and
          prompt you immediately.
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {items.map((item) => {
            const slideLabel =
              SLIDES[item.slideIndex]?.navLabel || `Slide ${item.slideIndex + 1}`;
            return (
              <div
                key={item.id}
                style={{
                  background: item.read
                    ? "rgba(255,255,255,0.06)"
                    : "rgba(114,214,0,0.14)",
                  border: item.read
                    ? "1px solid rgba(255,255,255,0.14)"
                    : "1px solid rgba(166,240,74,0.55)",
                  borderRadius: "10px",
                  padding: "12px 14px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "6px",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "12px",
                  }}
                >
                  <span style={{ color: "#A6F04A", fontWeight: 700 }}>
                    {item.kind === "question" ? "QUESTION" : "COMMENT"} &middot;{" "}
                    {slideLabel}
                  </span>
                  <span style={{ color: "#B8CCE0" }}>
                    {new Date(item.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "13.5px",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: "6px",
                  }}
                >
                  {item.cardTitle}{" "}
                  <span style={{ fontWeight: 400, color: "#B8CCE0" }}>
                    — {item.author || "Anonymous"}
                  </span>
                </div>
                <p
                  style={{
                    margin: "0 0 10px 0",
                    fontSize: "15px",
                    lineHeight: 1.45,
                    color: "#E6EEF7",
                  }}
                >
                  {item.text}
                </p>
                <button
                  type="button"
                  onClick={() => onJumpToCard(item.slideIndex, item.cardKey)}
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    color: "#FFFFFF",
                    borderRadius: "6px",
                    padding: "4px 10px",
                    fontSize: "12.5px",
                    fontFamily: "'JetBrains Mono', monospace",
                    cursor: "pointer",
                  }}
                >
                  Open Card &rarr;
                </button>
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}
