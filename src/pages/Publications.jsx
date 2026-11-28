import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BoundaryPullIndicators } from "../components/ui/BoundaryPullIndicators";

/* ──────────────────────────────────────────────
   Tejas Magazine Archive — Front Cover Data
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
   Glossy macOS-Style Butter-Yellow Folder Icon (Matching Tejas Digital)
   ────────────────────────────────────────────── */
function YellowFolderIcon({ className = "w-16 h-12" }) {
  return (
    <svg
      viewBox="0 0 96 76"
      className={`${className} drop-shadow-[0_10px_20px_rgba(245,234,109,0.22)]`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="folderTabGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f3e568" />
          <stop offset="100%" stopColor="#d8c338" />
        </linearGradient>
        <linearGradient id="folderFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fbf28d" />
          <stop offset="100%" stopColor="#ead54a" />
        </linearGradient>
      </defs>
      {/* Back Tab Layer */}
      <path
        d="M6 12 C6 7, 10 4, 15 4 H36 C40 4, 43 7, 46 11 L49 14 H84 C88 14, 92 18, 92 22 V62 C92 67, 88 71, 83 71 H13 C8 71, 4 67, 4 62 V14 Z"
        fill="url(#folderTabGrad)"
      />
      {/* Front Pocket Layer */}
      <rect
        x="4"
        y="20"
        width="88"
        height="51"
        rx="8"
        fill="url(#folderFrontGrad)"
        stroke="#fef9c3"
        strokeWidth="1"
      />
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Front-Cover Magazine Card inside "Tejas Digital" Folder
   ────────────────────────────────────────────── */
function FrontCoverCard({ mag }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={mag.bookLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Read ${mag.title} (${mag.year})`}
      className="group flex flex-col items-start text-left outline-none cursor-pointer"
    >
      {/* Portrait Front Cover */}
      <div
        className="relative w-full aspect-[3/4] rounded-[3px] overflow-hidden shadow-[0_8px_20px_rgba(0,0,0,0.24)] border border-black/15 transition-all duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03] group-hover:shadow-[0_18px_34px_rgba(0,0,0,0.34)]"
        style={{ backgroundColor: mag.fallbackBg }}
      >
        {!imgError ? (
          <img
            src={mag.image.url}
            alt={`${mag.title} front cover`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div
            className="w-full h-full p-3 sm:p-4 flex flex-col justify-between"
            style={{ backgroundColor: mag.fallbackBg, color: mag.fallbackInk }}
          >
            <div className="flex justify-between items-center font-mono text-[8px] tracking-widest uppercase opacity-80">
              <span>SIGAI</span>
              <span>{mag.year}</span>
            </div>
            <div>
              <p className="font-mono text-[8px] uppercase tracking-wider opacity-75 mb-1">
                {mag.editionTag}
              </p>
              <div className="font-sans font-black text-base sm:text-lg leading-tight uppercase">
                {mag.title}
              </div>
            </div>
          </div>
        )}

        {/* Hover Read Badge */}
        <span className="pointer-events-none absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1 rounded-full bg-black/85 text-white px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider shadow">
          <span>Open</span>
          <ArrowUpRight className="w-3 h-3" />
        </span>
      </div>

      {/* Magazine Title & Year Caption */}
      <div className="mt-2 leading-tight text-[#7f1d1d]">
        <div
          className="text-xs sm:text-[13px] font-bold tracking-[-0.01em] group-hover:underline underline-offset-2"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {mag.title}
        </div>
        <div
          className="text-[11px] text-[#7f1d1d]/80"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          ({mag.year})
        </div>
      </div>
    </a>
  );
}

/* ──────────────────────────────────────────────
   Publications Page — Folder Scroll-Up Transition into Tejas Digital
   ────────────────────────────────────────────── */
export default function Publications() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialProgress =
    location.state?.scrollToBottom || location.state?.fromNext ? 1 : 0;

  const [progressRatio, setProgressRatio] = useState(initialProgress);
  const [topPull, setTopPull] = useState(0);
  const [bottomPull, setBottomPull] = useState(0);

  const progressRef = useRef(initialProgress);
  const rawProgress = useMotionValue(initialProgress);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 170,
    damping: 26,
    mass: 0.45,
  });

  // 1. Upper Hero Elements float upward & fade out while scroll increases
  const heroUpperY = useTransform(smoothProgress, [0, 0.58], [0, -90]);
  const heroUpperOpacity = useTransform(smoothProgress, [0, 0.45], [1, 0]);

  // 2. Bottom Blue Folder Pocket rises UP toward center before handing off to open folder
  const heroPocketY = useTransform(smoothProgress, [0, 0.6], ["0%", "-38%"]);
  const heroPocketOpacity = useTransform(smoothProgress, [0.22, 0.56], [1, 0]);

  // 3. Tejas Digital Yellow Folder scrolls cleanly UP from below into dead center!
  const folderCenterY = useTransform(smoothProgress, [0.18, 0.88], ["46%", "0%"]);
  const folderScale = useTransform(smoothProgress, [0.18, 0.88], [0.84, 1]);
  const folderOpacity = useTransform(smoothProgress, [0.22, 0.65], [0, 1]);

  useEffect(() => {
    let startAcc = 0;
    let endAcc = 0;
    let navigating = false;
    let decayTimer = null;
    let touchStartY = null;
    const mountTime = performance.now();

    const SCROLL_SPAN = 420;
    const EXIT_THRESHOLD = 36;

    const scheduleExitDecay = () => {
      if (decayTimer) clearTimeout(decayTimer);
      decayTimer = setTimeout(() => {
        if (!navigating) {
          startAcc = 0;
          endAcc = 0;
          setTopPull(0);
          setBottomPull(0);
        }
      }, 360);
    };

    const applyDelta = (delta) => {
      if (navigating || !delta) return;
      if (performance.now() - mountTime < 180) return;

      const cur = progressRef.current;

      if (delta < 0 && cur <= 0.005) {
        endAcc = 0;
        setBottomPull(0);
        startAcc = Math.min(EXIT_THRESHOLD, startAcc + Math.abs(delta));
        setTopPull(startAcc / EXIT_THRESHOLD);
        scheduleExitDecay();

        if (startAcc >= EXIT_THRESHOLD) {
          navigating = true;
          navigate("/blogs", {
            state: { fromNext: true, transitionDir: "up" },
          });
        }
        return;
      }

      if (delta > 0 && cur >= 0.995) {
        startAcc = 0;
        setTopPull(0);
        endAcc = Math.min(EXIT_THRESHOLD, endAcc + delta);
        setBottomPull(endAcc / EXIT_THRESHOLD);
        scheduleExitDecay();

        if (endAcc >= EXIT_THRESHOLD) {
          navigating = true;
          navigate("/team", { state: { transitionDir: "down" } });
        }
        return;
      }

      if (startAcc > 0 || endAcc > 0) {
        startAcc = 0;
        endAcc = 0;
        setTopPull(0);
        setBottomPull(0);
      }

      const next = Math.max(0, Math.min(1, cur + delta / SCROLL_SPAN));
      progressRef.current = next;
      rawProgress.set(next);
      setProgressRatio(next);
    };

    const onWheel = (e) => {
      e.preventDefault();
      applyDelta(e.deltaY);
    };

    const onTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (touchStartY === null) return;
      e.preventDefault();
      const dy = touchStartY - e.touches[0].clientY;
      touchStartY = e.touches[0].clientY;
      applyDelta(dy * 1.6);
    };

    const onKeyDown = (e) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        applyDelta(140);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        applyDelta(-140);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      if (decayTimer) clearTimeout(decayTimer);
    };
  }, [navigate, rawProgress]);

  const jumpToDigitalFolder = () => {
    progressRef.current = 1;
    rawProgress.set(1);
    setProgressRatio(1);
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-[#000000] text-white relative flex flex-col justify-between">
      <BoundaryPullIndicators
        topPull={topPull}
        bottomPull={bottomPull}
        prevLabel="Returning to Blogs"
        nextLabel="Continue to Team"
      />

      {/* Overlapping Stage on Pure Black Ground */}
      <div className="relative flex-1 w-full overflow-hidden bg-[#000000]">
        {/* =================================================================
            1. HERO LAYER — "WHAT'S INSIDE THIS FOLDER" + Wide Bottom Folder
           ================================================================= */}
        <div
          style={{ pointerEvents: progressRatio < 0.45 ? "auto" : "none" }}
          className="absolute inset-0 z-10 flex flex-col justify-between items-center px-4 sm:px-8 pt-16 sm:pt-20 pb-0 overflow-hidden"
        >
          {/* Upper Interface Collage */}
          <motion.div
            style={{ y: heroUpperY, opacity: heroUpperOpacity }}
            className="relative w-full max-w-4xl mx-auto flex flex-col items-center pt-6 sm:pt-10"
          >
            {/* Top-Right Floating Yellow Folder */}
            <div className="hidden sm:block absolute top-0 right-2 md:right-8">
              <YellowFolderIcon className="w-16 h-12" />
            </div>

            {/* Giant Two-Line Editorial Heading with Yellow Cursor Pointer */}
            <div className="relative text-center select-none mt-2 sm:mt-4">
              <h1 className="font-sans uppercase tracking-[-0.03em] leading-[0.95] text-4xl sm:text-6xl md:text-[72px] text-white">
                <span className="block font-black">WHAT&apos;S INSIDE</span>
                <span className="block font-light tracking-[-0.02em] mt-1">
                  THIS F
                  <span className="relative inline-block">
                    O
                    {/* Yellow Cursor Arrow Overlapping "O" */}
                    <svg
                      viewBox="0 0 28 32"
                      className="w-7 h-8 sm:w-9 sm:h-10 absolute -bottom-3 -right-3 drop-shadow-[0_4px_8px_rgba(0,0,0,0.65)] pointer-events-none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 2 L24 17 L14 19 L19 29 L15 31 L10 21 L3 27 Z"
                        fill="#f5ea6d"
                        stroke="#09090b"
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  LDER
                </span>
              </h1>
            </div>

            {/* Mid-Left Larger Yellow Folder + Right Floating Dropdown Menu */}
            <div className="relative w-full max-w-2xl mt-6 sm:mt-8 flex items-center justify-between gap-4 px-2 sm:px-6">
              <div className="shrink-0">
                <YellowFolderIcon className="w-20 h-16 sm:w-28 sm:h-22" />
              </div>

              {/* Context Menu Popover */}
              <div className="w-56 sm:w-64 bg-white text-[#18181b] rounded-xl shadow-[0_20px_45px_rgba(0,0,0,0.65)] overflow-hidden text-left font-sans text-xs sm:text-[13px] border border-white/40">
                <div className="bg-[#fef08a] text-[#111113] font-medium px-3.5 py-2.5">
                  Eight Tejas Editions
                </div>
                <div className="px-3.5 py-2 border-t border-black/10 text-[#27272a]">
                  AI Research &amp; Insights
                </div>
                <div className="px-3.5 py-2 border-t border-black/10 text-[#27272a]">
                  2022 – 2025 Archive
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Butter-Yellow Folder Peeking at Bottom (Identical Design/Color/Width as Tejas Digital) */}
          <motion.div
            style={{ y: heroPocketY, opacity: heroPocketOpacity }}
            onClick={jumpToDigitalFolder}
            className="relative w-full max-w-[1040px] mx-auto flex flex-col items-stretch cursor-pointer group pt-2"
          >
            {/* Identical Top-Left Folder Tab Ear + Smooth Shoulder */}
            <div className="flex items-end">
              <div className="relative bg-[#f5ea6d] text-[#881337] rounded-t-2xl px-6 sm:px-8 pt-2.5 pb-1 shadow-[-6px_-6px_24px_rgba(0,0,0,0.4)]">
                <div className="flex items-baseline gap-2.5 relative">
                  <svg
                    viewBox="0 0 36 36"
                    className="w-7 h-7 sm:w-8 sm:h-8 fill-[#e11d48]/45 absolute -left-2 -top-1 pointer-events-none"
                    aria-hidden="true"
                  >
                    <polygon points="18,0 21,12 31,5 24,15 36,18 24,21 31,31 21,24 18,36 15,24 5,31 12,21 0,18 12,15 5,5 15,12" />
                  </svg>
                  <span
                    className="relative z-10 text-xl sm:text-3xl font-bold tracking-[-0.02em] text-[#881337]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Tejas Digital
                  </span>
                  <span
                    className="hidden sm:inline text-[11px] italic text-[#881337]/75"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    (all eight editions)
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 44 38"
                className="w-9 sm:w-11 h-7 sm:h-[36px] -ml-[1px] block shrink-0"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0,0 C14,0 24,38 44,38 L0,38 Z" fill="#f5ea6d" />
              </svg>
            </div>

            {/* Identical #f5ea6d Butter-Yellow Folder Body Peeking cleanly (No Popping Publications) */}
            <div className="w-full h-28 sm:h-36 bg-[#f5ea6d] text-[#7f1d1d] rounded-tr-2xl px-6 sm:px-9 py-5 shadow-[0_-10px_36px_rgba(0,0,0,0.55)] border-t border-x border-black/10 flex flex-col items-center justify-center">
              <span className="font-sans text-xs sm:text-sm font-semibold text-[#881337] tracking-wide">
                @tcet.acmsigai · Scroll to open Tejas Digital ↓
              </span>
            </div>
          </motion.div>
        </div>

        {/* =================================================================
            2. TEJAS DIGITAL FOLDER — Matching Width/Color with Taller 4x2 Archive Body
           ================================================================= */}
        <motion.div
          style={{
            y: folderCenterY,
            scale: folderScale,
            opacity: folderOpacity,
            pointerEvents: progressRatio >= 0.35 ? "auto" : "none",
          }}
          className="absolute inset-0 z-20 flex items-center justify-center px-4 sm:px-8 pt-14 sm:pt-16 pb-4 origin-center"
        >
          <div className="relative w-full max-w-[1040px] mx-auto">
            {/* Matching Top-Left Folder Tab Ear + Smooth Shoulder */}
            <div className="flex items-end">
              <div className="relative bg-[#f5ea6d] text-[#881337] rounded-t-2xl px-6 sm:px-8 pt-2.5 pb-1 shadow-[-6px_-6px_24px_rgba(0,0,0,0.4)]">
                <div className="flex items-baseline gap-2.5 relative">
                  <svg
                    viewBox="0 0 36 36"
                    className="w-7 h-7 sm:w-8 sm:h-8 fill-[#e11d48]/45 absolute -left-2 -top-1 pointer-events-none"
                    aria-hidden="true"
                  >
                    <polygon points="18,0 21,12 31,5 24,15 36,18 24,21 31,31 21,24 18,36 15,24 5,31 12,21 0,18 12,15 5,5 15,12" />
                  </svg>
                  <h2
                    className="relative z-10 text-xl sm:text-3xl font-bold tracking-[-0.02em] text-[#881337]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Tejas Digital
                  </h2>
                  <span
                    className="hidden sm:inline text-[11px] italic text-[#881337]/75"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    (all eight editions)
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 44 38"
                className="w-9 sm:w-11 h-7 sm:h-[36px] -ml-[1px] block shrink-0"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0,0 C14,0 24,38 44,38 L0,38 Z" fill="#f5ea6d" />
              </svg>
            </div>

            {/* Taller Butter-Yellow Folder Body (Slightly Narrower Horizontal Span, 4x2 Vertical Layout) */}
            <div className="bg-[#f5ea6d] text-[#7f1d1d] rounded-b-2xl rounded-tr-2xl px-5 sm:px-9 pt-4 sm:pt-5 pb-4 sm:pb-6 shadow-[0_28px_80px_rgba(0,0,0,0.88)] border border-black/10">
              {/* Top Right Editorial Note */}
              <div className="flex items-center justify-end mb-3 sm:mb-4">
                <span
                  className="text-[11px] sm:text-xs italic text-[#881337]/85"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  -magazines we crafted at sigai-
                </span>
              </div>

              {/* 4x2 Balanced Portrait Grid Giving Taller Folder Proportions */}
              <div className="max-h-[62vh] sm:max-h-none overflow-y-auto sm:overflow-visible pr-1 sm:pr-0 grid grid-cols-2 sm:grid-cols-4 gap-x-5 sm:gap-x-7 gap-y-4 sm:gap-y-5">
                {MAGAZINES.map((mag) => (
                  <div key={mag.id} className="w-full max-w-[138px] mx-auto">
                    <FrontCoverCard mag={mag} />
                  </div>
                ))}
              </div>

              {/* Bottom Folder Archive Footer */}
              <div
                className="mt-5 pt-3 border-t border-[#881337]/20 flex items-center justify-between text-xs text-[#881337]/85 select-none"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                <span>archive</span>
                <span className="tracking-[0.25em] text-[#be123c] text-[11px]">
                  · ✦ ♥ ✿ ·
                </span>
                <span>2022–2025</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
