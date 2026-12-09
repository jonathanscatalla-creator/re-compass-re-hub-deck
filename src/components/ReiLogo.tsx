"use client";

import React, { useState, useEffect } from "react";

interface ReiLogoProps {
  logoSrc: string | null;
  onTriggerUpload: () => void;
}

export function ReiLogo({ logoSrc, onTriggerUpload }: ReiLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [logoSrc]);

  const effectiveSrc = logoSrc || "/assets/rei-ph-logo-horizontal.jpg";

  return (
    <div className="logo-slot">
      {!imgFailed ? (
        <img
          className="rei-logo-img"
          src={effectiveSrc}
          alt="Responsible Energy Initiative Philippines"
          onError={() => setImgFailed(true)}
          onClick={onTriggerUpload}
          title="Click to load a custom REI PH horizontal logo"
          style={{ cursor: "pointer" }}
        />
      ) : (
        <button
          type="button"
          className="logo-placeholder-btn"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "#FFFFFF",
            border: "1.5px solid #D9D2C5",
            color: "#192B41",
            padding: "6px 14px",
            borderRadius: "8px",
            fontFamily: "'Barlow', sans-serif",
            fontWeight: 800,
            fontSize: "14px",
            letterSpacing: "0.02em",
          }}
          onClick={onTriggerUpload}
          title="Click to upload official REI Philippines horizontal logo"
        >
          <span
            style={{
              display: "inline-block",
              width: "10px",
              height: "10px",
              borderRadius: "9999px",
              background: "linear-gradient(135deg, #004FFF, #015193, #72D600)",
            }}
          />
          <span>REI PHILIPPINES</span>
        </button>
      )}
    </div>
  );
}
