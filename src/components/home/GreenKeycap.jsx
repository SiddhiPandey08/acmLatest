import { useId } from "react";

/**
 * Realistic Physical 3D Mechanical Keycap (sculpted PBT frustum geometry).
 * Renders rounded outer skirt, sloped 4-wall depth with visible front lip,
 * chamfer ridge highlights, concave dished top surface, deep cast shadow,
 * and centered crisp legend.
 */
export function GreenKeycap({
  legend = "W",
  size = "md",
  tilt = 0,
  variant = "green",
  className = "",
}) {
  const uid = useId().replace(/:/g, "");

  const palettes = {
    green: {
      base: ["#9ec246", "#729622", "#3e560a"],
      left: ["#a7cb4f", "#65861a"],
      right: ["#8db236", "#4f6c11"],
      topRim: ["#c9e67a", "#9ec446"],
      front: ["#6b8e1f", "#4c6910", "#334807"],
      dish: ["#b0d556", "#99bf40", "#85aa31"],
      stroke: "rgba(220, 245, 145, 0.42)",
      text: "#1b2c04",
    },
    dark: {
      base: ["#3f3f46", "#27272a", "#09090b"],
      left: ["#3f3f46", "#18181b"],
      right: ["#27272a", "#111114"],
      topRim: ["#52525b", "#3f3f46"],
      front: ["#27272a", "#18181b", "#09090b"],
      dish: ["#2c2c31", "#1e1e22", "#141417"],
      stroke: "rgba(255, 255, 255, 0.16)",
      text: "#f4f4f5",
    },
    grey: {
      base: ["#e4e4e7", "#a1a1aa", "#52525b"],
      left: ["#d4d4d8", "#71717a"],
      right: ["#a1a1aa", "#52525b"],
      topRim: ["#ffffff", "#d4d4d8"],
      front: ["#a1a1aa", "#71717a", "#3f3f46"],
      dish: ["#f4f4f5", "#d4d4d8", "#b4b4bc"],
      stroke: "rgba(255, 255, 255, 0.55)",
      text: "#09090b",
    },
  };

  const p = palettes[variant] || palettes.green;

  const sizeClass =
    size === "sm"
      ? "w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28"
      : size === "lg"
      ? "w-36 h-36 sm:w-44 sm:h-44"
      : "w-32 h-32 sm:w-40 sm:h-40";

  return (
    <div
      className={`relative select-none transition-transform duration-200 hover:translate-y-1 ${sizeClass} ${className}`}
      style={{
        transform: `rotate(${tilt}deg)`,
        filter:
          "drop-shadow(0 18px 22px rgba(0, 0, 0, 0.28)) drop-shadow(0 6px 10px rgba(0, 0, 0, 0.18))",
      }}
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label={`3D green keycap ${legend}`}
      >
        <defs>
          {/* Outer Base Shell */}
          <linearGradient id={`${uid}-base`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={p.base[0]} />
            <stop offset="45%" stopColor={p.base[1]} />
            <stop offset="100%" stopColor={p.base[2]} />
          </linearGradient>

          {/* Left Bevel Wall */}
          <linearGradient id={`${uid}-left`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={p.left[0]} />
            <stop offset="100%" stopColor={p.left[1]} />
          </linearGradient>

          {/* Right Bevel Wall */}
          <linearGradient id={`${uid}-right`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={p.right[0]} />
            <stop offset="100%" stopColor={p.right[1]} />
          </linearGradient>

          {/* Top Sloped Rim catching overhead light */}
          <linearGradient id={`${uid}-topRim`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={p.topRim[0]} />
            <stop offset="100%" stopColor={p.topRim[1]} />
          </linearGradient>

          {/* Front (Bottom) Thick Skirt Wall */}
          <linearGradient id={`${uid}-front`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={p.front[0]} />
            <stop offset="55%" stopColor={p.front[1]} />
            <stop offset="100%" stopColor={p.front[2]} />
          </linearGradient>

          {/* Concave Dished Key Top */}
          <radialGradient id={`${uid}-dish`} cx="50%" cy="42%" r="62%">
            <stop offset="0%" stopColor={p.dish[0]} />
            <stop offset="65%" stopColor={p.dish[1]} />
            <stop offset="100%" stopColor={p.dish[2]} />
          </radialGradient>

          {/* Top Dish Inner Scoop Lighting */}
          <linearGradient id={`${uid}-scoop`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 0, 0, 0.2)" />
            <stop offset="48%" stopColor="rgba(255, 255, 255, 0.06)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.18)" />
          </linearGradient>
        </defs>

        {/* 1. Outer Rounded Keycap Skirt Footprint (wider base, 20px-radius) */}
        <rect
          x="10"
          y="10"
          width="180"
          height="180"
          rx="26"
          fill={`url(#${uid}-base)`}
        />

        {/* 2. Distinct Trapezoidal 4-Wall Bevel Faces for Authentic Frustum Depth */}
        {/* Top Slope */}
        <path
          d="M 28 11 L 172 11 Q 186 12 186 24 L 166 30 L 34 30 L 14 24 Q 14 12 28 11 Z"
          fill={`url(#${uid}-topRim)`}
        />
        {/* Left Wall */}
        <path
          d="M 11 26 L 34 30 L 34 148 L 11 174 Z"
          fill={`url(#${uid}-left)`}
        />
        {/* Right Wall */}
        <path
          d="M 189 26 L 166 30 L 166 148 L 189 174 Z"
          fill={`url(#${uid}-right)`}
        />
        {/* Thick Front Skirt Wall (shifted key dish upward so bottom wall shows real height) */}
        <path
          d="M 11 174 Q 14 189 32 190 L 168 190 Q 186 189 189 174 L 166 148 L 34 148 Z"
          fill={`url(#${uid}-front)`}
        />

        {/* Subtle Diagonal Chamfer Ridge Lines */}
        <g stroke="rgba(255,255,255,0.22)" strokeWidth="1.1" strokeLinecap="round">
          <line x1="17" y1="17" x2="36" y2="33" />
          <line x1="183" y1="17" x2="164" y2="33" />
        </g>
        <g stroke="rgba(28,44,4,0.38)" strokeWidth="1.2" strokeLinecap="round">
          <line x1="17" y1="181" x2="36" y2="147" />
          <line x1="183" y1="181" x2="164" y2="147" />
        </g>

        {/* 3. Sculpted Top Key Face (inset & shifted upward to reveal physical key depth) */}
        <rect
          x="32"
          y="26"
          width="136"
          height="126"
          rx="18"
          fill={`url(#${uid}-dish)`}
          stroke={p.stroke}
          strokeWidth="1.4"
        />

        {/* Subtle Inner Concave Dish Contour */}
        <rect
          x="35"
          y="29"
          width="130"
          height="120"
          rx="15"
          fill={`url(#${uid}-scoop)`}
        />

        {/* Bottom Lip Micro-Highlight on Front Rim */}
        <path
          d="M 38 152 H 162"
          stroke={p.stroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* 4. Crisp Double-Shot Keycap Legend */}
        <text
          x="100"
          y="91"
          textAnchor="middle"
          dominantBaseline="central"
          fill={p.text}
          fontFamily="'Inter', system-ui, sans-serif"
          fontWeight="800"
          fontSize={legend.length > 1 ? "40" : "48"}
          letterSpacing="-1"
        >
          {legend}
        </text>
      </svg>
    </div>
  );
}

/**
 * Hand-drawn curved marker arrow SVG inspired by Reference 2
 */
export function HandDrawnArrow({ variant = "left-down", className = "" }) {
  if (variant === "right-down") {
    return (
      <svg
        viewBox="0 0 64 76"
        className={`w-12 h-14 sm:w-14 sm:h-16 pointer-events-none ${className}`}
        fill="none"
      >
        <path
          d="M14 8 C 46 14, 52 44, 34 66"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M27 56 L34 68 L44 59"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 68 74"
      className={`w-12 h-14 sm:w-14 sm:h-16 pointer-events-none ${className}`}
      fill="none"
    >
      <path
        d="M52 8 C 14 18, 12 48, 44 62"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M34 66 L46 62 L39 51"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
