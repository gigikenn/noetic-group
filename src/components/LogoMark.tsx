"use client";

type LogoMarkProps = {
  /** Path under /public, e.g. "/assets/logo-mark.svg" */
  src?: string;
  alt?: string;
  className?: string;
};

export function LogoMark({
  src = "/assets/trial-logo.png",
  alt = "noetic",
  className,
}: LogoMarkProps) {
  // Using <img> keeps this simple for SVG/PNG and avoids Next/Image config for SVG.
  // If the asset isn't present yet, we fall back to text.
  return (
    <span className={className ?? "logoMark"} aria-label={alt}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logoMark__img" src={src} alt={alt} />
    </span>
  );
}

