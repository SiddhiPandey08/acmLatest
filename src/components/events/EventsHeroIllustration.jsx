import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Background scattered paper note slips arranged horizontally around the
 * COMMUNITY EVENTS collage, holding real TCET ACM SIGAI snippets ("Look closely").
 */
const PAPER_NOTES = [
  {
    id: "note-upper-left",
    x: 386,
    y: 88,
    rotate: -14,
    width: 132,
    height: 108,
    lines: ["01 // AI CRIME LAB", "Deepfake Forensics", "10th July 2026", "TCET Campus"],
  },
  {
    id: "note-upper-right",
    x: 884,
    y: 90,
    rotate: 15,
    width: 132,
    height: 108,
    lines: ["Sessions we host:", "Workshops, Labs,", "Hackathons &", "Expert Seminars"],
  },
  {
    id: "note-far-left",
    x: 162,
    y: 266,
    rotate: -20,
    width: 122,
    height: 122,
    lines: ["TCET ACM SIGAI", "Student Chapter", "", "Where AI minds", "meet & build"],
  },
  {
    id: "note-mid-left",
    x: 284,
    y: 320,
    rotate: 14,
    width: 126,
    height: 118,
    lines: ["Secret note:", "Show up curious.", "Leave with a", "deployed project."],
  },
  {
    id: "note-far-right",
    x: 1106,
    y: 274,
    rotate: 19,
    width: 126,
    height: 120,
    lines: ["Archive Index", "2023 - 2027", "", "Click a year tab", "below to inspect."],
  },
  {
    id: "note-bottom-left-mid",
    x: 438,
    y: 396,
    rotate: -12,
    width: 134,
    height: 116,
    lines: ["Wishlist:", "Crack placements", "with Technologia 2.0", "& ship your best."],
  },
  {
    id: "note-bottom-center",
    x: 638,
    y: 402,
    rotate: 6,
    width: 142,
    height: 122,
    lines: ["Sem Planner 26-27", "AI Crime Lab", "Technologia 2.0", "Intl. AI Seminar"],
  },
  {
    id: "note-bottom-right-mid",
    x: 834,
    y: 396,
    rotate: -14,
    width: 132,
    height: 118,
    lines: ["Outreach Diary", "14 Aug 2026", "Orphanage visit", "with Core Team."],
  },
  {
    id: "note-bottom-right",
    x: 988,
    y: 356,
    rotate: 16,
    width: 128,
    height: 116,
    lines: ["Thank you", "To all speakers,", "mentors & teams", "for showing up."],
  },
];

/**
 * Horizontal collage spelling COMMUNITY (top row) and EVENTS (bottom row),
 * with warm amber accent card on 'V', crisp paper strokes on pure #000000 black.
 */
const LETTER_CARDS = [
  // Top horizontal row: C O M M U N I T Y
  { id: "c-0", char: "C", x: 248, y: 166, rotate: -11, delay: 0.04, accent: false },
  { id: "c-1", char: "O", x: 346, y: 150, rotate: 10, delay: 0.08, accent: false },
  { id: "c-2", char: "M", x: 444, y: 164, rotate: -9, delay: 0.12, accent: false },
  { id: "c-3", char: "M", x: 542, y: 148, rotate: 12, delay: 0.16, accent: false },
  { id: "c-4", char: "U", x: 640, y: 162, rotate: -8, delay: 0.2, accent: false },
  { id: "c-5", char: "N", x: 738, y: 150, rotate: 11, delay: 0.24, accent: false },
  { id: "c-6", char: "I", x: 836, y: 166, rotate: -10, delay: 0.28, accent: false },
  { id: "c-7", char: "T", x: 934, y: 152, rotate: 11, delay: 0.32, accent: false },
  { id: "c-8", char: "Y", x: 1032, y: 168, rotate: -10, delay: 0.36, accent: false },

  // Bottom horizontal row: E V E N T S (orange accent card on 'V')
  { id: "e-1", char: "V", x: 496, y: 294, rotate: 12, delay: 0.22, accent: true },
  { id: "e-0", char: "E", x: 398, y: 308, rotate: -12, delay: 0.18, accent: false },
  { id: "e-2", char: "E", x: 594, y: 312, rotate: -10, delay: 0.26, accent: false },
  { id: "e-3", char: "N", x: 692, y: 296, rotate: 11, delay: 0.3, accent: false },
  { id: "e-4", char: "T", x: 790, y: 312, rotate: -12, delay: 0.34, accent: false },
  { id: "e-5", char: "S", x: 888, y: 298, rotate: 10, delay: 0.38, accent: false },
];

export function EventsHeroIllustration({ onExploreClick }) {
  const [activeNoteId, setActiveNoteId] = useState(null);
  const heroTrackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroTrackRef,
    offset: ["start start", "end start"],
  });

  // Hero collage zooms OUT smoothly into the Community Archive Folder cabinet below
  const heroScale = useTransform(scrollYProgress, [0, 0.85], [1.04, 0.56]);
  const heroOpacity = useTransform(scrollYProgress, [0.42, 0.9], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section
      ref={heroTrackRef}
      className="relative w-full h-[138vh] bg-[#000000] text-white select-none"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-3 sm:px-8">
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
          className="max-w-7xl w-full mx-auto origin-center"
        >
          <svg
            viewBox="0 0 1280 540"
            className="w-full h-auto block overflow-visible"
            role="img"
            aria-label="Community Events horizontal cut-paper collage"
          >
          <defs>
            <filter
              id="paper-shadow-dark"
              x="-14%"
              y="-14%"
              width="128%"
              height="128%"
            >
              <feDropShadow
                dx="0"
                dy="8"
                stdDeviation="6"
                floodColor="#000000"
                floodOpacity="0.65"
              />
            </filter>
          </defs>

          {/* Top-Right Stacked Title Mark */}
          <g transform="translate(1228, 66)" textAnchor="end">
            <text
              x="0"
              y="0"
              fill="#ffffff"
              fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="800"
              fontSize="34"
              letterSpacing="-1"
            >
              2026
            </text>
            <text
              x="0"
              y="32"
              fill="#ffffff"
              fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="800"
              fontSize="34"
              letterSpacing="-1"
            >
              SIGAI
            </text>
          </g>

          {/* Background Layer: Tilted Paper Note Slips */}
          {PAPER_NOTES.map((note, idx) => {
            const isHighlighted = activeNoteId === note.id;
            return (
              <g
                key={note.id}
                transform={`translate(${note.x}, ${note.y}) rotate(${note.rotate})`}
              >
                <motion.g
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 + idx * 0.025,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ scale: 1.06, transition: { duration: 0.18 } }}
                  onMouseEnter={() => setActiveNoteId(note.id)}
                  onMouseLeave={() => setActiveNoteId(null)}
                  onClick={onExploreClick}
                  className="cursor-pointer"
                  filter="url(#paper-shadow-dark)"
                >
                  <rect
                    x={-note.width / 2}
                    y={-note.height / 2}
                    width={note.width}
                    height={note.height}
                    fill={isHighlighted ? "#fff7e6" : "#f4f4f5"}
                    stroke="#141416"
                    strokeWidth="1.6"
                  />
                  <text
                    x={-note.width / 2 + 10}
                    y={-note.height / 2 + 22}
                    fill="#141416"
                    fontFamily="'JetBrains Mono', 'Courier New', monospace"
                    fontWeight="600"
                    fontSize="9.4"
                  >
                    {note.lines.map((line, lineIdx) => (
                      <tspan
                        key={lineIdx}
                        x={-note.width / 2 + 10}
                        dy={lineIdx === 0 ? 0 : 13.5}
                      >
                        {line}
                      </tspan>
                    ))}
                  </text>
                </motion.g>
              </g>
            );
          })}

          {/* Foreground Layer: COMMUNITY + EVENTS Bold Horizontal Letter Cards */}
          {LETTER_CARDS.map((card) => (
            <g
              key={card.id}
              transform={`translate(${card.x}, ${card.y}) rotate(${card.rotate})`}
            >
              <motion.g
                initial={{ opacity: 0, y: 16, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: card.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -6,
                  scale: 1.05,
                  transition: { duration: 0.16, ease: "easeOut" },
                }}
                onClick={onExploreClick}
                className="cursor-pointer"
                filter="url(#paper-shadow-dark)"
              >
                <rect
                  x="-50"
                  y="-58"
                  width="100"
                  height="116"
                  fill={card.accent ? "#ff6a00" : "#ffffff"}
                  stroke="#141416"
                  strokeWidth="1.8"
                />
                <text
                  x="0"
                  y="5"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#0d0d0f"
                  fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
                  fontWeight="900"
                  fontSize="88"
                >
                  {card.char}
                </text>
              </motion.g>
            </g>
          ))}

          {/* Bottom-Left Chapter Credit */}
          <g transform="translate(52, 468)" textAnchor="start">
            <text
              x="0"
              y="0"
              fill="#ffffff"
              fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="800"
              fontSize="28"
              letterSpacing="-0.8"
            >
              TCET ACM
            </text>
            <text
              x="0"
              y="29"
              fill="#ffffff"
              fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="800"
              fontSize="28"
              letterSpacing="-0.8"
            >
              SIGAI
            </text>
          </g>

          {/* Bottom-Center Micro Caption */}
          <g
            transform="translate(640, 496)"
            onClick={onExploreClick}
            className="cursor-pointer"
          >
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fill="#d4d4d8"
              fontFamily="'JetBrains Mono', 'Courier New', monospace"
              fontWeight="500"
              fontSize="16"
              letterSpacing="0.3"
            >
              Events in paper - Scroll to zoom out ↓
            </text>
          </g>
        </svg>
        </motion.div>
      </div>
    </section>
  );
}
