import { lazy, Suspense, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { acmBytesData, CATEGORY_COLORS } from "../data/acmBytesData";
import { useBoundaryScrollNav } from "../hooks/useBoundaryScrollNav";
import { BoundaryPullIndicators } from "../components/ui/BoundaryPullIndicators";

const Footer = lazy(() => import("../components/layouts/Footer"));

/* ──────────────────────────────────────────────
   4 Structured Category Rows using Shared Tri-Color Accents
   ────────────────────────────────────────────── */
const CATEGORY_ROWS = [
  {
    id: "llms",
    label: "LLMS & AGENTS",
    railBg: "#ff6a00",
    railText: "#000000",
    bytes: acmBytesData.filter((b) => b.category === "LLMs & Agents"),
  },
  {
    id: "research",
    label: "RESEARCH & INFRA",
    railBg: "#facc15",
    railText: "#000000",
    bytes: acmBytesData.filter((b) =>
      ["Research", "Infrastructure", "Open Source AI"].includes(b.category)
    ),
  },
  {
    id: "ethics",
    label: "ETHICS & SIGAI",
    railBg: "#ff70a6",
    railText: "#000000",
    bytes: acmBytesData.filter((b) =>
      ["Ethics & Safety", "SIGAI Updates"].includes(b.category)
    ),
  },
  {
    id: "vision",
    label: "GEN AI & VISION",
    railBg: "#18181b",
    railText: "#ffffff",
    bytes: acmBytesData.filter((b) =>
      ["Generative AI", "Computer Vision"].includes(b.category)
    ),
  },
];

/**
 * Hand-drawn Minimalist Table Meeting Sketch on pure #000000 black
 */
function TableCollaborationDoodle() {
  return (
    <svg
      viewBox="0 0 360 175"
      className="w-64 sm:w-80 md:w-[340px] h-auto mx-auto"
      fill="none"
      aria-hidden="true"
    >
      <ellipse cx="180" cy="116" rx="108" ry="26" stroke="#71717a" strokeWidth="2.5" />

      <path
        d="M 192 58 C 192 36, 224 36, 224 58 L 226 84"
        stroke="#f4f4f5"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="206" cy="54" r="2" fill="#f4f4f5" />
      <circle cx="215" cy="54" r="2" fill="#f4f4f5" />
      <line x1="208" y1="64" x2="218" y2="63" stroke="#f4f4f5" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="172" y="82" width="38" height="24" rx="2" fill="#18181b" stroke="#a1a1aa" strokeWidth="2.8" />

      <path
        d="M 116 62 C 116 40, 146 40, 148 64 L 148 82"
        stroke="#f4f4f5"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="131" cy="56" r="2" fill="#f4f4f5" />
      <circle cx="139" cy="56" r="2" fill="#f4f4f5" />
      <circle cx="128" cy="65" r="1.8" fill="#f4f4f5" />

      <path
        d="M 88 94 C 84 68, 114 64, 118 88 L 120 128 M 88 94 L 84 128"
        stroke="#f4f4f5"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M 96 106 L 114 126 L 136 118"
        stroke="#f4f4f5"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="110" cy="84" r="2" fill="#f4f4f5" />
      <polygon
        points="126,84 162,90 152,118 116,112"
        fill="#18181b"
        stroke="#a1a1aa"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <polygon
        points="116,112 152,118 136,126 102,118"
        fill="#27272a"
        stroke="#a1a1aa"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      <path
        d="M 244 82 C 244 58, 274 58, 274 84 L 274 124"
        stroke="#f4f4f5"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="255" cy="74" r="2" fill="#f4f4f5" />
      <circle cx="264" cy="74" r="2" fill="#f4f4f5" />
      <path d="M 252 84 L 260 88 L 252 92" stroke="#f4f4f5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      <path
        d="M 206 106 C 206 84, 240 84, 240 108 L 244 134 M 206 106 L 200 132"
        stroke="#f4f4f5"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M 204 114 L 188 130 L 214 130"
        stroke="#f4f4f5"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path d="M 74 106 L 78 136 L 98 138" stroke="#71717a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 284 98 L 280 132 L 262 134" stroke="#71717a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 192 146 Q 222 156 250 146" stroke="#71717a" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Main ACM Bytes Page (Pure Black Ground #000000)
   ────────────────────────────────────────────── */
export default function AcmBytes() {
  const heroStageRef = useRef(null);
  const gridRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ["start start", "end start"],
  });

  const { scrollYProgress: gridScrollProgress } = useScroll({
    target: gridRef,
    offset: ["end end", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.85], [1.04, 0.56]);
  const heroOpacity = useTransform(scrollYProgress, [0.42, 0.9], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -45]);

  const gridExitScale = useTransform(gridScrollProgress, [0, 1], [1, 0.88]);
  const gridExitOpacity = useTransform(gridScrollProgress, [0, 1], [1, 0.2]);

  const { topPull } = useBoundaryScrollNav({
    prevTo: "/team",
    prevState: { scrollToBottom: true, transitionDir: "up" },
  });

  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <BoundaryPullIndicators
        topPull={topPull}
        prevLabel="Returning to Team"
        accentColor="#ff6a00"
      />

      {/* =====================================================================
          1. HERO SECTION — EDITORIAL BRUTALIST OVERSIZED TYPOGRAPHY (Pure Black #000000)
         ===================================================================== */}
      <section
        ref={heroStageRef}
        className="relative w-full h-[145vh] bg-[#000000]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between px-4 sm:px-8 lg:px-14 py-6 sm:py-8 bg-[#000000]">
          {/* Top Editorial Utility Strip */}
          <div className="relative z-10 flex items-center justify-between font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-white/60">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#ff6a00] animate-pulse" />
              <span>CHAPTER V // ACM BYTES</span>
            </div>
            <span className="hidden sm:inline border border-white/20 px-2.5 py-0.5 text-[10px] text-white/70">
              KNOWLEDGE ARCHIVE
            </span>
            <span className="text-[#ff6a00] font-bold">
              [3-MIN READS]
            </span>
          </div>

          {/* Primary Visual Focus: Bold, Oversized, Impactful Editorial Brutalist Headline */}
          <motion.div
            style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
            className="relative z-10 max-w-6xl w-full mx-auto flex flex-col items-center justify-center my-auto origin-center select-none"
          >
            {/* Top Micro Bracket Tag */}
            <div className="mb-2 sm:mb-3">
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-white/50 border border-white/15 px-3 py-1 bg-white/5">
                TCET ACM SIGAI · VOL. 2026
              </span>
            </div>

            {/* Oversized Heavy Condensed Uppercase Headline with Tight Line Spacing */}
            <div className="text-center font-anton font-black uppercase text-white tracking-[-0.04em] leading-[0.84] text-[60px] sm:text-[96px] md:text-[124px] lg:text-[148px] xl:text-[164px]">
              {/* Line 1: Overlapping Geometric Block Badge */}
              <div className="relative z-10 inline-flex items-center justify-center gap-3 sm:gap-6 flex-wrap">
                <span>WALK IN</span>
                <span className="inline-block bg-[#ff6a00] text-black font-mono text-xs sm:text-sm lg:text-base font-black px-3 sm:px-4 py-1 tracking-widest -rotate-2 border border-black shadow-[4px_4px_0px_#ffffff]">
                  FAST-TRACK
                </span>
              </div>

              {/* Line 2: Heavy White Stacked Text */}
              <div className="relative z-20 -mt-2 sm:-mt-4 md:-mt-6 text-white/95">
                <span>WITH THE</span>
              </div>

              {/* Line 3: Selected Word Highlighted in Vibrant High-Voltage Orange */}
              <div className="relative z-30 -mt-2 sm:-mt-4 md:-mt-6 inline-flex items-baseline justify-center">
                <span className="text-[#ff6a00] drop-shadow-[0_16px_48px_rgba(255,106,0,0.45)]">
                  CONTEXT.
                </span>
                <span className="font-mono text-[11px] sm:text-sm tracking-widest text-white/35 ml-2.5 align-super">
                  [ 05 ]
                </span>
              </div>
            </div>

            {/* Interwoven Minimal Hand-Drawn Doodle Illustration with Geometric Framing */}
            <div className="relative z-20 my-3 sm:my-5 max-w-sm mx-auto">
              <div className="relative px-6 py-2">
                {/* Geometric Crosshair Accents */}
                <span className="absolute top-0 left-0 font-mono text-xs text-[#ff6a00] leading-none" aria-hidden="true">+</span>
                <span className="absolute top-0 right-0 font-mono text-xs text-[#facc15] leading-none" aria-hidden="true">+</span>
                <span className="absolute bottom-0 left-0 font-mono text-xs text-[#ff70a6] leading-none" aria-hidden="true">+</span>
                <span className="absolute bottom-0 right-0 font-mono text-xs text-[#ff6a00] leading-none" aria-hidden="true">+</span>

                <TableCollaborationDoodle />
              </div>
            </div>

            {/* Subtitle & Metadata: Clean Hierarchy */}
            <div className="relative z-10 max-w-md mx-auto text-center space-y-1.5">
              <p className="font-mono text-xs sm:text-[13px] tracking-[0.16em] uppercase text-white/80 leading-relaxed">
                Pull past AI breakthroughs, papers, and insights in under 3 minutes.
              </p>
              <div className="flex items-center justify-center gap-2 font-mono text-[9.5px] sm:text-[10px] text-white/40 tracking-[0.2em] uppercase">
                <span>LLMs &amp; Agents</span>
                <span>·</span>
                <span>Research</span>
                <span>·</span>
                <span>Gen AI</span>
              </div>
            </div>
          </motion.div>

          {/* Bottom Navigation Strip */}
          <div className="relative z-10 flex items-center justify-between font-mono text-xs tracking-[0.18em] uppercase text-white/60">
            <span>[ 05 // ARCHIVE ]</span>
            <span className="hover:text-[#ff6a00] transition-colors cursor-default">
              Scroll to explore Bytes ↓
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. CATEGORIZED HORIZONTAL MATRIX GRID (Zooms out into Newsletter)
         ===================================================================== */}
      <section
        ref={gridRef}
        className="w-full bg-[#000000] text-white border-t border-white/15 overflow-x-clip"
      >
        <motion.div
          style={{ scale: gridExitScale, opacity: gridExitOpacity }}
          className="origin-bottom"
        >
        <div className="w-full bg-[#09090b] text-white py-3.5 sm:py-5 overflow-hidden border-b border-white/15">
          <div className="flex items-center justify-around gap-8 sm:gap-14 whitespace-nowrap font-sans font-light uppercase tracking-[0.06em] text-2xl sm:text-4xl md:text-5xl select-none px-4">
            <span>CATEGORIES</span>
            <span>CATEGORIES</span>
            <span className="hidden sm:inline">CATEGORIES</span>
            <span className="hidden lg:inline">CATEGORIES</span>
          </div>
        </div>

        <div className="divide-y divide-white/15 border-b border-white/15">
          {CATEGORY_ROWS.map((row) => (
            <div
              key={row.id}
              className="flex flex-col sm:flex-row items-stretch min-h-[245px]"
            >
              <div
                style={{ backgroundColor: row.railBg, color: row.railText || "#ffffff" }}
                className="w-full sm:w-28 md:w-32 shrink-0 flex items-center justify-center py-3 sm:py-6 px-3 border-b sm:border-b-0 sm:border-r border-white/15"
              >
                <span className="font-mono font-bold uppercase tracking-[0.14em] text-xs sm:text-sm md:text-[15px] text-center sm:-rotate-90 sm:whitespace-nowrap">
                  {row.label}
                </span>
              </div>

              <div className="flex-1 overflow-x-auto no-scrollbar">
                <div className="grid grid-flow-col auto-cols-[minmax(270px,1fr)] sm:auto-cols-[minmax(300px,1fr)] h-full divide-x divide-white/15">
                  {row.bytes.map((byte) => (
                    <article
                      key={byte.id}
                      tabIndex={0}
                      className="group bg-[#000000] hover:bg-[#111116] focus-within:bg-[#111116] p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 outline-none"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="border border-white/30 group-hover:hidden group-focus-within:hidden px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-white/80 truncate max-w-[62%]">
                            {byte.tags[0] || byte.category}
                          </span>
                          <span
                            className={`hidden group-hover:inline-block group-focus-within:inline-block font-mono text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 ${
                              CATEGORY_COLORS[byte.category] || "bg-[#ff6a00] text-black"
                            }`}
                          >
                            {byte.category}
                          </span>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="border border-white/30 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-white/80">
                              {byte.date}
                            </span>
                            <span className="hidden group-hover:inline-block group-focus-within:inline-block border border-[#ff6a00]/60 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[#ff6a00]">
                              {byte.readTime}
                            </span>
                          </div>
                        </div>

                        <h3 className="font-sans text-sm sm:text-[15px] font-semibold uppercase tracking-tight leading-snug text-white group-hover:text-[#ff6a00] group-focus-within:text-[#ff6a00] transition-colors">
                          {byte.title}
                        </h3>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/12 group-hover:border-[#ff6a00]/40 transition-colors">
                        <p className="font-sans text-xs sm:text-[13px] text-white/70 group-hover:text-white/95 group-focus-within:text-white/95 leading-relaxed line-clamp-2 group-hover:line-clamp-none group-focus-within:line-clamp-none transition-colors">
                          {byte.summary}
                        </p>

                        {/* Full Tags Reveal on Hover/Focus */}
                        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
                          <div className="min-h-0 overflow-hidden">
                            <div className="flex flex-wrap gap-1.5 pt-3 mt-3 border-t border-white/10">
                              {byte.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="font-mono text-[9.5px] uppercase tracking-wider px-2 py-0.5 border border-white/25 text-white/80"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full h-12 bg-[#000000] px-5 flex items-center justify-between border-t border-white/10">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
            TCET ACM SIGAI // {acmBytesData.length} BYTES
          </span>
          <ArrowDownRight className="w-4 h-4 text-white/65" />
        </div>
        </motion.div>
      </section>

      {/* =====================================================================
          3. MODULAR SIGAI FOOTER + NEWSLETTER + AI ARCADE (Deferred Chunk)
         ===================================================================== */}
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
