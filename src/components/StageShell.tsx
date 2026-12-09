"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { SLIDES, SLIDE_MODAL_GROUPS, STORAGE_KEYS } from "@/data/deckData";
import { useStageScale } from "@/hooks/useStageScale";
import {
  readImageFile,
  readStorage,
  writeStorage,
} from "@/hooks/useDeckStorage";
import { ReiLogo } from "@/components/ReiLogo";
import { SlideDetailModal } from "@/components/SlideDetailModal";
import { SpeakerNotesDrawer } from "@/components/SpeakerNotesDrawer";
import { SlideOverview } from "@/components/slides/SlideOverview";
import { SlideReCompass } from "@/components/slides/SlideReCompass";
import { SlideReHub } from "@/components/slides/SlideReHub";
import { SlideSynergy } from "@/components/slides/SlideSynergy";
import { SlidePlans2027 } from "@/components/slides/SlidePlans2027";
import { SlideCollaboration } from "@/components/slides/SlideCollaboration";

export function StageShell() {
  const stageRef = useRef<HTMLDivElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeModalKey, setActiveModalKey] = useState<string | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const [printMode, setPrintMode] = useState(false);
  const [logoSrc, setLogoSrc] = useState<string | null>(null);

  useStageScale(stageRef, printMode);

  // Sync print-mode class on document.body
  useEffect(() => {
    document.body.classList.toggle("print-mode", printMode);
    return () => {
      document.body.classList.remove("print-mode");
    };
  }, [printMode]);

  // Hydrate logo, ?print=1, and URL hash on mount
  useEffect(() => {
    const savedLogo = readStorage(STORAGE_KEYS.LOGO);
    if (savedLogo) setLogoSrc(savedLogo);

    const params = new URLSearchParams(window.location.search);
    if (params.get("print") === "1") {
      setPrintMode(true);
    }

    const syncHash = () => {
      const hash = window.location.hash.replace("#", "");
      const idx = SLIDES.findIndex((s) => s.hash === hash);
      if (idx >= 0) setCurrentSlide(idx);
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const goToSlide = useCallback((idx: number, updateHash = true) => {
    if (idx < 0 || idx >= SLIDES.length) return;
    setCurrentSlide(idx);
    if (updateHash && typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${SLIDES[idx].hash}`);
    }
  }, []);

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
        return;
      }

      if (activeModalKey) {
        if (e.key === "ArrowRight") stepModal(1);
        if (e.key === "ArrowLeft") stepModal(-1);
        return;
      }

      if (e.key === " " || e.key === "ArrowRight") {
        e.preventDefault();
        goToSlide(currentSlide + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToSlide(currentSlide - 1);
      } else if (e.key.toLowerCase() === "n") {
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
    stepModal,
    toggleFullscreen,
    togglePrint,
  ]);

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
            <nav className="nav-pills" id="navPills" aria-label="Slide Navigation">
              {SLIDES.map((s) => (
                <button
                  key={s.hash}
                  type="button"
                  className={`nav-pill${currentSlide === s.index ? " active" : ""}`}
                  onClick={() => goToSlide(s.index)}
                >
                  {s.navLabel}
                </button>
              ))}
            </nav>

            <ReiLogo logoSrc={logoSrc} onTriggerUpload={triggerLogoUpload} />
          </header>

          {/* Main Deck Body */}
          <main className="deck-body">
            <SlideOverview
              isActive={currentSlide === 0}
              logoSrc={logoSrc}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
            />
            <SlideReCompass
              isActive={currentSlide === 1}
              logoSrc={logoSrc}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
            />
            <SlideReHub
              isActive={currentSlide === 2}
              logoSrc={logoSrc}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
            />
            <SlideSynergy
              isActive={currentSlide === 3}
              logoSrc={logoSrc}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
            />
            <SlidePlans2027
              isActive={currentSlide === 4}
              logoSrc={logoSrc}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
            />
            <SlideCollaboration
              isActive={currentSlide === 5}
              logoSrc={logoSrc}
              onTriggerLogoUpload={triggerLogoUpload}
              onOpenModal={openModal}
            />
          </main>

          {/* Bottom Presenter Bar (52px) inside #stage */}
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
                disabled={currentSlide === SLIDES.length - 1}
                onClick={() => goToSlide(currentSlide + 1)}
              >
                Next &rarr;
              </button>
            </div>

            <div className="footer-tools">
              <button
                type="button"
                className={`util-btn${notesOpen ? " active" : ""}`}
                id="btnNotes"
                onClick={() => setNotesOpen((prev) => !prev)}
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
            </div>
          </footer>

          {/* SlideDetailModal inside #stage */}
          <SlideDetailModal
            activeModalKey={activeModalKey}
            currentSlide={currentSlide}
            onClose={closeModal}
            onStep={stepModal}
          />

          {/* Speaker Notes Drawer inside #stage */}
          <SpeakerNotesDrawer
            isOpen={notesOpen}
            currentSlide={currentSlide}
            onClose={() => setNotesOpen(false)}
          />
        </div>
      </div>
    </>
  );
}
