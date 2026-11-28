import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import "./Preloader.css";

const GRID_COLS = 46;
const GRID_ROWS = 50;

const GLYPHS = {
  EYE_OPEN: [".##.", "####", "####", ".##."],
  EYE_WINK: ["....", "####", "....", "...."],
  SMILE: [
    "###....",
    ".####..",
    "..####.",
    "...####",
    "...####",
    "....###",
    "....###",
    "....###",
    "....###",
    "....###",
    "....###",
    "...####",
    "...####",
    "..####.",
    ".####..",
    "###....",
  ],
  H: [
    "###...###",
    "###...###",
    "###...###",
    "###...###",
    "###...###",
    "#########",
    "#########",
    "#########",
    "###...###",
    "###...###",
    "###...###",
    "###...###",
    "###...###",
    "###...###",
  ],
  e: [
    "..####..",
    ".######.",
    "###..###",
    "###..###",
    "########",
    "########",
    "###.....",
    "###..###",
    ".######.",
    "..####..",
  ],
  l: [
    "###",
    "###",
    "###",
    "###",
    "###",
    "###",
    "###",
    "###",
    "###",
    "###",
    "###",
    "###",
    "###",
    "###",
  ],
  o: [
    "..####..",
    ".######.",
    "###..###",
    "###..###",
    "###..###",
    "###..###",
    "###..###",
    "###..###",
    ".######.",
    "..####..",
  ],
  w: [
    "###..##..###",
    "###..##..###",
    "###.####.###",
    "###.####.###",
    "############",
    ".##########.",
    ".####..####.",
    ".###....###.",
    ".###....###.",
    ".##......##.",
  ],
  r: [
    "##.###.",
    "#######",
    "####.##",
    "###....",
    "###....",
    "###....",
    "###....",
    "###....",
    "###....",
    "###....",
  ],
  d: [
    ".....###",
    ".....###",
    ".....###",
    ".....###",
    "..######",
    ".#######",
    "###..###",
    "###..###",
    "###..###",
    "###..###",
    "###..###",
    "###..###",
    ".#######",
    "..#####.",
  ],
};

// Deterministic hash for pure radial pixel dispersion during zoom-in exit
function hashCoord(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function rasterizeGlyph(bitmap, startX, startY, groupIndex, letterDelayMs) {
  const cells = [];
  const centerX = GRID_COLS / 2;
  const centerY = GRID_ROWS / 2;

  bitmap.forEach((rowStr, rIdx) => {
    for (let cIdx = 0; cIdx < rowStr.length; cIdx++) {
      if (rowStr[cIdx] === "#") {
        const x = startX + cIdx;
        const y = startY + rIdx;
        const pixelRipple = (cIdx + rIdx) * 12;
        const jitter = hashCoord(x, y);
        const dirX = x - centerX;
        const dirY = y - centerY;

        cells.push({
          id: `${groupIndex}-${x}-${y}`,
          x,
          y,
          delayMs: letterDelayMs + pixelRipple,
          flickerDelayMs: Math.round(jitter * 900),
          dx: `${(dirX * (0.25 + jitter * 0.45)).toFixed(2)}px`,
          dy: `${(dirY * (0.25 + jitter * 0.45)).toFixed(2)}px`,
          exitDelayMs: Math.round(jitter * 140),
        });
      }
    }
  });
  return cells;
}

export default function Preloader({ onComplete }) {
  const [isWinking, setIsWinking] = useState(false);
  const [isZoomingOut, setIsZoomingOut] = useState(false);

  const { topEyeCells, staticCells } = useMemo(() => {
    const topEyeOpen = rasterizeGlyph(GLYPHS.EYE_OPEN, 18, 2, "eyeTop", 100);
    const topEyeWink = rasterizeGlyph(GLYPHS.EYE_WINK, 18, 2, "eyeWink", 0);

    const others = [
      ...rasterizeGlyph(GLYPHS.EYE_OPEN, 18, 9, "eyeBot", 40),
      ...rasterizeGlyph(GLYPHS.SMILE, 24, 0, "smile", 60),

      // "Hello"
      ...rasterizeGlyph(GLYPHS.H, 5, 18, "H", 90),
      ...rasterizeGlyph(GLYPHS.e, 15, 22, "e", 130),
      ...rasterizeGlyph(GLYPHS.l, 24, 18, "l1", 170),
      ...rasterizeGlyph(GLYPHS.l, 28, 18, "l2", 200),
      ...rasterizeGlyph(GLYPHS.o, 32, 22, "o1", 230),

      // "world"
      ...rasterizeGlyph(GLYPHS.w, 2, 38, "w", 270),
      ...rasterizeGlyph(GLYPHS.o, 15, 38, "o2", 310),
      ...rasterizeGlyph(GLYPHS.r, 24, 38, "r", 340),
      ...rasterizeGlyph(GLYPHS.l, 32, 34, "l3", 370),
      ...rasterizeGlyph(GLYPHS.d, 36, 34, "d", 400),
    ];

    return {
      topEyeCells: { open: topEyeOpen, wink: topEyeWink },
      staticCells: others,
    };
  }, []);

  useEffect(() => {
    // Crisp playful wink once pixels assemble (~1.1s total splash)
    const winkStart = setTimeout(() => setIsWinking(true), 460);
    const winkEnd = setTimeout(() => setIsWinking(false), 620);

    // Zoom in & pixelate burst transition into the black homepage
    const zoomStart = setTimeout(() => setIsZoomingOut(true), 760);
    const finishTimer = setTimeout(() => {
      onComplete?.();
    }, 1140);

    const handleKeyDown = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        setIsZoomingOut(true);
        setTimeout(() => onComplete?.(), 280);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(winkStart);
      clearTimeout(winkEnd);
      clearTimeout(zoomStart);
      clearTimeout(finishTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (isZoomingOut) return;
    setIsZoomingOut(true);
    setTimeout(() => onComplete?.(), 260);
  };

  const sideLine1 = "Hello".split("");
  const sideLine2 = "world".split("");

  return (
    <motion.div
      onClick={handleSkip}
      initial={{ opacity: 1 }}
      animate={isZoomingOut ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.72, delay: isZoomingOut ? 0.14 : 0, ease: [0.45, 0, 0.85, 0.5] }}
      className="fixed inset-0 z-[9999] bg-[#000000] text-white flex items-center justify-center overflow-hidden select-none cursor-pointer px-4"
      role="status"
      aria-label="Loading TCET ACM SIGAI"
    >
      {/* Zoom-in stage container */}
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={
          isZoomingOut
            ? { scale: 4.4, opacity: 0 }
            : { scale: 1, opacity: 1 }
        }
        transition={
          isZoomingOut
            ? { duration: 0.78, ease: [0.6, 0.04, 0.98, 0.335] }
            : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
        }
        className="relative flex flex-col sm:flex-row items-start justify-center gap-4 sm:gap-7 origin-center"
      >
        {/* Top-Left Side "Hello / world" */}
        <motion.div
          animate={
            isZoomingOut
              ? { x: -48, y: -24, scale: 1.5, opacity: 0 }
              : { x: 0, y: 0, scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-white text-2xl sm:text-3xl leading-[0.95] tracking-tight pt-1 sm:pt-2"
          style={{ fontFamily: "'Caveat', cursive", fontWeight: 700 }}
        >
          <div>
            {sideLine1.map((ch, idx) => (
              <span
                key={idx}
                className="side-letter-enter"
                style={{ animationDelay: `${100 + idx * 55}ms` }}
              >
                {ch}
              </span>
            ))}
          </div>
          <div>
            {sideLine2.map((ch, idx) => (
              <span
                key={idx}
                className="side-letter-enter"
                style={{ animationDelay: `${360 + idx * 55}ms` }}
              >
                {ch}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Center Pixel Grid Matrix */}
        <div className="w-[min(78vw,380px)] sm:w-[390px] md:w-[420px]">
          <svg
            viewBox={`0 0 ${GRID_COLS} ${GRID_ROWS}`}
            className="w-full h-auto block overflow-visible"
            shapeRendering="crispEdges"
          >
            {/* Single lightweight SVG grid pattern instead of 98 DOM <line> elements */}
            <defs>
              <pattern id="preloader-grid" width="1" height="1" patternUnits="userSpaceOnUse">
                <path
                  d="M 1 0 L 0 0 0 1"
                  fill="none"
                  stroke={isZoomingOut ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.16)"}
                  strokeWidth="0.06"
                />
              </pattern>
            </defs>
            <rect width={GRID_COLS} height={GRID_ROWS} fill="url(#preloader-grid)" />

            {/* Top Eye Pixels (winks then scatters on zoom) */}
            {(isWinking ? topEyeCells.wink : topEyeCells.open).map((cell) => (
              <rect
                key={cell.id}
                x={cell.x}
                y={cell.y}
                width={1}
                height={1}
                fill="#ffffff"
                className={
                  isZoomingOut
                    ? "pixel-cell-exit"
                    : isWinking
                    ? ""
                    : "pixel-cell-enter"
                }
                style={{
                  "--dx": cell.dx,
                  "--dy": cell.dy,
                  animationDelay: isZoomingOut
                    ? `${cell.exitDelayMs}ms`
                    : isWinking
                    ? undefined
                    : `${cell.delayMs}ms, ${cell.flickerDelayMs}ms`,
                }}
              />
            ))}

            {/* ": ) Hello world" Pixels */}
            {staticCells.map((cell) => (
              <rect
                key={cell.id}
                x={cell.x}
                y={cell.y}
                width={1}
                height={1}
                fill="#ffffff"
                className={isZoomingOut ? "pixel-cell-exit" : "pixel-cell-enter"}
                style={{
                  "--dx": cell.dx,
                  "--dy": cell.dy,
                  animationDelay: isZoomingOut
                    ? `${cell.exitDelayMs}ms`
                    : `${cell.delayMs}ms, ${cell.flickerDelayMs}ms`,
                }}
              />
            ))}
          </svg>
        </div>
      </motion.div>
    </motion.div>
  );
}
