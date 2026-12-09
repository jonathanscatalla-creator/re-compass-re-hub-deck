"use client";

import { useEffect, RefObject } from "react";

export function useStageScale(
  stageRef: RefObject<HTMLDivElement | null>,
  printMode: boolean
) {
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const scaleStage = () => {
      if (printMode) {
        stage.style.setProperty("--stage-scale", "1");
        return;
      }
      const scale = Math.min(window.innerWidth / 1440, window.innerHeight / 1080);
      stage.style.setProperty("--stage-scale", String(scale));
    };

    const syncFullscreenScale = () => {
      scaleStage();
      requestAnimationFrame(scaleStage);
      setTimeout(scaleStage, 100);
      setTimeout(scaleStage, 300);
    };

    scaleStage();
    const initialTimer = setTimeout(scaleStage, 50);

    window.addEventListener("resize", scaleStage);
    window.addEventListener("orientationchange", scaleStage);
    document.addEventListener("fullscreenchange", syncFullscreenScale);
    document.addEventListener("webkitfullscreenchange", syncFullscreenScale);

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(scaleStage);
      ro.observe(document.documentElement);
    }

    return () => {
      clearTimeout(initialTimer);
      window.removeEventListener("resize", scaleStage);
      window.removeEventListener("orientationchange", scaleStage);
      document.removeEventListener("fullscreenchange", syncFullscreenScale);
      document.removeEventListener("webkitfullscreenchange", syncFullscreenScale);
      ro?.disconnect();
    };
  }, [stageRef, printMode]);
}
