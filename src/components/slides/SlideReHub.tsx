"use client";

import React, { useEffect, useRef, useState } from "react";
import { DEFAULT_FIELD_CAPTION, STORAGE_KEYS } from "@/data/deckData";
import {
  readImageFile,
  readStorage,
  removeStorage,
  writeStorage,
} from "@/hooks/useDeckStorage";
import { ReiLogo } from "@/components/ReiLogo";

interface SlideReHubProps {
  isActive: boolean;
  logoSrc: string | null;
  onTriggerLogoUpload: () => void;
  onOpenModal: (key: string) => void;
}

const DEFAULT_COLLAGE = [
  "/assets/PAA photo.jpeg",
  "/assets/WhatsApp Image 2026-04-15 at 2.39.41 PM.jpeg",
  "/assets/WhatsApp Image 2026-04-13 at 12.20.44 PM.jpeg",
];

function makeFallbackSvg(title: string, subtitle: string, bg: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="#192B41"/>
      </linearGradient>
    </defs>
    <rect width="640" height="360" fill="url(#g)"/>
    <circle cx="560" cy="70" r="90" fill="rgba(114,214,0,0.14)"/>
    <text x="320" y="168" text-anchor="middle" fill="#FFFFFF" font-family="Barlow,sans-serif" font-weight="800" font-size="24">${title}</text>
    <text x="320" y="202" text-anchor="middle" fill="#C4DFEB" font-family="Nunito Sans,sans-serif" font-size="15">${subtitle}</text>
    <text x="320" y="236" text-anchor="middle" fill="#A6F04A" font-family="monospace" font-size="13">Click or drop photo to replace</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const COLLAGE_FALLBACKS = [
  makeFallbackSvg(
    "Bantay Lawa HQ · Bay, Laguna",
    "April 2026 Laguna de Bay Field Visit",
    "#015193"
  ),
  makeFallbackSvg(
    "Fisherfolk Dialogue",
    "Community Shelter Consultation",
    "#155B65"
  ),
  makeFallbackSvg(
    "Multi-Stakeholder Roundtable",
    "Planning Discussion · Bay, Laguna",
    "#1E4063"
  ),
];

export function SlideReHub({
  isActive,
  logoSrc,
  onTriggerLogoUpload,
  onOpenModal,
}: SlideReHubProps) {
  const [photos, setPhotos] = useState<[string, string, string]>([
    DEFAULT_COLLAGE[0],
    DEFAULT_COLLAGE[1],
    DEFAULT_COLLAGE[2],
  ]);
  const [isCustom, setIsCustom] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);
  const [caption, setCaption] = useState<string>(DEFAULT_FIELD_CAPTION);

  const input1Ref = useRef<HTMLInputElement>(null);
  const input2Ref = useRef<HTMLInputElement>(null);
  const input3Ref = useRef<HTMLInputElement>(null);
  const inputRefs = [input1Ref, input2Ref, input3Ref];
  const storageKeys = [
    STORAGE_KEYS.COLLAGE_1,
    STORAGE_KEYS.COLLAGE_2,
    STORAGE_KEYS.COLLAGE_3,
  ];

  useEffect(() => {
    const nextPhotos: [string, string, string] = [
      DEFAULT_COLLAGE[0],
      DEFAULT_COLLAGE[1],
      DEFAULT_COLLAGE[2],
    ];
    const nextCustom: [boolean, boolean, boolean] = [false, false, false];

    storageKeys.forEach((key, idx) => {
      const saved = readStorage(key);
      if (saved) {
        nextPhotos[idx] = saved;
        nextCustom[idx] = true;
      }
    });

    setPhotos(nextPhotos);
    setIsCustom(nextCustom);

    const savedCaption = readStorage(STORAGE_KEYS.FIELD_CAPTION);
    if (savedCaption) setCaption(savedCaption);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePhotoFile = (idx: 0 | 1 | 2, file: File | undefined) => {
    if (!file) return;
    readImageFile(file, (dataUri) => {
      setPhotos((prev) => {
        const next: [string, string, string] = [...prev];
        next[idx] = dataUri;
        return next;
      });
      setIsCustom((prev) => {
        const next: [boolean, boolean, boolean] = [...prev];
        next[idx] = true;
        return next;
      });
      writeStorage(storageKeys[idx], dataUri);
    });
  };

  const handleResetPhoto = (idx: 0 | 1 | 2, e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotos((prev) => {
      const next: [string, string, string] = [...prev];
      next[idx] = DEFAULT_COLLAGE[idx];
      return next;
    });
    setIsCustom((prev) => {
      const next: [boolean, boolean, boolean] = [...prev];
      next[idx] = false;
      return next;
    });
    removeStorage(storageKeys[idx]);
  };

  const handleImgError = (idx: 0 | 1 | 2) => {
    setPhotos((prev) => {
      if (prev[idx] === COLLAGE_FALLBACKS[idx]) return prev;
      const next: [string, string, string] = [...prev];
      next[idx] = COLLAGE_FALLBACKS[idx];
      return next;
    });
  };

  const handleCaptionChange = (value: string) => {
    setCaption(value);
    writeStorage(STORAGE_KEYS.FIELD_CAPTION, value);
  };

  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      id="slide-2"
      data-hash="re-hub"
    >
      <input
        ref={input1Ref}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        style={{ display: "none" }}
        aria-label="Replace Bantay Lawa Group Photo"
        onChange={(e) => {
          handlePhotoFile(0, e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <input
        ref={input2Ref}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        style={{ display: "none" }}
        aria-label="Replace Fisherfolk Consultation Photo"
        onChange={(e) => {
          handlePhotoFile(1, e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <input
        ref={input3Ref}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        style={{ display: "none" }}
        aria-label="Replace Roundtable Dialogue Photo"
        onChange={(e) => {
          handlePhotoFile(2, e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      <div className="print-slide-header">
        <span className="mono-tag tag-teal">04 / 07 · RE Hub</span>
        <ReiLogo logoSrc={logoSrc} onTriggerUpload={onTriggerLogoUpload} />
      </div>

      <div className="s23-layout">
        {/* HUB BANNER */}
        <div className="bento-tile hub-tile hub-rehub s23-hub">
          <div style={{ flex: 1.45 }}>
            <span
              className="mono-tag tag-dark-green"
              style={{ marginBottom: "6px" }}
            >
              RE HUB &bull; LAYER 2 REGENERATIVE SITE INNOVATION
            </span>
            <h2 style={{ fontSize: "30px", marginBottom: "4px" }}>
              RE Hub: Regenerative Co-Existence Innovation
            </h2>
            <p
              style={{
                fontSize: "17.5px",
                color: "#E3F3F5",
                lineHeight: 1.38,
              }}
            >
              Pre-competitive testing ground proving how clean energy,
              ecosystems, food systems, and livelihoods reinforce one another.
            </p>
          </div>
          <div
            style={{
              flex: 0.75,
              background: "rgba(255,255,255,0.13)",
              borderRadius: "12px",
              padding: "12px 16px",
              borderLeft: "4px solid var(--green)",
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "13px",
                color: "#A6F04A",
                textTransform: "uppercase",
                marginBottom: "3px",
              }}
            >
              Systemic Role
            </div>
            <p
              style={{
                fontSize: "15.5px",
                color: "var(--white)",
                lineHeight: 1.35,
              }}
            >
              Neither a developer nor a certification scheme&mdash;generates
              ground-truthed models for industry &amp; LGUs.
            </p>
          </div>
        </div>

        {/* ASYMMETRIC 2-COLUMN BENTO SPLIT: 6 CARDS LEFT (61%) + APRIL 2026 3-PHOTO COLLAGE RIGHT (39%) */}
        <div className="s23-split">
          {/* LEFT: 2x3 GRID OF 6 CONTEXT CARDS */}
          <div className="s23-cards-grid">
            <div
              className="bento-tile clickable s23-card"
              style={{ borderTop: "4px solid var(--eco-teal)" }}
              onClick={() => onOpenModal("rh-1")}
            >
              <span className="mono-tag tag-teal">
                01 &middot; Systems Reframing
              </span>
              <h3 className="card-title">Beyond Zero-Harm</h3>
              <p className="card-body">
                Moves clean energy from zero-sum land trade-offs toward active
                ecosystem and livelihood restoration.
              </p>
              <div className="card-cue teal-cue">More Info &rarr;</div>
            </div>

            <div
              className="bento-tile clickable s23-card"
              style={{ borderTop: "4px solid var(--climate-blue)" }}
              onClick={() => onOpenModal("rh-2")}
            >
              <span className="mono-tag tag-climate">
                02 &middot; Assessment Tool
              </span>
              <h3 className="card-title">Hybrid Learning Matrix</h3>
              <p className="card-body">
                Tracks maturity from Emerging to Regenerative across 4
                dimensions using triangulated field evidence.
              </p>
              <div className="card-cue">More Info &rarr;</div>
            </div>

            <div
              className="bento-tile clickable s23-card"
              style={{ borderTop: "4px solid var(--green)" }}
              onClick={() => onOpenModal("rh-3")}
            >
              <span className="mono-tag tag-green">
                03 &middot; Multi-Use Models
              </span>
              <h3 className="card-title">Technology Co-Use</h3>
              <p className="card-body">
                DAO 2023-08 2% FPV cap, Solar Gulayan agrivoltaics (LER &gt;
                1.0), and 39 OSW GIS safeguards.
              </p>
              <div className="card-cue green-cue">More Info &rarr;</div>
            </div>

            <div
              className="bento-tile clickable s23-card"
              style={{ borderTop: "4px solid var(--ochre)" }}
              onClick={() => onOpenModal("rh-4")}
            >
              <span className="mono-tag tag-ochre">
                04 &middot; April 2026 Field Proof
              </span>
              <h3 className="card-title">Laguna de Bay Visit</h3>
              <p className="card-body">
                Field learning highlighted lake ecology monitoring, artisanal
                fisher inclusion, and SUC collaboration.
              </p>
              <div className="card-cue ochre-cue">More Info &rarr;</div>
            </div>

            <div
              className="bento-tile clickable s23-card"
              style={{ borderTop: "4px solid var(--blue)" }}
              onClick={() => onOpenModal("rh-5")}
            >
              <span className="mono-tag tag-blue">
                05 &middot; Municipal Leverage
              </span>
              <h3 className="card-title">LGU Negotiation Playbook</h3>
              <p className="card-body">
                Equips coastal and island LGUs to align proposals with CLUPs and
                negotiate fair community benefits.
              </p>
              <div className="card-cue">More Info &rarr;</div>
            </div>

            <div
              className="bento-tile clickable s23-card"
              style={{ borderTop: "4px solid var(--navy)" }}
              onClick={() => onOpenModal("rh-6")}
            >
              <span className="mono-tag tag-navy">
                06 &middot; Planning Reform
              </span>
              <h3 className="card-title">Systems Coherence</h3>
              <p className="card-body">
                Institutionalizes community-inclusive multi-use standards with
                IUCN, SUCs, and national agencies.
              </p>
              <div className="card-cue">More Info &rarr;</div>
            </div>
          </div>

          {/* RIGHT: APRIL 2026 LAGUNA DE BAY 3-PHOTO BENTO COLLAGE */}
          <div className="showcase-tile">
            <div className="showcase-header">
              <span className="mono-tag tag-teal">APRIL 2026 FIELD VISIT</span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "12.5px",
                  color: "var(--muted)",
                  fontWeight: 700,
                }}
              >
                Bay, Laguna &bull; 3 Photos
              </span>
            </div>

            {/* 3-Photo Bento Collage Grid */}
            <div className="collage-grid">
              {/* 1. Top Hero Photo */}
              <div
                className="collage-slot hero-slot"
                id="collageSlot1"
                title="Click or drag-and-drop to replace Bantay Lawa group photo"
                onClick={() => inputRefs[0].current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handlePhotoFile(0, e.dataTransfer.files?.[0]);
                }}
              >
                <img
                  id="collageImg1"
                  src={photos[0]}
                  alt="Group photo in front of Bantay Lawa Headquarter, Bayan ng Bay, Lalawigan ng Laguna"
                  onError={() => handleImgError(0)}
                />
                <span className="collage-badge">
                  Bantay Lawa HQ &middot; Bay, Laguna
                </span>
                <div className="upload-overlay-actions">
                  <button
                    type="button"
                    className="overlay-chip-btn"
                    id="btnReplaceCollage1"
                    onClick={(e) => {
                      e.stopPropagation();
                      inputRefs[0].current?.click();
                    }}
                  >
                    Replace
                  </button>
                  {isCustom[0] && (
                    <button
                      type="button"
                      className="overlay-chip-btn"
                      id="btnResetCollage1"
                      onClick={(e) => handleResetPhoto(0, e)}
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* 2. Bottom-Left Photo */}
              <div
                className="collage-slot"
                id="collageSlot2"
                title="Click or drag-and-drop to replace community consultation photo"
                onClick={() => inputRefs[1].current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handlePhotoFile(1, e.dataTransfer.files?.[0]);
                }}
              >
                <img
                  id="collageImg2"
                  src={photos[1]}
                  alt="Community consultation under blue and orange tarp shelter with local fisherfolk and families"
                  onError={() => handleImgError(1)}
                />
                <span className="collage-badge">Fisherfolk Dialogue</span>
                <div className="upload-overlay-actions">
                  <button
                    type="button"
                    className="overlay-chip-btn"
                    id="btnReplaceCollage2"
                    onClick={(e) => {
                      e.stopPropagation();
                      inputRefs[1].current?.click();
                    }}
                  >
                    Replace
                  </button>
                  {isCustom[1] && (
                    <button
                      type="button"
                      className="overlay-chip-btn"
                      id="btnResetCollage2"
                      onClick={(e) => handleResetPhoto(1, e)}
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* 3. Bottom-Right Photo */}
              <div
                className="collage-slot"
                id="collageSlot3"
                title="Click or drag-and-drop to replace roundtable discussion photo"
                onClick={() => inputRefs[2].current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handlePhotoFile(2, e.dataTransfer.files?.[0]);
                }}
              >
                <img
                  id="collageImg3"
                  src={photos[2]}
                  alt="Roundtable planning discussion inside blue-walled community hall"
                  onError={() => handleImgError(2)}
                />
                <span className="collage-badge">
                  Multi-Stakeholder Roundtable
                </span>
                <div className="upload-overlay-actions">
                  <button
                    type="button"
                    className="overlay-chip-btn"
                    id="btnReplaceCollage3"
                    onClick={(e) => {
                      e.stopPropagation();
                      inputRefs[2].current?.click();
                    }}
                  >
                    Replace
                  </button>
                  {isCustom[2] && (
                    <button
                      type="button"
                      className="overlay-chip-btn"
                      id="btnResetCollage3"
                      onClick={(e) => handleResetPhoto(2, e)}
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Caption Strip */}
            <div className="field-caption-strip">
              <textarea
                id="fieldCaptionInput"
                className="field-caption-input"
                rows={2}
                aria-label="April 2026 Laguna de Bay Learning Visit Caption"
                value={caption}
                onChange={(e) => handleCaptionChange(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
