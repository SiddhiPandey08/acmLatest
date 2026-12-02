import { useEffect, useMemo, useRef, useState } from "react";
import { useScroll } from "framer-motion";
import { Lock } from "lucide-react";
import { eventsData } from "../data/eventsData";
import { EventsHeroIllustration } from "../components/events/EventsHeroIllustration";
import { EventFileModal } from "../components/events/EventFileModal";
import { useBoundaryScrollNav } from "../hooks/useBoundaryScrollNav";
import { BoundaryPullIndicators } from "../components/ui/BoundaryPullIndicators";
import { TopBarLogos } from "../components/layouts/TopBarLogos";

const ACADEMIC_YEARS = ["2026-27", "2025-26", "2024-25"];

/* ──────────────────────────────────────────────
   Solid Archival File Colors (Inspired by Reference)
   No images visible — solid colored folders with event names on tabs
   ────────────────────────────────────────────── */

const FILE_PALETTES = [
  { bg: "#780b43", text: "#ffffff" }, // Deep plum
  { bg: "#e85d1a", text: "#ffffff" }, // Vivid orange
  { bg: "#087f5b", text: "#ffffff" }, // Emerald teal
  { bg: "#d92027", text: "#ffffff" }, // Crimson red
  { bg: "#1d4ed8", text: "#ffffff" }, // Cobalt blue
  { bg: "#6d28d9", text: "#ffffff" }, // Royal purple
  { bg: "#facc15", text: "#09090b" }, // Acid yellow (dark ink)
  { bg: "#be185d", text: "#ffffff" }, // Rose magenta
  { bg: "#111114", text: "#ffffff" }, // Matte obsidian
  { bg: "#2563eb", text: "#ffffff" }, // Electric blue
];

const TAB_LANES = ["left", "center", "right"];

function ArchivalFileRow({
  event,
  index,
  isExpanded,
  onHover,
  onLeave,
  onOpenModal,
}) {
  const palette = FILE_PALETTES[index % FILE_PALETTES.length];
  const lane = TAB_LANES[index % TAB_LANES.length];

  const tabAlignment =
    lane === "left"
      ? "justify-start pl-3 sm:pl-6"
      : lane === "center"
        ? "justify-center"
        : "justify-end pr-3 sm:pr-6";

  const fileCode = `${String(index + 1).padStart(2, "0")}${String.fromCharCode(
    65 + (index % 26)
  )}`;

  return (
    <div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onOpenModal}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenModal();
        }
      }}
      className="relative -mt-3 first:mt-0 cursor-pointer select-none outline-none group"
      style={{ zIndex: index + 1 }}
    >
      {/* Protruding Curved Folder Tab with Event Name */}
      <div className={`flex ${tabAlignment}`}>
        <div
          style={{ backgroundColor: palette.bg, color: palette.text }}
          className="relative max-w-[82%] sm:max-w-[52%] px-5 sm:px-7 py-1.5 rounded-t-2xl shadow-[0_-4px_14px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:-translate-y-1"
        >
          <span
            className="block text-sm sm:text-base font-medium tracking-tight truncate"
            style={{
              fontFamily:
                "'Instrument Serif', 'Playfair Display', Georgia, serif",
            }}
          >
            {event.title}
          </span>
        </div>
      </div>

      {/* Solid-Colored File Body (Wider & More Compact Vertical Proportions) */}
      <div
        style={{
          backgroundColor: palette.bg,
          color: palette.text,
          height: isExpanded ? 142 : 36,
          transition: "height 340ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="w-full rounded-t-lg overflow-hidden shadow-[0_-8px_24px_rgba(0,0,0,0.45)] border-t border-white/10"
      >
        <div className="px-5 sm:px-8 py-3 sm:py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-6 items-start font-mono text-[11px] sm:text-xs">
          <div className="sm:col-span-2 font-bold opacity-85">{fileCode}</div>

          <div className="sm:col-span-7 leading-relaxed opacity-90 line-clamp-3">
            {event.shortDescription || event.description}
          </div>

          <div className="sm:col-span-3 sm:text-right space-y-1 opacity-90">
            <div className="font-semibold">
              {event.date || event.academicYear}
            </div>
            <div className="text-[10px] uppercase tracking-[0.18em] opacity-70 group-hover:opacity-100">
              Open File ↗
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Events() {
  const [selectedYear, setSelectedYear] = useState("2026-27");
  const [unlockedYears, setUnlockedYears] = useState(() => new Set(["2026-27"]));
  const [scrollActiveIdx, setScrollActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const { topPull, bottomPull } = useBoundaryScrollNav({
    prevTo: "/#chapters",
    prevState: { transitionDir: "up" },
    nextTo: "/blogs",
    disabled: Boolean(selectedFile),
  });

  const cabinetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cabinetRef,
    offset: ["start 65%", "end 85%"],
  });

  const eventsByYear = useMemo(() => {
    const map = {};
    ACADEMIC_YEARS.forEach((yr) => {
      map[yr] = eventsData.filter((ev) => ev.academicYear === yr);
    });
    return map;
  }, []);

  const currentEvents = eventsByYear[selectedYear] || [];

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (currentEvents.length <= 1) return;
      const idx = Math.min(
        currentEvents.length - 1,
        Math.max(0, Math.floor(latest * currentEvents.length))
      );
      setScrollActiveIdx(idx);
    });
    return () => unsubscribe();
  }, [scrollYProgress, currentEvents.length]);

  const handleYearClick = (yr) => {
    setUnlockedYears((prev) => {
      const next = new Set(prev);
      next.add(yr);
      return next;
    });
    setSelectedYear(yr);
    setScrollActiveIdx(0);
    setHoveredIdx(null);
  };

  const expandedIndex =
    hoveredIdx !== null
      ? hoveredIdx
      : Math.min(scrollActiveIdx, Math.max(0, currentEvents.length - 1));

  return (
    <div className="min-h-screen bg-[#000000] text-white pb-16 relative">
      <BoundaryPullIndicators
        topPull={topPull}
        bottomPull={bottomPull}
        prevLabel="Returning to Chapters"
        nextLabel="Continue to Blogs"
      />

      <header className="relative z-20 pt-7 sm:pt-9 pb-2 px-6 sm:px-10 lg:px-14">
        <TopBarLogos />
      </header>

      {/* =====================================================================
          1. HERO — Experimental Cut-Paper Poster "COMMUNITY EVENTS"
         ===================================================================== */}
      <EventsHeroIllustration
        onExploreClick={() =>
          cabinetRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />

      {/* =====================================================================
          2. ARCHIVE FOLDER CABINET (Wider & Compact Horizontal Proportions)
         ===================================================================== */}
      <section ref={cabinetRef} className="max-w-6xl mx-auto px-4 sm:px-6 pt-4">
        <div className="mobile-h-scroll flex flex-wrap items-end gap-2 sm:gap-3 border-b border-white/15 pb-0">
          {ACADEMIC_YEARS.map((yr) => {
            const isActive = selectedYear === yr;
            const isUnlocked = unlockedYears.has(yr);

            return (
              <button
                key={yr}
                type="button"
                onClick={() => handleYearClick(yr)}
                className={`relative px-5 sm:px-7 py-2.5 rounded-t-2xl font-mono text-xs sm:text-sm font-bold tracking-[0.16em] uppercase transition-all flex items-center gap-2 cursor-pointer border border-b-0 ${isActive
                    ? "bg-[#18181b] text-white border-white/25 translate-y-[1px] z-20"
                    : isUnlocked
                      ? "bg-[#0d0d10] text-white/65 border-white/10 hover:text-white hover:bg-[#141418]"
                      : "bg-[#070709] text-white/35 border-white/10 hover:text-white/75 hover:border-white/25"
                  }`}
              >
                {!isUnlocked && <Lock className="w-3 h-3 opacity-70" />}
                <span>{yr}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff6a00]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="bg-[#18181b] border border-t-0 border-white/20 rounded-b-3xl rounded-tr-3xl p-3.5 sm:p-6 shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
          <div className="flex flex-col pt-2">
            {currentEvents.map((ev, idx) => (
              <ArchivalFileRow
                key={`${selectedYear}-${ev.id || ev.slug || idx}`}
                event={ev}
                index={idx}
                isExpanded={expandedIndex === idx}
                onHover={() => setHoveredIdx(idx)}
                onLeave={() => setHoveredIdx(null)}
                onOpenModal={() => setSelectedFile({ event: ev, index: idx })}
              />
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            <span>FILES // {selectedYear}</span>
            <span>{currentEvents.length} RECORDS</span>
          </div>
        </div>
      </section>

      {/* Bottom Scroll-Down Transition Cue -> Blogs Page */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-14 pb-4 flex flex-col items-center gap-2.5">
        <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-white/45">
          Scroll down to continue to Blogs ↓
        </span>
      </div>

      {/* =====================================================================
          3. DETAILED FILE MODAL VIEW
         ===================================================================== */}
      <EventFileModal
        event={selectedFile?.event || null}
        onClose={() => setSelectedFile(null)}
      />
    </div>
  );
}
