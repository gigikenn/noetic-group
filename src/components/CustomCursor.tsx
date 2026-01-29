"use client";

import { useEffect, useRef, useState } from "react";

function isFinePointer(): boolean {
  return window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches ?? false;
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);
  const el = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const enable = isFinePointer();
    setEnabled(enable);
    document.documentElement.classList.toggle("has-custom-cursor", enable);

    if (!enable) return;

    const update = () => {
      if (el.current) {
        el.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      raf.current = window.requestAnimationFrame(update);
    };

    raf.current = window.requestAnimationFrame(update);

    const onMove = (e: PointerEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };

    const interactiveSelector =
      'a, button, input, textarea, select, summary, [role="button"], [data-cursor="interactive"]';

    const onOver = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isInteractive = Boolean(target.closest(interactiveSelector));
      setHoveringInteractive(isInteractive);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true, capture: true });

    const onResize = () => {
      const nextEnabled = isFinePointer();
      setEnabled(nextEnabled);
      document.documentElement.classList.toggle("has-custom-cursor", nextEnabled);
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (raf.current) window.cancelAnimationFrame(raf.current);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver, true);
      window.removeEventListener("resize", onResize);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={el}
      className={`cursor ${hoveringInteractive ? "cursor--interactive" : ""}`}
      aria-hidden="true"
    >
      <div className="cursor__dot" />
      <div className="cursor__ring" />
    </div>
  );
}

