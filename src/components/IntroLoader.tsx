"use client";

import { useEffect, useMemo, useState } from "react";

type IntroLoaderState = {
  progress: number;
  phase: "loading" | "finishing" | "done";
};

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

export function IntroLoader() {
  const [state, setState] = useState<IntroLoaderState>({
    progress: 0,
    phase: "loading",
  });

  const reducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const durationMs = reducedMotion ? 0 : 1100;
    const holdMs = reducedMotion ? 0 : 120;
    const exitMs = reducedMotion ? 0 : 240;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = durationMs === 0 ? 1 : clamp01(elapsed / durationMs);
      // Ease out a bit so it feels "classic but next gen"
      const eased = 1 - Math.pow(1 - t, 3);

      const progress = Math.round(eased * 100);
      setState((prev) => (prev.progress === progress ? prev : { ...prev, progress }));

      if (t < 1) {
        raf = window.requestAnimationFrame(tick);
        return;
      }

      window.setTimeout(() => {
        setState({ progress: 100, phase: "finishing" });
        window.setTimeout(() => {
          // Signal to the page that the intro is fully complete (loader is gone).
          document.documentElement.classList.add("intro-done");
          window.dispatchEvent(new CustomEvent("intro:done"));
          setState({ progress: 100, phase: "done" });
        }, exitMs);
      }, holdMs);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [reducedMotion]);

  if (state.phase === "done") return null;

  return (
    <div
      className={`introLoader ${
        state.phase === "finishing" ? "introLoader--finishing" : ""
      }`}
      aria-label="Loading"
    >
      <div className="introLoader__center">
        <div className="introLoader__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={state.progress}>
          <div className="introLoader__fill" style={{ transform: `scaleX(${state.progress / 100})` }} />
        </div>
        <div className="introLoader__meta">
          <span className="introLoader__label">Loading</span>
          <span className="introLoader__pct">{state.progress}%</span>
        </div>
      </div>
    </div>
  );
}

