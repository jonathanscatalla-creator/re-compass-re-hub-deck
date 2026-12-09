"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  DEFAULT_DEMO_QR_URI,
  DEFAULT_DEMO_SCREENSHOT_URI,
  DEFAULT_DEMO_URL,
  STORAGE_KEYS,
} from "@/data/deckData";
import {
  readImageFile,
  readStorage,
  removeStorage,
  writeStorage,
} from "@/hooks/useDeckStorage";
import { ReiLogo } from "@/components/ReiLogo";

interface SlideReCompassProps {
  isActive: boolean;
  logoSrc: string | null;
  onTriggerLogoUpload: () => void;
  onOpenModal: (key: string) => void;
}

export function SlideReCompass({
  isActive,
  logoSrc,
  onTriggerLogoUpload,
  onOpenModal,
}: SlideReCompassProps) {
  const [screenshotSrc, setScreenshotSrc] = useState<string>(
    DEFAULT_DEMO_SCREENSHOT_URI
  );
  const [isCustomScreenshot, setIsCustomScreenshot] = useState(false);
  const [fitMode, setFitMode] = useState<"contain" | "cover">("contain");

  const [qrSrc, setQrSrc] = useState<string>(DEFAULT_DEMO_QR_URI);
  const [isCustomQr, setIsCustomQr] = useState(false);

  const [demoUrl, setDemoUrl] = useState<string>(DEFAULT_DEMO_URL);
  const [copied, setCopied] = useState(false);

  const screenshotInputRef = useRef<HTMLInputElement>(null);
  const qrInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedShot = readStorage(STORAGE_KEYS.DEMO_SCREENSHOT);
    if (savedShot) {
      setScreenshotSrc(savedShot);
      setIsCustomScreenshot(true);
    }
    const savedQr = readStorage(STORAGE_KEYS.DEMO_QR);
    if (savedQr) {
      setQrSrc(savedQr);
      setIsCustomQr(true);
    }
    const savedUrl = readStorage(STORAGE_KEYS.DEMO_URL);
    if (savedUrl) {
      setDemoUrl(savedUrl);
    }
  }, []);

  const handleScreenshotFile = (file: File | undefined) => {
    if (!file) return;
    readImageFile(file, (dataUri) => {
      setScreenshotSrc(dataUri);
      setIsCustomScreenshot(true);
      writeStorage(STORAGE_KEYS.DEMO_SCREENSHOT, dataUri);
    });
  };

  const handleResetScreenshot = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScreenshotSrc(DEFAULT_DEMO_SCREENSHOT_URI);
    setIsCustomScreenshot(false);
    removeStorage(STORAGE_KEYS.DEMO_SCREENSHOT);
  };

  const handleQrFile = (file: File | undefined) => {
    if (!file) return;
    readImageFile(file, (dataUri) => {
      setQrSrc(dataUri);
      setIsCustomQr(true);
      writeStorage(STORAGE_KEYS.DEMO_QR, dataUri);
    });
  };

  const handleResetQr = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQrSrc(DEFAULT_DEMO_QR_URI);
    setIsCustomQr(false);
    removeStorage(STORAGE_KEYS.DEMO_QR);
  };

  const handleUrlChange = (value: string) => {
    setDemoUrl(value);
    writeStorage(STORAGE_KEYS.DEMO_URL, value);
  };

  const handleCopyUrl = () => {
    navigator.clipboard?.writeText(demoUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleOpenUrl = () => {
    const target = demoUrl.trim() || DEFAULT_DEMO_URL;
    const normalized = /^https?:\/\//i.test(target)
      ? target
      : `https://${target}`;
    window.open(normalized, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      className={`slide${isActive ? " active" : ""}`}
      id="slide-1"
      data-hash="re-compass"
    >
      <input
        ref={screenshotInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        style={{ display: "none" }}
        aria-label="Upload RE Compass Demo Screenshot"
        onChange={(e) => {
          handleScreenshotFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <input
        ref={qrInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        style={{ display: "none" }}
        aria-label="Upload RE Compass QR Code"
        onChange={(e) => {
          handleQrFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      <div className="print-slide-header">
        <span className="mono-tag tag-blue">03 / 07 · RE Compass</span>
        <ReiLogo logoSrc={logoSrc} onTriggerUpload={onTriggerLogoUpload} />
      </div>

      <div className="s23-layout">
        {/* HUB BANNER */}
        <div className="bento-tile hub-tile hub-compass s23-hub">
          <div style={{ flex: 1.45 }}>
            <span
              className="mono-tag tag-dark-blue"
              style={{ marginBottom: "6px" }}
            >
              RE COMPASS &bull; LAYER 1 SPATIAL FOUNDATION
            </span>
            <h2 style={{ fontSize: "30px", marginBottom: "4px" }}>
              RE Compass: Public-Interest Spatial Intelligence
            </h2>
            <p
              style={{
                fontSize: "17.5px",
                color: "#E6EEF7",
                lineHeight: 1.38,
              }}
            >
              Shared, rights-respecting geospatial decision support and data
              governance steering renewable energy away from conflict.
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
              Core Boundary
            </div>
            <p
              style={{
                fontSize: "15.5px",
                color: "var(--white)",
                lineHeight: 1.35,
              }}
            >
              Early-stage decision support&mdash;strengthens, never replaces,
              statutory EIA or continuous <em>Living Consent</em>.
            </p>
          </div>
        </div>

        {/* ASYMMETRIC 2-COLUMN BENTO SPLIT: 6 CARDS LEFT (61%) + LIVE DEMO SHOWCASE RIGHT (39%) */}
        <div className="s23-split">
          {/* LEFT: 2x3 GRID OF 6 CONTEXT CARDS */}
          <div className="s23-cards-grid">
            <div
              className="bento-tile clickable s23-card"
              style={{ borderTop: "4px solid var(--ochre)" }}
              onClick={() => onOpenModal("rc-1")}
            >
              <span className="mono-tag tag-ochre">01 &middot; Systemic Gap</span>
              <h3 className="card-title">Fragmented Spatial Data</h3>
              <p className="card-body">
                56% CREZ overlap with ancestral domains and ~70 GW OSW advancing
                without a national MSP.
              </p>
              <div className="card-cue ochre-cue">More Info &rarr;</div>
            </div>

            <div
              className="bento-tile clickable s23-card"
              style={{ borderTop: "4px solid var(--climate-blue)" }}
              onClick={() => onOpenModal("rc-2")}
            >
              <span className="mono-tag tag-climate">
                02 &middot; Operating Philosophy
              </span>
              <h3 className="card-title">Navigation, Not Watchdog</h3>
              <p className="card-body">
                A shared operating picture protecting ecosystems and rights while
                lowering permitting risk.
              </p>
              <div className="card-cue">More Info &rarr;</div>
            </div>

            <div
              className="bento-tile clickable s23-card"
              style={{ borderTop: "4px solid var(--blue)" }}
              onClick={() => onOpenModal("rc-3")}
            >
              <span className="mono-tag tag-blue">
                03 &middot; Arch of Legitimacy
              </span>
              <h3 className="card-title">Triangulated Evidence</h3>
              <p className="card-body">
                Unifies authoritative agency data, community PPGIS mapping, and
                scientific validation.
              </p>
              <div className="card-cue">More Info &rarr;</div>
            </div>

            <div
              className="bento-tile clickable s23-card"
              style={{ borderTop: "4px solid var(--eco-teal)" }}
              onClick={() => onOpenModal("rc-4")}
            >
              <span className="mono-tag tag-teal">
                04 &middot; CARE &amp; OCAP Shield
              </span>
              <h3 className="card-title">4-Tier Data Sovereignty</h3>
              <p className="card-body">
                Open regional heatmaps paired with permissioned vaults protecting
                sacred sites and commercial IP.
              </p>
              <div className="card-cue teal-cue">More Info &rarr;</div>
            </div>

            <div
              className="bento-tile clickable s23-card"
              style={{ borderTop: "4px solid var(--navy)" }}
              onClick={() => onOpenModal("rc-5")}
            >
              <span className="mono-tag tag-navy">
                05 &middot; Institutional Anchor
              </span>
              <h3 className="card-title">GeoPH / NSDI Anchor</h3>
              <p className="card-body">
                Permanent open-source Thematic Node interoperable with NAMRIA
                Geoportal and PENCAS.
              </p>
              <div className="card-cue">More Info &rarr;</div>
            </div>

            <div
              className="bento-tile clickable s23-card"
              style={{ borderTop: "4px solid var(--green)" }}
              onClick={() => onOpenModal("rc-6")}
            >
              <span className="mono-tag tag-green">
                06 &middot; Live Proof of Concept
              </span>
              <h3 className="card-title">Early Decision Support</h3>
              <p className="card-body">
                Interactive desktop &amp; mobile demo live; complements
                statutory EIA and Living Consent.
              </p>
              <div className="card-cue green-cue">More Info &rarr;</div>
            </div>
          </div>

          {/* RIGHT: LIVE DEMO PREVIEW SHOWCASE TILE */}
          <div className="showcase-tile">
            <div className="showcase-header">
              <span className="mono-tag tag-blue">LIVE DEMO PREVIEW</span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "12.5px",
                  color: "var(--muted)",
                  fontWeight: 700,
                }}
              >
                Desktop &amp; Mobile PoC
              </span>
            </div>

            {/* Demo Screenshot Frame */}
            <div
              className="upload-dropzone has-image"
              id="demoScreenshotZone"
              style={{ flex: 1, minHeight: 0 }}
              title="Click or drag-and-drop to replace demo screenshot"
              onClick={() => screenshotInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleScreenshotFile(e.dataTransfer.files?.[0]);
              }}
            >
              <img
                className="uploaded-media"
                id="demoScreenshotImg"
                src={screenshotSrc}
                alt="RE Compass Live Web Application Screenshot"
                style={{ objectFit: fitMode }}
              />
              <div className="upload-overlay-actions">
                <button
                  type="button"
                  className="overlay-chip-btn"
                  id="btnToggleFit"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFitMode((m) => (m === "contain" ? "cover" : "contain"));
                  }}
                >
                  Fit: {fitMode === "contain" ? "Contain" : "Cover"}
                </button>
                <button
                  type="button"
                  className="overlay-chip-btn"
                  id="btnReplaceScreenshot"
                  onClick={(e) => {
                    e.stopPropagation();
                    screenshotInputRef.current?.click();
                  }}
                >
                  Replace Screenshot
                </button>
                {isCustomScreenshot && (
                  <button
                    type="button"
                    className="overlay-chip-btn"
                    id="btnResetScreenshot"
                    onClick={handleResetScreenshot}
                  >
                    Reset Default
                  </button>
                )}
              </div>
              <div className="upload-placeholder-content">
                <div className="upload-icon-badge">&#9635;</div>
                <div
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "var(--navy)",
                  }}
                >
                  RE Compass Live Demo
                </div>
                <div style={{ fontSize: "14.5px", color: "var(--muted)" }}>
                  Click or drag-and-drop screenshot
                </div>
              </div>
            </div>

            {/* Bottom Row: QR Code + Live Demo URL */}
            <div className="demo-bottom-row">
              <div
                className="upload-dropzone qr-dropzone has-image"
                id="demoQrZone"
                title="Click or drag-and-drop to replace QR code"
                onClick={() => qrInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handleQrFile(e.dataTransfer.files?.[0]);
                }}
              >
                <img
                  className="uploaded-media"
                  id="demoQrImg"
                  src={qrSrc}
                  alt="QR Code to https://re-compass.vercel.app/"
                />
                <div
                  className="upload-overlay-actions"
                  style={{ top: "4px", right: "4px" }}
                >
                  <button
                    type="button"
                    className="overlay-chip-btn"
                    id="btnReplaceQr"
                    style={{ padding: "3px 7px", fontSize: "11.5px" }}
                    onClick={(e) => {
                      e.stopPropagation();
                      qrInputRef.current?.click();
                    }}
                  >
                    Replace
                  </button>
                  {isCustomQr && (
                    <button
                      type="button"
                      className="overlay-chip-btn"
                      id="btnResetQr"
                      style={{ padding: "3px 7px", fontSize: "11.5px" }}
                      onClick={handleResetQr}
                    >
                      Reset
                    </button>
                  )}
                </div>
                <div
                  className="upload-placeholder-content"
                  style={{ padding: "8px" }}
                >
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "var(--navy)",
                    }}
                  >
                    QR CODE
                  </div>
                </div>
              </div>

              <div className="demo-url-card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "6px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "var(--blue)",
                      textTransform: "uppercase",
                    }}
                  >
                    Live Demo App URL
                  </span>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "11px",
                      color: "var(--muted)",
                    }}
                  >
                    Tier 1 Public
                  </span>
                </div>
                <input
                  type="text"
                  id="demoUrlInput"
                  className="demo-url-input"
                  value={demoUrl}
                  onChange={(e) => handleUrlChange(e.target.value)}
                  aria-label="RE Compass Live Demo URL"
                />
                <div
                  className="url-action-row"
                  style={{ display: "flex", gap: "8px" }}
                >
                  <button
                    type="button"
                    className="step-btn"
                    id="btnCopyUrl"
                    onClick={handleCopyUrl}
                    style={{
                      flex: 1,
                      justifyContent: "center",
                      padding: "5px 10px",
                      fontSize: "13.5px",
                    }}
                  >
                    {copied ? "Copied!" : "Copy URL"}
                  </button>
                  <button
                    type="button"
                    className="step-btn primary"
                    id="btnOpenUrl"
                    onClick={handleOpenUrl}
                    style={{
                      flex: 1,
                      justifyContent: "center",
                      padding: "5px 10px",
                      fontSize: "13.5px",
                    }}
                  >
                    Open &#8599;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
