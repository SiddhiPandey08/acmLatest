import { lazy, Suspense, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { acmBytesData, CATEGORY_COLORS } from "../data/acmBytesData";
import { useBoundaryScrollNav } from "../hooks/useBoundaryScrollNav";
import { BoundaryPullIndicators } from "../components/ui/BoundaryPullIndicators";
import { TopBarLogos } from "../components/layouts/TopBarLogos";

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

const HERO_EASE = [0.22, 1, 0.36, 1];

/* ──────────────────────────────────────────────
   Hero pieces
   ────────────────────────────────────────────── */

/** Clapperboard icon */
function Clapper() {
  return (
    <svg
      viewBox="0 0 116 86"
      className="w-14 sm:w-20 h-auto shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <g style={{ transformOrigin: "14px 24px", transform: "rotate(-1deg)" }}>
        <rect x="12" y="10" width="90" height="14" rx="1.5" fill="#18181b" stroke="#f4f4f5" strokeWidth="2.6" />
        <line x1="27" y1="10" x2="35" y2="24" stroke="#ff6a00" strokeWidth="3.4" />
        <line x1="45" y1="10" x2="53" y2="24" stroke="#facc15" strokeWidth="3.4" />
        <line x1="63" y1="10" x2="71" y2="24" stroke="#ff70a6" strokeWidth="3.4" />
        <line x1="81" y1="10" x2="89" y2="24" stroke="#f4f4f5" strokeWidth="3.4" />
      </g>
      <rect x="14" y="27" width="90" height="46" rx="2.5" fill="#09090b" stroke="#a1a1aa" strokeWidth="2.6" />
      <line x1="24" y1="40" x2="68" y2="40" stroke="#71717a" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="24" y1="51" x2="58" y2="51" stroke="#71717a" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="24" y1="62" x2="76" y2="62" stroke="#71717a" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="86" cy="57" r="6.5" stroke="#ff6a00" strokeWidth="2.4" />
    </svg>
  );
}

const TAGLINE = "Quick cuts of AI papers, model releases, and research notes.";

/* ──────────────────────────────────────────────
   Main ACM Bytes Page
   ────────────────────────────────────────────── */
export default function AcmBytes() {
  const heroRef = useRef(null);
  const gridRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const stageOpacity = useTransform(scrollYProgress, [0.3, 1], [1, 0.25]);

  const { scrollYProgress: gridScrollProgress } = useScroll({
    target: gridRef,
    offset: ["end end", "end start"],
  });
  const gridExitScale = useTransform(gridScrollProgress, [0, 1], [1, 0.9]);
  const gridExitOpacity = useTransform(gridScrollProgress, [0, 1], [1, 0.22]);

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

      <header className="relative z-20 pt-7 sm:pt-9 pb-2 px-6 sm:px-10 lg:px-14">
        <TopBarLogos />
      </header>

      {/* =====================================================================
          1. HERO — Immediate visible stage with subtle CSS hover transitions
         ===================================================================== */}
      <section
        ref={heroRef}
        className="relative w-full h-[100svh] min-h-[560px] bg-[#000000]"
      >
        <motion.div
          style={{ opacity: stageOpacity }}
          className="relative w-full h-full bg-[#09090b] border-b-2 border-white/20 overflow-hidden select-none"
        >
          {/* Stage content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16 pb-12 gap-4 sm:gap-6 bg-black">
            {/* Spotlight cone */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-full"
              style={{
                background:
                  "radial-gradient(ellipse 55% 70% at 50% 0%, rgba(255,106,0,0.28), rgba(250,204,21,0.08) 55%, transparent 80%)",
              }}
            />

            <div className="relative">
              <Clapper />
            </div>

            {/* Title with light CSS hover transition */}
            <div className="relative">
              <h1 className="relative font-anton font-black uppercase tracking-[-0.015em] leading-[0.92] text-[56px] sm:text-[92px] md:text-[128px] lg:text-[160px] xl:text-[184px]">
                <span className="block text-white transition-all duration-300 ease-out hover:text-[#facc15] hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  BYTE-SIZED
                </span>
                <span className="block text-[#ff6a00] mt-1 transition-all duration-300 ease-out hover:text-white hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  CONTEXT.
                </span>
              </h1>
            </div>

            {/* Tri-colour rule */}
            <div
              aria-hidden="true"
              className="h-[3px] w-48 sm:w-72 bg-gradient-to-r from-[#ff6a00] via-[#facc15] to-[#ff70a6]"
            />

            {/* Tagline */}
            <p className="relative max-w-sm sm:max-w-xl font-mono text-xs sm:text-sm tracking-[0.15em] uppercase text-white/75 leading-relaxed [text-wrap:balance] transition-colors duration-200 ease-out hover:text-white motion-reduce:transition-none">
              {TAGLINE}
            </p>

            {/* Footlight bar */}
            <div className="absolute bottom-0 inset-x-0 h-2 bg-gradient-to-r from-[#ff6a00]/70 via-[#facc15]/50 to-[#ff70a6]/70" />
          </div>
        </motion.div>
      </section>

      {/* =====================================================================
          2. CATEGORIZED HORIZONTAL MATRIX GRID (unchanged)
         ===================================================================== */}
      <section
        ref={gridRef}
        className="w-full bg-[#000000] text-white border-t border-white/15 overflow-x-clip"
      >
        <motion.div
          style={{ scale: gridExitScale, opacity: gridExitOpacity }}
          className="origin-bottom"
        >
          <div className="w-full bg-[#09090b] text-white py-4 sm:py-6 overflow-hidden border-b border-white/15">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, ease: HERO_EASE }}
              className="flex items-center justify-around gap-10 sm:gap-16 whitespace-nowrap font-sans font-light uppercase tracking-[0.12em] text-2xl sm:text-4xl md:text-5xl select-none px-6"
            >
              <span>CATEGORIES</span>
              <span>CATEGORIES</span>
              <span className="hidden sm:inline">CATEGORIES</span>
              <span className="hidden lg:inline">CATEGORIES</span>
            </motion.div>
          </div>

          <div className="divide-y divide-white/15 border-b border-white/15">
            {CATEGORY_ROWS.map((row, rowIdx) => (
              <motion.div
                key={row.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: Math.min(rowIdx * 0.08, 0.24), ease: HERO_EASE }}
                className="flex flex-col sm:flex-row items-stretch min-h-[260px]"
              >
                <div
                  style={{ backgroundColor: row.railBg, color: row.railText || "#ffffff" }}
                  className="w-full sm:w-28 md:w-32 shrink-0 flex items-center justify-center py-3.5 sm:py-6 px-3 border-b sm:border-b-0 sm:border-r border-white/15"
                >
                  <span className="font-mono font-bold uppercase tracking-[0.16em] text-xs sm:text-sm md:text-[15px] text-center sm:-rotate-90 sm:whitespace-nowrap">
                    {row.label}
                  </span>
                </div>

                <div className="flex-1 overflow-x-auto no-scrollbar">
                  <div className="grid grid-flow-col auto-cols-[minmax(280px,1fr)] sm:auto-cols-[minmax(320px,1fr)] h-full divide-x divide-white/15">
                    {row.bytes.map((byte, cardIdx) => (
                      <motion.article
                        key={byte.id}
                        tabIndex={0}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.45, delay: Math.min(cardIdx * 0.05, 0.25), ease: HERO_EASE }}
                        whileHover={{ y: -2 }}
                        className="group bg-[#000000] hover:bg-[#111116] focus-within:bg-[#111116] p-5 sm:p-7 flex flex-col justify-between transition-colors duration-300 outline-none"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-4">
                            <span className="border border-white/30 group-hover:hidden group-focus-within:hidden px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-white/80 truncate max-w-[62%]">
                              {byte.tags[0] || byte.category}
                            </span>
                            <span
                              className={`hidden group-hover:inline-block group-focus-within:inline-block font-mono text-[9.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 ${CATEGORY_COLORS[byte.category] || "bg-[#ff6a00] text-black"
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

                          <h3 className="font-sans text-sm sm:text-[15px] font-semibold uppercase tracking-normal leading-relaxed text-white group-hover:text-[#ff6a00] group-focus-within:text-[#ff6a00] transition-colors">
                            {byte.title}
                          </h3>
                        </div>

                        <div className="mt-5 pt-3.5 border-t border-white/12 group-hover:border-[#ff6a00]/40 transition-colors">
                          <p className="font-sans text-xs sm:text-[13px] text-white/70 group-hover:text-white/95 group-focus-within:text-white/95 leading-relaxed line-clamp-2 group-hover:line-clamp-none group-focus-within:line-clamp-none transition-colors">
                            {byte.summary}
                          </p>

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
                      </motion.article>
                    ))}
                  </div>
                </div>
              </motion.div>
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