import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Continuous high-contrast circuit illustration confined to the black upper zone
 * (Hero + TCET ACM SIGAI Introduction). Uses dual-pass vector halos (lightweight,
 * no expensive SVG filter blurs) for bright, crisp glow along the scroll path.
 */
export function BlackZoneCircuit({ scrollYProgress }) {
  const introTraceLength = useTransform(scrollYProgress, [0.06, 0.78], [0, 1]);
  const introExtOpacity = useTransform(scrollYProgress, [0.05, 0.1], [0, 1]);
  const introNodeOpacity = useTransform(scrollYProgress, [0.08, 0.55], [0, 1]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 1420"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
      >
        <defs>
          <marker
            id="bzArrowWhite"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="rgba(255,255,255,0.88)" />
          </marker>
          <marker
            id="bzArrowBlue"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#facc15" />
          </marker>
          <marker
            id="bzArrowOrange"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#ff6a00" />
          </marker>
          <marker
            id="bzArrowPink"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#ff70a6" />
          </marker>
        </defs>

        {/* HERO ZONE CIRCUIT (y: 0 .. 760) — Crisp high-contrast traces + soft vector halos */}
        <path
          d="M210 10 V145 Q210 175 240 175 H430 M1010 135 H1220 Q1250 135 1250 165 V520 Q1250 550 1220 550 H1080"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="2.2"
          strokeDasharray="8 6"
          strokeLinecap="round"
        />

        <path
          d="M270 10 V110 Q270 140 240 140 H105 Q75 140 75 170 V600 Q75 630 105 630 H185"
          stroke="rgba(255,255,255,0.62)"
          strokeWidth="2.4"
          strokeLinecap="round"
          markerEnd="url(#bzArrowWhite)"
        />
        <path
          d="M75 140 H165"
          stroke="rgba(255,255,255,0.8)"
          strokeWidth="2.4"
          markerEnd="url(#bzArrowWhite)"
        />

        {/* Prominent Orange Hero Trace (halo + bright core) */}
        <path
          d="M245 545 Q325 650 510 670"
          stroke="#ff6a00"
          strokeOpacity="0.26"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M245 545 Q325 650 510 670"
          stroke="#ff7b1c"
          strokeOpacity="0.96"
          strokeWidth="2.6"
          strokeLinecap="round"
          markerEnd="url(#bzArrowOrange)"
        />

        {/* Prominent Electric-Blue Hero Trace (halo + bright core) */}
        <path
          d="M975 10 V95 Q975 125 1005 125 H1145"
          stroke="#38bdf8"
          strokeOpacity="0.26"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M975 10 V95 Q975 125 1005 125 H1145"
          stroke="#38bdf8"
          strokeOpacity="0.96"
          strokeWidth="2.6"
          strokeLinecap="round"
          markerEnd="url(#bzArrowBlue)"
        />

        <path
          d="M1230 210 H1320 Q1350 210 1350 240 V545 Q1350 575 1320 575 H1145 Q1115 575 1115 605 V655"
          stroke="rgba(255,255,255,0.58)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Hero Terminal Nodes with Outer Accent Glow Ring */}
        <g transform="translate(215, 505)">
          <circle r="48" stroke="#ff6a00" strokeOpacity="0.24" strokeWidth="6" />
          <circle r="44" fill="#000000" stroke="rgba(255,255,255,0.82)" strokeWidth="2.5" />
          <circle r="14" fill="#ff6a00" />
        </g>

        <g transform="translate(1190, 210)">
          <circle r="40" stroke="#38bdf8" strokeOpacity="0.24" strokeWidth="6" />
          <circle r="36" fill="#000000" stroke="rgba(255,255,255,0.8)" strokeWidth="2.5" />
          <circle r="12" fill="#38bdf8" />
        </g>

        <rect
          x="1055"
          y="632"
          width="58"
          height="58"
          rx="14"
          fill="#000000"
          stroke="rgba(255,255,255,0.72)"
          strokeWidth="2.4"
        />

        {/* INTRODUCTION ZONE SCROLL PATH (y: 670 .. 1380) — Hidden at top, extends cleanly on scroll */}
        <motion.path
          d="M215 552 V1240 Q215 1280 255 1280 H360"
          stroke="rgba(255,255,255,0.62)"
          strokeWidth="2.4"
          strokeLinecap="round"
          style={{ pathLength: introTraceLength, opacity: introExtOpacity }}
        />

        {/* Scroll-Animated Orange Trace + Halo extending strictly from the hero arrow tip (510, 670) */}
        <motion.path
          d="M510 670 H545 Q585 670 585 710 V820 Q585 860 545 860 H130 Q90 860 90 900 V1350"
          stroke="#ff6a00"
          strokeOpacity="0.24"
          strokeWidth="7"
          strokeLinecap="round"
          style={{ pathLength: introTraceLength, opacity: introExtOpacity }}
        />
        <motion.path
          d="M510 670 H545 Q585 670 585 710 V820 Q585 860 545 860 H130 Q90 860 90 900 V1350"
          stroke="#ff7b1c"
          strokeOpacity="0.96"
          strokeWidth="2.6"
          strokeLinecap="round"
          style={{ pathLength: introTraceLength, opacity: introExtOpacity }}
          markerEnd="url(#bzArrowOrange)"
        />

        {/* Scroll-Animated Electric-Blue Trace + Halo */}
        <motion.path
          d="M1084 690 V940 Q1084 980 1124 980 H1265 Q1305 980 1305 1020 V1340"
          stroke="#38bdf8"
          strokeOpacity="0.22"
          strokeWidth="7"
          strokeLinecap="round"
          style={{ pathLength: introTraceLength, opacity: introExtOpacity }}
        />
        <motion.path
          d="M1084 690 V940 Q1084 980 1124 980 H1265 Q1305 980 1305 1020 V1340"
          stroke="#38bdf8"
          strokeOpacity="0.94"
          strokeWidth="2.6"
          strokeDasharray="8 6"
          strokeLinecap="round"
          style={{ pathLength: introTraceLength, opacity: introExtOpacity }}
          markerEnd="url(#bzArrowBlue)"
        />

        <motion.g style={{ opacity: introNodeOpacity }}>
          <g transform="translate(1305, 1140)">
            <circle r="38" stroke="#facc15" strokeOpacity="0.24" strokeWidth="6" />
            <circle r="34" fill="#000000" stroke="rgba(255,255,255,0.78)" strokeWidth="2.4" />
            <circle r="11" fill="#facc15" />
          </g>
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * Continuous pure black divider with subtle circuit grid markings.
 */
export function BlackToGreyBlendBand() {
  return (
    <div
      className="relative w-full h-16 sm:h-20 bg-[#000000] border-t border-b border-white/10 pointer-events-none select-none flex items-center justify-between px-6 sm:px-12"
      aria-hidden="true"
    >
      <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/30">
        TCET ACM SIGAI // SECTION TRANSITION
      </span>
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#ff6a00]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#facc15]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#ff70a6]" />
      </div>
    </div>
  );
}
