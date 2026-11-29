import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { BoundaryPullIndicators } from "../components/ui/BoundaryPullIndicators";
import { useBoundaryScrollNav } from "../hooks/useBoundaryScrollNav";

/* ──────────────────────────────────────────────
   Tejas Magazine Archive — Complete Edition Data
   ────────────────────────────────────────────── */
const MAGAZINES = [
  {
    id: "vol-1",
    title: "Tejas Vol 1",
    editionTag: "INAUGURAL ISSUE",
    bookLink: "https://online.pubhtml5.com/hiwar/abef/",
    image: {
      url: "https://res.cloudinary.com/df9us90ur/image/upload/v1728923642/TejasVol1.avif",
    },
    year: 2022,
    fallbackBg: "#ea580c",
    fallbackInk: "#ffffff",
  },
  {
    id: "vol-2",
    title: "Tejas Vol 2",
    editionTag: "NEURAL FRONTIERS",
    bookLink: "https://pubhtml5.com/hiwar/uqpn/",
    image: {
      url: "https://res.cloudinary.com/df9us90ur/image/upload/v1728923716/TejasVol2.avif",
    },
    year: 2023,
    fallbackBg: "#15803d",
    fallbackInk: "#ffffff",
  },
  {
    id: "vol-3-1",
    title: "Tejas Vol 3.1",
    editionTag: "GENERATIVE SHIFT",
    bookLink: "https://pubhtml5.com/hiwar/vfrp/",
    image: {
      url: "https://res.cloudinary.com/df9us90ur/image/upload/v1728923748/TejasVol3.1.avif",
    },
    year: 2023,
    fallbackBg: "#1e3a8a",
    fallbackInk: "#ffffff",
  },
  {
    id: "vol-3-2",
    title: "Tejas Vol 3.2",
    editionTag: "MONOGRAPH EDITION",
    bookLink: "https://pubhtml5.com/hiwar/bcxj/",
    image: {
      url: "https://res.cloudinary.com/df9us90ur/image/upload/v1729399795/TejasVol3.2.jpg",
    },
    year: 2024,
    fallbackBg: "#18181b",
    fallbackInk: "#f4f4f5",
  },
  {
    id: "vol-4-1",
    title: "Tejas Vol 4.1",
    editionTag: "COGNITIVE SYSTEMS",
    bookLink: "https://online.pubhtml5.com/eqdgd/rjrs/",
    image: {
      url: "https://res.cloudinary.com/df9us90ur/image/upload/v1729399795/TejasVol4.1.jpg",
    },
    year: 2024,
    fallbackBg: "#1d4ed8",
    fallbackInk: "#ffffff",
  },
  {
    id: "vol-4-2",
    title: "Tejas Vol 4.2",
    editionTag: "QUANTUM & EDGE",
    bookLink: "https://online.pubhtml5.com/rylr/mdds/",
    image: {
      url: "https://res.cloudinary.com/df9us90ur/image/upload/v1748405489/TejasVolume42.jpg",
    },
    year: 2024,
    fallbackBg: "#3f6212",
    fallbackInk: "#f7fee7",
  },
  {
    id: "vol-5-1",
    title: "Tejas Vol 5.1",
    editionTag: "SYNTHESIS ISSUE",
    bookLink: "https://online.pubhtml5.com/fmpgh/fjuo/",
    image: {
      url: "https://i.ibb.co/mCWvTLqX/Tejas-5-1-Main.jpg",
    },
    year: 2025,
    fallbackBg: "#be123c",
    fallbackInk: "#ffffff",
  },
  {
    id: "vol-5-2",
    title: "Tejas Vol 5.2",
    editionTag: "LATEST ISSUE",
    bookLink: "https://online.pubhtml5.com/ammcl/bsop/",
    image: {
      url: "https://online.pubhtml5.com/ammcl/bsop/files/shot.jpg",
    },
    year: 2025,
    fallbackBg: "#111115",
    fallbackInk: "#ffffff",
  },
];

/* ──────────────────────────────────────────────
   Scalloped Wavy Arch Divider
   ────────────────────────────────────────────── */
function ScallopedArchDivider() {
  const scallops = Array.from({ length: 28 }, (_, i) => {
    const startX = i * 50;
    const midX = startX + 25;
    const endX = startX + 50;
    return `Q ${midX},2 ${endX},22`;
  }).join(" ");

  return (
    <div
      className="relative w-full max-w-6xl mx-auto overflow-hidden select-none py-1"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1400 32"
        className="w-full h-5 sm:h-7 block text-white/35"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d={`M 0,22 ${scallops}`}
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="25" cy="4" r="2.2" fill="#ff6a00" />
        <circle cx="700" cy="4" r="2.5" fill="#facc15" />
        <circle cx="1375" cy="4" r="2.2" fill="#ff70a6" />
      </svg>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Individual Magazine Cover Card in the Curved Arc
   ────────────────────────────────────────────── */
function ArcMagazineCard({ mag, isActive, onClick }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      layout
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`${mag.title} (${mag.year}) - ${isActive ? "Click to open reader" : "Click to focus"
        }`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer select-none outline-none ${isActive
          ? "border-2 border-[#ff6a00] shadow-[0_22px_55px_rgba(255,106,0,0.42)]"
          : "border-2 border-white/20 hover:border-white/50 shadow-[0_14px_35px_rgba(0,0,0,0.75)]"
        }`}
      style={{
        width: "clamp(120px, 16vw, 185px)",
        aspectRatio: "3 / 4.15",
        backgroundColor: mag.fallbackBg,
      }}
    >
      {!imgError ? (
        <img
          src={mag.image.url}
          alt={`${mag.title} cover`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          className="w-full h-full p-4 flex flex-col justify-between text-left"
          style={{ backgroundColor: mag.fallbackBg, color: mag.fallbackInk }}
        >
          <div className="font-mono text-[9px] font-bold uppercase tracking-widest opacity-80">
            TCET SIGAI
          </div>
          <div>
            <p className="font-mono text-[8px] uppercase tracking-wider opacity-75 mb-1">
              {mag.editionTag}
            </p>
            <div className="font-sans font-black text-base sm:text-lg leading-tight uppercase">
              {mag.title}
            </div>
          </div>
          <div className="font-mono text-[9px] uppercase tracking-widest opacity-75">
            {mag.year}
          </div>
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.08] to-transparent"
        aria-hidden="true"
      />

      {isActive && (
        <div className="absolute top-2 left-2 right-2 flex items-center justify-between z-10 pointer-events-none">
          <span className="bg-[#ff6a00] text-black font-mono text-[9px] font-black uppercase px-2 py-0.5 rounded-[2px] shadow-[2px_2px_0px_#000000]">
            ACTIVE
          </span>
          <span className="bg-black/80 backdrop-blur-sm text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-[2px] border border-white/20">
            {mag.year}
          </span>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-2.5 pt-6 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="font-mono text-[9.5px] font-bold uppercase text-white tracking-wider truncate max-w-[80%]">
          {mag.title}
        </span>
        <ArrowUpRight className="w-3.5 h-3.5 text-[#ff6a00] shrink-0" />
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Main Publications Page — Tejas Digital Section
   ────────────────────────────────────────────── */
export default function Publications() {
  const [activeIndex, setActiveIndex] = useState(7);
  const activeMag = MAGAZINES[activeIndex] || MAGAZINES[0];

  const { topPull, bottomPull } = useBoundaryScrollNav({
    prevTo: "/blogs",
    prevState: { fromNext: true, transitionDir: "up" },
    nextTo: "/team",
    nextState: { transitionDir: "down" },
  });

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : MAGAZINES.length - 1));
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev < MAGAZINES.length - 1 ? prev + 1 : 0));
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "Enter" && !e.target.closest("button, a")) {
        window.open(activeMag.bookLink, "_blank", "noopener,noreferrer");
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeMag.bookLink, handleNext, handlePrev]);

  const getCardTransform = (idx) => {
    const total = MAGAZINES.length;
    let diff = (idx - activeIndex) % total;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    const isVisible = Math.abs(diff) <= 3;
    if (!isVisible) {
      return {
        x: diff * 220,
        y: 220,
        rotate: diff * 45,
        scale: 0.5,
        zIndex: 0,
        opacity: 0,
        pointerEvents: "none",
      };
    }

    const stepX = 145;
    const x = diff * stepX;
    const y = diff === 0 ? -28 : Math.pow(Math.abs(diff), 2) * 22;
    const rotate = diff * 16.5;
    const scale = diff === 0 ? 1.08 : Math.max(0.74, 1 - Math.abs(diff) * 0.09);
    const zIndex = 30 - Math.abs(diff) * 5;
    const opacity = diff === 0 ? 1 : Math.max(0.65, 1 - Math.abs(diff) * 0.12);

    return {
      x,
      y,
      rotate,
      scale,
      zIndex,
      opacity,
      pointerEvents: "auto",
    };
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-[#ff6a00] selection:text-black flex flex-col justify-between overflow-x-hidden relative">
      <BoundaryPullIndicators
        topPull={topPull}
        bottomPull={bottomPull}
        prevLabel="Returning to Blogs"
        nextLabel="Continue to Team"
      />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-12 flex flex-col items-center">
        <div className="w-full flex items-center justify-between font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-white/50 border-b border-white/10 pb-3 mb-6 sm:mb-8">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#facc15]" />
            <span>CHAPTER III // TEJAS MAGAZINE</span>
          </div>
          <span className="hidden sm:inline text-white/40">
            ALL EIGHT VOLUMES IN ARCHIVE
          </span>
          <span className="text-[#ff6a00] font-bold">
            [ DIGITAL REPOSITORY ]
          </span>
        </div>

        <div className="relative w-full max-w-5xl h-[280px] sm:h-[340px] md:h-[390px] flex items-center justify-center overflow-visible select-none my-2 sm:my-4">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#ff6a00]/15 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative w-full h-full flex items-center justify-center">
            {MAGAZINES.map((mag, idx) => {
              const diff = (idx - activeIndex) % MAGAZINES.length;
              const normalizedDiff =
                diff > MAGAZINES.length / 2
                  ? diff - MAGAZINES.length
                  : diff < -MAGAZINES.length / 2
                    ? diff + MAGAZINES.length
                    : diff;
              const isActive = normalizedDiff === 0;
              const transform = getCardTransform(idx);

              return (
                <motion.div
                  key={mag.id}
                  animate={transform}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 28,
                    mass: 0.6,
                  }}
                  className="absolute origin-bottom will-change-transform"
                  style={{ zIndex: transform.zIndex }}
                >
                  <ArcMagazineCard
                    mag={mag}
                    isActive={isActive}
                    onClick={() => {
                      if (isActive) {
                        window.open(mag.bookLink, "_blank", "noopener,noreferrer");
                      } else {
                        setActiveIndex(idx);
                      }
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="w-full my-2 sm:my-4">
          <ScallopedArchDivider />
        </div>

        <div className="text-center my-2 sm:my-4 select-none max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-2 font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-white/55">
            <span>TCET ACM SIGAI</span>
            <span className="text-[#ff6a00]">✦</span>
            <span>TECHNICAL PUBLICATION ARCHIVE</span>
          </div>

          <h1 className="font-anton font-black uppercase text-white tracking-[-0.035em] leading-[0.88] text-5xl sm:text-7xl md:text-8xl lg:text-[96px]">
            TEJAS <span className="text-[#ff6a00]">DIGITAL</span>
          </h1>

          <p className="mt-2 font-mono text-xs sm:text-sm text-white/65 uppercase tracking-[0.16em]">
            Click any magazine in the arc to focus · Click active card to launch reader
          </p>
        </div>

        <div className="w-full max-w-4xl mx-auto my-4 sm:my-6 p-4 sm:p-5 bg-[#09090b] border border-white/15 rounded-xl shadow-[0_12px_36px_rgba(0,0,0,0.7)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={handlePrev}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-white/70 hover:text-white px-3.5 py-2 border border-white/20 hover:border-white/50 transition-colors cursor-pointer"
            aria-label="Previous edition"
          >
            <ChevronLeft className="w-4 h-4 text-[#ff6a00]" />
            <span>PREV</span>
          </button>

          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-center sm:text-left">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#facc15]">
                {activeMag.editionTag} // {activeMag.year}
              </div>
              <div className="font-sans font-black text-lg sm:text-xl text-white uppercase tracking-tight">
                {activeMag.title}
              </div>
            </div>

            <a
              href={activeMag.bookLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#ff6a00] hover:bg-white hover:text-black text-black font-mono text-xs font-black uppercase tracking-[0.16em] px-5 py-2.5 rounded-[2px] transition-colors cursor-pointer shadow-[3px_3px_0px_#ffffff]"
            >
              <BookOpen className="w-4 h-4" />
              <span>LAUNCH FLIPBOOK</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-white/70 hover:text-white px-3.5 py-2 border border-white/20 hover:border-white/50 transition-colors cursor-pointer"
            aria-label="Next edition"
          >
            <span>NEXT</span>
            <ChevronRight className="w-4 h-4 text-[#ff6a00]" />
          </button>
        </div>
      </main>
    </div>
  );
}