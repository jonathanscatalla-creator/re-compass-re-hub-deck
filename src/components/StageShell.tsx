"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  CardFeedbackItem,
  SLIDES,
  SLIDE_MODAL_GROUPS,
  STORAGE_KEYS,
} from "@/data/deckData";
import { useStageScale } from "@/hooks/useStageScale";
import {
  readImageFile,
  readStorage,
  removeStorage,
  writeStorage,
} from "@/hooks/useDeckStorage";
import { ReiLogo } from "@/components/ReiLogo";
import { SlideDetailModal } from "@/components/SlideDetailModal";
import { SpeakerNotesDrawer } from "@/components/SpeakerNotesDrawer";
import { FacilitatorInboxDrawer } from "@/components/FacilitatorInboxDrawer";
import { SlideOverview } from "@/components/slides/SlideOverview";
import { SlidePortfolio } from "@/components/slides/SlidePortfolio";
import { SlideReCompass } from "@/components/slides/SlideReCompass";
import { SlideReHub } from "@/components/slides/SlideReHub";
import { SlideSynergy } from "@/components/slides/SlideSynergy";
import { SlidePlans2027 } from "@/components/slides/SlidePlans2027";
import { SlideCollaboration } from "@/components/slides/SlideCollaboration";

function parseFeedback(raw: string | null): CardFeedbackItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const FACILITATOR_SESSION_KEY = "rei_ph_facilitator_auth_v1";
const LIVE_SESSION_STORAGE_KEY = "rei_ph_live_session_v1";
const FACILITATOR_CODE = "REI2026";

interface LiveSession {
  live: boolean;
  maxSlide: number;
}

export function StageShell() {
  const stageRef = useRef<HTMLDivElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeModalKey, setActiveModalKey] = useState<string | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [printMode, setPrintMode] = useState(false);
  const [logoSrc, setLogoSrc] = useState<string | null>(null);

  const [isFacilitator, setIsFacilitator] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [loginError, setLoginError] = useState(false);

  const [liveSession, setLiveSession] = useState<LiveSession>({
    live: false,
    maxSlide: SLIDES.length - 1,
  });

  const [feedbackItems, setFeedbackItems] = useState<CardFeedbackItem[]>([]);
  const [facilitatorToast, setFacilitatorToast] =
    useState<CardFeedbackItem | null>(null);

  useStageScale(stageRef, printMode);

  // Sync print-mode class on document.body
  useEffect(() => {
    document.body.classList.toggle("print-mode", printMode);
    return () => {
      document.body.classList.remove("print-mode");
    };
  }, [printMode]);

  // Hydrate logo, feedback items, facilitator session, ?print=1, URL hash, and cross-tab storage sync
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(FACILITATOR_SESSION_KEY) === "1") {
        setIsFacilitator(true);
      }
    } catch {
      // Ignore storage errors
    }

    const savedLogo = readStorage(STORAGE_KEYS.LOGO);
    if (savedLogo) setLogoSrc(savedLogo);

    const savedFeedback = parseFeedback(readStorage(STORAGE_KEYS.CARD_COMMENTS));
    if (savedFeedback.length > 0) setFeedbackItems(savedFeedback);

    const params = new URLSearchParams(window.location.search);
    if (params.get("print") === "1") {
      setPrintMode(true);
    }

    const syncHash = () => {
      const hash = window.location.hash.replace("#", "");
      const idx = SLIDES.findIndex((s) => s.hash === hash);
      if (idx >= 0) setCurrentSlide(idx);
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.CARD_COMMENTS) {
        const updated = parseFeedback(e.newValue);
        setFeedbackItems(updated);
        if (updated.length > 0 && !updated[0].read) {
          setFacilitatorToast(updated[0]);
        }
      }
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const followLiveRef = useRef(true);

  const broadcastLiveSession = useCallback((live: boolean, maxSlide: number) => {
    const next: LiveSession = { live, maxSlide };
    setLiveSession(next);
    writeStorage(LIVE_SESSION_STORAGE_KEY, JSON.stringify(next));
    fetch("/api/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: FACILITATOR_CODE, live, maxSlide }),
    }).catch(() => {});
  }, []);

  // Poll /api/session for real-time facilitator progress when viewing as participant
  useEffect(() => {
    if (isFacilitator) return;

    const applySession = (data: LiveSession) => {
      setLiveSession(data);
      if (data.live) {
        setCurrentSlide((prev) => {
          if (followLiveRef.current || prev > data.maxSlide) {
            followLiveRef.current = true;
            return data.maxSlide;
          }
          return prev;
        });
      }
    };

    const fetchSession = () => {
      fetch("/api/session", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data && typeof data.live === "boolean" && typeof data.maxSlide === "number") {
            applySession({ live: data.live, maxSlide: data.maxSlide });
          }
        })
        .catch(() => {});
    };

    // Hydrate from localStorage first for instant same-browser sync
    const localRaw = readStorage(LIVE_SESSION_STORAGE_KEY);
    if (localRaw) {
      try {
        const parsed = JSON.parse(localRaw) as LiveSession;
        if (typeof parsed.live === "boolean" && typeof parsed.maxSlide === "number") {
          applySession(parsed);
        }
      } catch {
        // Ignore parse error
      }
    }

    fetchSession();
    const interval = setInterval(fetchSession, 2500);

    const onStorageSync = (e: StorageEvent) => {
      if (e.key === LIVE_SESSION_STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as LiveSession;
          if (typeof parsed.live === "boolean" && typeof parsed.maxSlide === "number") {
            applySession(parsed);
          }
        } catch {
          // Ignore parse error
        }
      }
    };

    window.addEventListener("storage", onStorageSync);
    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", onStorageSync);
    };
  }, [isFacilitator]);

  const maxAllowedSlide = isFacilitator
    ? SLIDES.length - 1
    : liveSession.live
      ? liveSession.maxSlide
      : SLIDES.length - 1;

  const goToSlide = useCallback(
    (idx: number, updateHash = true) => {
      if (idx < 0 || idx >= SLIDES.length) return;
      if (!isFacilitator && liveSession.live && idx > liveSession.maxSlide) {
        return;
      }
      if (!isFacilitator && liveSession.live) {
        followLiveRef.current = idx === liveSession.maxSlide;
      }
      setCurrentSlide(idx);
      if (updateHash && typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${SLIDES[idx].hash}`);
      }
      if (isFacilitator) {
        broadcastLiveSession(true, idx);
      }
    },
    [broadcastLiveSession, isFacilitator, liveSession.live, liveSession.maxSlide]
  );

  const jumpToLiveSlide = useCallback(() => {
    if (!liveSession.live) return;
    followLiveRef.current = true;
    setCurrentSlide(liveSession.maxSlide);
    if (typeof window !== "undefined") {
      window.history.replaceState(
        null,
        "",
        `#${SLIDES[liveSession.maxSlide].hash}`
      );
    }
  }, [liveSession.live, liveSession.maxSlide]);

  const openModal = useCallback((key: string) => {
    setActiveModalKey(key);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModalKey(null);
  }, []);

  const stepModal = useCallback(
    (dir: -1 | 1) => {
      setActiveModalKey((prev) => {
        if (!prev) return null;
        const group = SLIDE_MODAL_GROUPS[currentSlide] || [];
        const pos = group.indexOf(prev);
        const nextPos = pos + dir;
        if (nextPos >= 0 && nextPos < group.length) {
          return group[nextPos];
        }
        return prev;
      });
    },
    [currentSlide]
  );

  const handleSubmitFeedback = useCallback(
    (payload: {
      slideIndex: number;
      cardKey: string;
      cardTitle: string;
      kind: "question" | "comment";
      author: string;
      text: string;
    }) => {
      const newItem: CardFeedbackItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        ...payload,
        createdAt: new Date().toISOString(),
        read: false,
      };

      setFeedbackItems((prev) => {
        const next = [newItem, ...prev];
        writeStorage(STORAGE_KEYS.CARD_COMMENTS, JSON.stringify(next));
        return next;
      });

      setFacilitatorToast(newItem);

      const slideLabel =
        SLIDES[payload.slideIndex]?.navLabel ||
        `Slide ${payload.slideIndex + 1}`;
      const authorLabel = payload.author || "Anonymous";
      const subject = `[REI-PH Deck] New Question/Comment on ${slideLabel}: ${payload.cardTitle}`;

      // Send directly from the browser so FormSubmit receives the real Origin/Referer headers
      fetch("https://formsubmit.co/ajax/j.catalla@forumforthefuture.org", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: subject,
          _template: "table",
          _captcha: "false",
          Slide: slideLabel,
          Card: payload.cardTitle,
          From: authorLabel,
          Message: payload.text,
          "Submitted At": newItem.createdAt,
        }),
      }).catch(() => {
        // Local storage & facilitator prompt remain active even if offline
      });
    },
    []
  );

  const handleMarkAllRead = useCallback(() => {
    setFeedbackItems((prev) => {
      const next = prev.map((item) => ({ ...item, read: true }));
      writeStorage(STORAGE_KEYS.CARD_COMMENTS, JSON.stringify(next));
      return next;
    });
    setFacilitatorToast(null);
  }, []);

  const handleClearAllFeedback = useCallback(() => {
    setFeedbackItems([]);
    removeStorage(STORAGE_KEYS.CARD_COMMENTS);
    setFacilitatorToast(null);
  }, []);

  const handleJumpToCard = useCallback(
    (slideIndex: number, cardKey: string) => {
      setInboxOpen(false);
      goToSlide(slideIndex);
      setActiveModalKey(cardKey);
    },
    [goToSlide]
  );

  const togglePrint = useCallback(() => {
    setPrintMode((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => window.print(), 200);
      }
      return next;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const triggerLogoUpload = useCallback(() => {
    logoInputRef.current?.click();
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "TEXTAREA" || target.tagName === "INPUT")
      ) {
        return;
      }

      if (e.key === "Escape") {
        setActiveModalKey(null);
        setNotesOpen(false);
        setInboxOpen(false);
        setLoginModalOpen(false);
        return;
      }

      if (activeModalKey) {
        if (e.key === "ArrowRight") stepModal(1);
        if (e.key === "ArrowLeft") stepModal(-1);
        return;
      }

      if (!isFacilitator) return;

      if (e.key === " " || e.key === "ArrowRight") {
        e.preventDefault();
        goToSlide(currentSlide + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToSlide(currentSlide - 1);
      } else if (e.key.toLowerCase() === "n") {
        setInboxOpen(false);
        setNotesOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === "p") {
        togglePrint();
      } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
      } else {
        const num = parseInt(e.key, 10);
        if (num >= 1 && num <= SLIDES.length) {
          goToSlide(num - 1);
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [
    activeModalKey,
    currentSlide,
    goToSlide,
    isFacilitator,
    stepModal,
    toggleFullscreen,
    togglePrint,
  ]);

  const unreadCount = feedbackItems.filter((i) => !i.read).length;

  return (
    <>
      <input
        ref={logoInputRef}
        type="file"
        id="logoFileInput"
        accept="image/*"
        style={{ display: "none" }}
        aria-label="Load REI Horizontal Logo"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            readImageFile(file, (dataUri) => {
              setLogoSrc(dataUri);
              writeStorage(STORAGE_KEYS.LOGO, dataUri);
            });
          }
          e.target.value = "";
        }}
      />

      <div id="viewport">
        <div id="stage" ref={stageRef}>
          {/* 6px Consortium Gradient Strip */}
          <div className="consortium-strip" />

          {/* Persistent Top Header: Nav Pills Left, Official REI Horizontal Logo Top-Right */}
          <header className="masthead">
            <nav
              className="nav-pills"
              id="navPills"
              aria-label="Slide Navigation"
            >
              {SLIDES.map((s) => {
                const locked = !isFacilitator && s.index > maxAllowedSlide;
                return (
                  <button
                    key={s.hash}
                    type="button"
                    disabled={locked}
                    className={`nav-pill${currentSlide === s.index ? " active" : ""}`}
                    onClick={() => goToSlide(s.index)}
                    style={
                      locked
                        ? { opacity: 0.35, cursor: "not-allowed" }
                        : undefined
                    }
                    title={
                      locked
                        ? "Available once the facilitator reaches this slide"
                        : undefined
                    }
                  >
                    {s.navLabel}
                  </button>
                );
              })}
            </nav>

            <ReiLogo logoSrc={logoSrc} onTriggerUpload={triggerLogoUpload} />
          </header>

          {/* Main Deck Body */}
          <main className="deck-body">
            <SlideOverview
              isActive={currentSlide === 0}
              logoSrc={logoSrc}
              isFacilitator={isFacilitator}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
              onOpenFacilitatorLogin={() => {
                setPasscode("");
                setLoginError(false);
                setLoginModalOpen(true);
              }}
            />
            <SlidePortfolio
              isActive={currentSlide === 1}
              logoSrc={logoSrc}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
            />
            <SlideReCompass
              isActive={currentSlide === 2}
              logoSrc={logoSrc}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
            />
            <SlideReHub
              isActive={currentSlide === 3}
              logoSrc={logoSrc}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
            />
            <SlideSynergy
              isActive={currentSlide === 4}
              logoSrc={logoSrc}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
            />
            <SlidePlans2027
              isActive={currentSlide === 5}
              logoSrc={logoSrc}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
            />
            <SlideCollaboration
              isActive={currentSlide === 6}
              logoSrc={logoSrc}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
            />
          </main>

          {/* Bottom Presenter / Viewer Navigation Bar (52px) inside #stage */}
          <footer className="deck-footer">
            <div className="footer-nav">
              <button
                type="button"
                className="step-btn"
                id="btnPrev"
                disabled={currentSlide === 0}
                onClick={() => goToSlide(currentSlide - 1)}
              >
                &larr; Prev
              </button>
              <span className="slide-counter" id="slideCounter">
                {currentSlide + 1} / {SLIDES.length}
              </span>
              <button
                type="button"
                className="step-btn primary"
                id="btnNext"
                disabled={currentSlide >= maxAllowedSlide}
                onClick={() => goToSlide(currentSlide + 1)}
              >
                Next &rarr;
              </button>
              {!isFacilitator && liveSession.live && (
                currentSlide < liveSession.maxSlide ? (
                  <button
                    type="button"
                    onClick={jumpToLiveSlide}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      marginLeft: "10px",
                      background: "#004FFF",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "9999px",
                      padding: "5px 14px",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "12.5px",
                      fontWeight: 700,
                      cursor: "pointer",
                      boxShadow: "0 2px 8px rgba(0, 79, 255, 0.28)",
                    }}
                    title="Jump back to the facilitator's current slide"
                  >
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "9999px",
                        background: "#72D600",
                        display: "inline-block",
                      }}
                    />
                    Live (Slide {liveSession.maxSlide + 1})
                  </button>
                ) : (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      marginLeft: "10px",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "12px",
                      color: "#015193",
                      fontWeight: 700,
                    }}
                  >
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "9999px",
                        background: "#72D600",
                        display: "inline-block",
                      }}
                    />
                    Live
                  </span>
                )
              )}
            </div>

            {isFacilitator && (
              <div className="footer-tools">
                <button
                  type="button"
                  className={`util-btn${inboxOpen || unreadCount > 0 ? " active" : ""}`}
                  id="btnFeedbackInbox"
                  onClick={() => {
                    setNotesOpen(false);
                    setInboxOpen((prev) => !prev);
                    setFacilitatorToast(null);
                  }}
                  style={
                    unreadCount > 0
                      ? {
                          background: "#004FFF",
                          color: "#FFFFFF",
                          borderColor: "#004FFF",
                        }
                      : undefined
                  }
                >
                  Feedback
                  {unreadCount > 0
                    ? ` (${unreadCount} new)`
                    : feedbackItems.length > 0
                      ? ` (${feedbackItems.length})`
                      : ""}
                </button>
                <button
                  type="button"
                  className={`util-btn${notesOpen ? " active" : ""}`}
                  id="btnNotes"
                  onClick={() => {
                    setInboxOpen(false);
                    setNotesOpen((prev) => !prev);
                  }}
                >
                  Notes (N)
                </button>
                <button
                  type="button"
                  className="util-btn"
                  id="btnLoadLogo"
                  onClick={triggerLogoUpload}
                >
                  Load Logo
                </button>
                <button
                  type="button"
                  className={`util-btn${printMode ? " active" : ""}`}
                  id="btnPrint"
                  onClick={togglePrint}
                >
                  Print/PDF (P)
                </button>
                <button
                  type="button"
                  className="util-btn"
                  id="btnFullscreen"
                  onClick={toggleFullscreen}
                >
                  Fullscreen (F)
                </button>
                <button
                  type="button"
                  className="util-btn"
                  onClick={() => {
                    setIsFacilitator(false);
                    setNotesOpen(false);
                    setInboxOpen(false);
                    setFacilitatorToast(null);
                    broadcastLiveSession(false, SLIDES.length - 1);
                    try {
                      window.sessionStorage.removeItem(FACILITATOR_SESSION_KEY);
                    } catch {
                      // Ignore storage errors
                    }
                  }}
                  title="Log out of facilitator mode and unlock all slides for viewers"
                >
                  Log Out
                </button>
              </div>
            )}
          </footer>

          {/* Facilitator Live Prompt Toast inside #stage */}
          {isFacilitator && facilitatorToast && !printMode && (
            <div
              role="status"
              aria-live="polite"
              style={{
                position: "absolute",
                top: "74px",
                right: "28px",
                zIndex: 1200,
                width: "420px",
                background: "#192B41",
                color: "#FFFFFF",
                borderRadius: "12px",
                borderLeft: "5px solid #72D600",
                boxShadow: "0 14px 32px rgba(25, 43, 65, 0.34)",
                padding: "14px 16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "6px",
                }}
              >
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#A6F04A",
                    textTransform: "uppercase",
                  }}
                >
                  Facilitator Prompt &middot; New{" "}
                  {facilitatorToast.kind === "question" ? "Question" : "Comment"}
                </span>
                <button
                  type="button"
                  onClick={() => setFacilitatorToast(null)}
                  aria-label="Dismiss prompt"
                  style={{
                    background: "none",
                    border: "none",
                    color: "#B8CCE0",
                    fontSize: "18px",
                    cursor: "pointer",
                    lineHeight: 1,
                  }}
                >
                  &times;
                </button>
              </div>
              <div
                style={{
                  fontSize: "13.5px",
                  fontWeight: 700,
                  marginBottom: "4px",
                  color: "#E6F0F8",
                }}
              >
                {SLIDES[facilitatorToast.slideIndex]?.navLabel} &middot;{" "}
                {facilitatorToast.cardTitle} (
                {facilitatorToast.author || "Anonymous"})
              </div>
              <p
                style={{
                  margin: "0 0 10px 0",
                  fontSize: "14px",
                  color: "#D4E3F0",
                  lineHeight: 1.4,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {facilitatorToast.text}
              </p>
              <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  onClick={() => setFacilitatorToast(null)}
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    border: "none",
                    color: "#FFFFFF",
                    borderRadius: "6px",
                    padding: "5px 10px",
                    fontSize: "12.5px",
                    cursor: "pointer",
                  }}
                >
                  Dismiss
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModalKey(null);
                    setNotesOpen(false);
                    setInboxOpen(true);
                    setFacilitatorToast(null);
                  }}
                  style={{
                    background: "#72D600",
                    border: "none",
                    color: "#192B41",
                    fontWeight: 800,
                    borderRadius: "6px",
                    padding: "5px 12px",
                    fontSize: "12.5px",
                    cursor: "pointer",
                  }}
                >
                  View in Inbox
                </button>
              </div>
            </div>
          )}

          {/* SlideDetailModal inside #stage */}
          <SlideDetailModal
            activeModalKey={activeModalKey}
            currentSlide={currentSlide}
            feedbackItems={feedbackItems}
            onSubmitFeedback={handleSubmitFeedback}
            onClose={closeModal}
            onStep={stepModal}
          />

          {/* Speaker Notes Drawer inside #stage (Facilitator Only) */}
          {isFacilitator && (
            <SpeakerNotesDrawer
              isOpen={notesOpen}
              currentSlide={currentSlide}
              onClose={() => setNotesOpen(false)}
            />
          )}

          {/* Facilitator Feedback Inbox Drawer inside #stage (Facilitator Only) */}
          {isFacilitator && (
            <FacilitatorInboxDrawer
              isOpen={inboxOpen}
              items={feedbackItems}
              onClose={() => setInboxOpen(false)}
              onMarkAllRead={handleMarkAllRead}
              onClearAll={handleClearAllFeedback}
              onJumpToCard={handleJumpToCard}
            />
          )}

          {/* Facilitator Passcode Modal */}
          {loginModalOpen && (
            <div
              className="modal-backdrop open"
              role="dialog"
              aria-modal="true"
              aria-label="Facilitator Login"
              onClick={(e) => {
                if (e.target === e.currentTarget) setLoginModalOpen(false);
              }}
            >
              <div
                className="modal-box"
                style={{ maxWidth: "420px", padding: "24px 28px" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "14px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "'Barlow', sans-serif",
                      fontSize: "22px",
                      fontWeight: 800,
                      color: "#192B41",
                      margin: 0,
                    }}
                  >
                    Facilitator Access
                  </h3>
                  <button
                    type="button"
                    onClick={() => setLoginModalOpen(false)}
                    aria-label="Close login"
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: "24px",
                      color: "#5D6D7E",
                      cursor: "pointer",
                      lineHeight: 1,
                    }}
                  >
                    &times;
                  </button>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (passcode.trim() === FACILITATOR_CODE) {
                      setIsFacilitator(true);
                      setLoginModalOpen(false);
                      setPasscode("");
                      setLoginError(false);
                      broadcastLiveSession(true, currentSlide);
                      try {
                        window.sessionStorage.setItem(
                          FACILITATOR_SESSION_KEY,
                          "1"
                        );
                      } catch {
                        // Ignore storage errors
                      }
                    } else {
                      setLoginError(true);
                    }
                  }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  <input
                    type="password"
                    value={passcode}
                    onChange={(e) => {
                      setPasscode(e.target.value);
                      setLoginError(false);
                    }}
                    placeholder="Enter facilitator code"
                    aria-label="Facilitator code"
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      borderRadius: "8px",
                      border: loginError
                        ? "1.5px solid #C0392B"
                        : "1.5px solid #D4CEC2",
                      fontSize: "16px",
                      color: "#192B41",
                      fontFamily: "'Nunito Sans', sans-serif",
                    }}
                  />
                  {loginError && (
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "12.5px",
                        color: "#C0392B",
                        fontWeight: 700,
                      }}
                    >
                      Incorrect code. Please try again.
                    </span>
                  )}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: "8px",
                      marginTop: "4px",
                    }}
                  >
                    <button
                      type="button"
                      className="step-btn"
                      onClick={() => setLoginModalOpen(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="step-btn primary">
                      Unlock
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
