"use client";

const SKYLINE_PATH =
  // Continuous stroke: baseline travel + outline strokes.
  "M 40 220 " +
  // One World Trade (minimal)
  "L 120 220 L 120 74 L 132 44 L 144 74 L 144 220 " +
  // travel
  "L 360 220 " +
  // Tokyo Skytree (minimal)
  "L 420 220 L 452 220 L 505 140 L 558 220 L 590 220 " +
  "L 590 76 L 604 44 L 618 76 L 618 220 " +
  // travel
  "L 820 220 " +
  // London Bridge / Tower Bridge (minimal)
  "L 900 220 L 900 136 L 930 112 L 980 112 L 1010 136 L 1010 220 " +
  "L 1080 220 L 1080 136 L 1110 112 L 1160 112 L 1190 136 L 1190 220 " +
  // travel
  "L 1360 220 " +
  // Burj Al Arab (minimal curve)
  "L 1410 220 " +
  "C 1372 188, 1386 112, 1478 68 " +
  "C 1546 36, 1592 86, 1528 126 " +
  "C 1494 148, 1506 190, 1550 210 " +
  "C 1566 218, 1550 232, 1518 220 " +
  "L 1580 220";

export function CityLineSketch() {
  return (
    <svg
      className="citySketch"
      viewBox="0 0 1600 260"
      role="img"
      aria-label="Animated line sketch of landmarks"
      preserveAspectRatio="xMinYMid meet"
    >
      <defs>
        <filter id="sketchRoughen" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.6" />
        </filter>
      </defs>

      {/* Draw layer */}
      <path
        className="citySketch__path"
        filter="url(#sketchRoughen)"
        pathLength={1000}
        d={SKYLINE_PATH}
      />

      {/* Erase layers (delayed) so earlier buildings fade while later ones draw */}
      <path
        className="citySketch__erase citySketch__erase--soft"
        filter="url(#sketchRoughen)"
        pathLength={1000}
        d={SKYLINE_PATH}
      />
      <path
        className="citySketch__erase citySketch__erase--hard"
        filter="url(#sketchRoughen)"
        pathLength={1000}
        d={SKYLINE_PATH}
      />

      {/* Head highlight (light “train” tip) */}
      <path
        className="citySketch__head"
        filter="url(#sketchRoughen)"
        pathLength={1000}
        d={SKYLINE_PATH}
      />
    </svg>
  );
}

