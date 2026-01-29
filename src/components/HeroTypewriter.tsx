"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Phase = "idle" | "typingTitle" | "typingSubtitle" | "blinkAfter" | "done";

type HeroTypewriterProps = {
  title: string;
  subtitle: string;
};

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

export function HeroTypewriter({ title, subtitle }: HeroTypewriterProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [titleText, setTitleText] = useState("");
  const [subtitleText, setSubtitleText] = useState("");
  const [cursorOn, setCursorOn] = useState(true);
  const timers = useRef<number[]>([]);

  const reducedMotion = useMemo(() => prefersReducedMotion(), []);

  useEffect(() => {
    const clearAll = () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
    return () => clearAll();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setTitleText(title);
      setSubtitleText(subtitle);
      setCursorOn(false);
      setPhase("done");
      return;
    }

    const start = () => {
      if (phase !== "idle") return;
      setPhase("typingTitle");
      setCursorOn(true);
    };

    // If loader already finished (hot reload / fast refresh), start immediately.
    if (document.documentElement.classList.contains("intro-done")) start();

    const onDone = () => start();
    window.addEventListener("intro:done", onDone as EventListener);
    return () => window.removeEventListener("intro:done", onDone as EventListener);
  }, [phase, reducedMotion, subtitle, title]);

  useEffect(() => {
    if (phase !== "typingTitle") return;

    const speedMs = 24;
    let i = 0;

    const step = () => {
      i += 1;
      setTitleText(title.slice(0, i));
      if (i >= title.length) {
        const t = window.setTimeout(() => setPhase("typingSubtitle"), 120);
        timers.current.push(t);
        return;
      }
      const t = window.setTimeout(step, speedMs);
      timers.current.push(t);
    };

    step();
  }, [phase, title]);

  useEffect(() => {
    if (phase !== "typingSubtitle") return;

    const speedMs = 20;
    let i = 0;

    const step = () => {
      i += 1;
      setSubtitleText(subtitle.slice(0, i));
      if (i >= subtitle.length) {
        setPhase("blinkAfter");
        return;
      }
      const t = window.setTimeout(step, speedMs);
      timers.current.push(t);
    };

    step();
  }, [phase, subtitle]);

  useEffect(() => {
    if (phase !== "blinkAfter") return;

    // Blink 3x then disappear.
    // One blink = off->on (2 toggles). 3 blinks => 6 toggles.
    let toggles = 0;
    setCursorOn(true);

    const tick = () => {
      toggles += 1;
      setCursorOn((v) => !v);
      if (toggles >= 6) {
        setCursorOn(false);
        setPhase("done");
        return;
      }
      const t = window.setTimeout(tick, 180);
      timers.current.push(t);
    };

    const t0 = window.setTimeout(tick, 220);
    timers.current.push(t0);
  }, [phase]);

  const showSubCursor = cursorOn && (phase === "typingSubtitle" || phase === "blinkAfter");
  const showTitleCursor = phase === "typingTitle";

  return (
    <div className="heroType" aria-label={`${title} ${subtitle}`}>
      <h1 className="hero__title">
        <span className="heroType__text">{titleText}</span>
        {showTitleCursor ? <span className="typeCursor" aria-hidden="true" /> : null}
      </h1>
      <p className="hero__subtitle">
        <span className="heroType__text heroType__text--italic">{subtitleText}</span>
        {showSubCursor ? (
          <span className="typeCursor typeCursor--sub" aria-hidden="true" />
        ) : null}
      </p>
    </div>
  );
}

