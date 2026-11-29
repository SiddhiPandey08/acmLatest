import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  User,
  X,
} from "lucide-react";
import {
  facultyMembers,
  coreTeam,
  juniorCoreTeam,
  pastTeam2024_25,
  getMemberImage,
} from "../data/teamData";
import { eventsData } from "../data/eventsData";
import { useBoundaryScrollNav } from "../hooks/useBoundaryScrollNav";
import { BoundaryPullIndicators } from "../components/ui/BoundaryPullIndicators";

function isSpecificProfileUrl(url, kind) {
  if (!url) return false;
  const trimmed = url.trim().toLowerCase();
  if (kind === "linkedin") {
    return trimmed.includes("linkedin.com/in/") || trimmed.includes("linkedin.com/company/");
  }
  if (kind === "github") {
    return trimmed.length > "https://github.com/".length && trimmed.includes("github.com/");
  }
  return false;
}

/* ──────────────────────────────────────────────
   Previous Year Committees Archive (with real chapter photos)
   ────────────────────────────────────────────── */
const PAST_TEAMS = [
  {
    year: "2025–2026",
    shortYear: "2026",
    fileName: "SIGAI_2025-26.pdf",
    timecode: "00:25:26:01",
    academicKey: "2025-26",
    leadLabel: "TCET ACM SIGAI Committee",
    focus: "AI Hackathons, RAG Pipelines & Tejas Vol 5",
    groupPhoto: "/assests/groupPhoto.jpg.webp",
    facultyLead: "Dr. Shiwani Gupta · Mrs. Pranjali Sankhe · Mr. Kunal Pandey",
    highlights: ["Technologia 2025", "TCS Olympus Industrial Visit", "Tejas Vol 5.1 & 5.2"],
    divisions: [
      "Executive Core Committee",
      "Technical & Web Team",
      "Creative & Design Team",
      "Publicity, Events & Sponsorship",
    ],
  },
  {
    year: "2024–2025",
    shortYear: "2025",
    fileName: "SIGAI_2024-25.pdf",
    timecode: "00:24:25:02",
    academicKey: "2024-25",
    leadLabel: "TCET ACM SIGAI Committee",
    focus: "Multicon-W, Cognitive Systems & Tejas Vol 4",
    groupPhoto: "/assests/event_10.webp",
    facultyLead: "Dr. Shiwani Gupta · Mrs. Pranjali Sankhe",
    highlights: ["Multicon-W Conference", "Tejas Vol 4.1 & 4.2", "AI & ML Technical Workshops"],
    divisions: [
      "Executive Core Committee",
      "Technical Wing",
      "Editorial & Creative",
      "PR & Event Operations",
    ],
    members: pastTeam2024_25,
  },
  {
    year: "2023–2024",
    shortYear: "2024",
    fileName: "SIGAI_2023-24.pdf",
    timecode: "00:23:24:03",
    academicKey: "2023-24",
    leadLabel: "TCET ACM SIGAI Committee",
    focus: "Zephyr Technical Fest, Generative AI & Tejas Vol 3",
    groupPhoto: "/event_images/zephyr_2023.webp",
    facultyLead: "Dr. Shiwani Gupta · Faculty Advisory",
    highlights: ["Zephyr 2023 Flagship", "Tejas Vol 3.1 & 3.2", "AI Ethics Seminar Series"],
    divisions: [
      "Founding Chapter Core",
      "Technical Committee",
      "Design & Publication Team",
      "Outreach & Publicity",
    ],
  },
  {
    year: "2022–2023",
    shortYear: "2023",
    fileName: "SIGAI_2022-23.pdf",
    timecode: "00:22:23:04",
    academicKey: "2022-23",
    leadLabel: "Inaugural Chapter Committee",
    focus: "Chapter Establishment, Innovgenius & Tejas Vol 1",
    groupPhoto: "/event_images/Innovgenius.webp",
    facultyLead: "Dr. Shiwani Gupta · Founding Mentors",
    highlights: ["Inaugural SIGAI Launch", "Innovgenius Technical Event", "Tejas Vol 1 & Vol 2"],
    divisions: [
      "Inaugural Executive Board",
      "Technical Pioneers",
      "Design & Editorial",
      "Campus Outreach",
    ],
  },
];

/* ──────────────────────────────────────────────
   Hero Illustration: Warm Cream Polaroid 600 OneStep Flip-Up Camera
   ────────────────────────────────────────────── */
function CreamOneStepCameraIllustration() {
  return (
    <svg
      viewBox="0 0 500 440"
      className="w-full h-auto drop-shadow-[0_30px_65px_rgba(0,0,0,0.78)] select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="creamTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5efe3" />
          <stop offset="55%" stopColor="#e6decb" />
          <stop offset="100%" stopColor="#cfc4ae" />
        </linearGradient>
        <linearGradient id="creamSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d9cfbc" />
          <stop offset="65%" stopColor="#bfb39d" />
          <stop offset="100%" stopColor="#9c907b" />
        </linearGradient>
        <linearGradient id="creamFrontTray" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f3ede0" />
          <stop offset="65%" stopColor="#dfd5c1" />
          <stop offset="100%" stopColor="#c7baa2" />
        </linearGradient>
        <linearGradient id="charcoalBase" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2c2c30" />
          <stop offset="60%" stopColor="#1c1c20" />
          <stop offset="100%" stopColor="#111114" />
        </linearGradient>
        <linearGradient id="amberFlash" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="45%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <radialGradient id="stepLensGlass" cx="42%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="45%" stopColor="#0f172a" />
          <stop offset="82%" stopColor="#09090b" />
          <stop offset="100%" stopColor="#020617" />
        </radialGradient>
      </defs>

      {/* Soft Contact Shadow Beneath Camera */}
      <ellipse cx="258" cy="404" rx="194" ry="18" fill="#000000" opacity="0.55" />

      {/* Rear Right 3D Cream Clamshell Wedge Body (Angled 3/4 Perspective) */}
      <path
        d="M110 112 L348 134 L452 178 C462 184 466 196 462 212 L426 266 L448 310 C452 326 446 342 432 350 L318 408 L80 340 Z"
        fill="url(#creamSide)"
        stroke="#8d816c"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Subtle Side Crease / Clamshell Separation Groove */}
      <path
        d="M352 254 L446 218"
        stroke="#8c806c"
        strokeWidth="2"
        opacity="0.7"
      />

      {/* Mid Faceplate Housing Inside Hinge Cavity */}
      <path
        d="M84 128 L352 148 L352 258 L84 234 Z"
        fill="url(#creamTop)"
        stroke="#9b8f7a"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Recessed Dark Charcoal Insert Panel on Front Faceplate */}
      <path
        d="M96 142 L340 160 L340 248 L96 226 Z"
        fill="#232327"
        stroke="#3f3f46"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* "One Step" Stacked Vintage Logo on Upper Left of Faceplate */}
      <g fill="#e5decb" style={{ fontFamily: "'Inter', sans-serif" }}>
        <text x="128" y="176" fontSize="22" fontWeight="900" letterSpacing="-0.8">
          One
        </text>
        <text x="115" y="196" fontSize="22" fontWeight="900" letterSpacing="-0.8">
          Step
        </text>
      </g>
      {/* Micro Focus Range Legends + Slider Tab */}
      <text x="118" y="213" fill="#a1a1aa" fontSize="6.5" fontFamily="monospace">
        4FT – ∞
      </text>
      <text x="180" y="220" fill="#a1a1aa" fontSize="6.5" fontFamily="monospace">
        2 – 4FT
      </text>
      <rect x="118" y="218" width="54" height="3" rx="1.5" fill="#111114" />
      <circle cx="128" cy="219.5" r="3" fill="#d4d4d8" />

      {/* Recessed Center Optical Lens Cylinder */}
      <g>
        <circle cx="232" cy="198" r="36" fill="#18181b" stroke="#52525b" strokeWidth="1.8" />
        <circle cx="232" cy="198" r="30" fill="#27272a" stroke="#3f3f46" strokeWidth="1.4" />
        <circle cx="232" cy="198" r="24" fill="url(#stepLensGlass)" stroke="#18181b" strokeWidth="1.6" />
        <ellipse
          cx="224"
          cy="189"
          rx="8"
          ry="4.2"
          transform="rotate(-24 224 189)"
          fill="#ffffff"
          opacity="0.28"
        />
        <circle cx="227" cy="193" r="2.3" fill="#ffffff" opacity="0.65" />
      </g>

      {/* Center Lower Light-Meter & Square Optical Sensor */}
      <rect x="218" y="230" width="28" height="10" rx="2" fill="#09090b" stroke="#52525b" strokeWidth="1" />
      <rect x="284" y="232" width="24" height="18" rx="2" fill="#09090b" stroke="#52525b" strokeWidth="1" />

      {/* Right Square Optical Viewfinder Window */}
      <g>
        <rect x="280" y="168" width="48" height="52" rx="4" fill="#141416" stroke="#71717a" strokeWidth="1.5" />
        <rect x="286" y="174" width="36" height="40" rx="2" fill="#09090b" />
        <circle cx="304" cy="194" r="10" fill="#1e293b" opacity="0.85" />
        <path d="M288 176 L318 176 L296 204 Z" fill="#ffffff" opacity="0.16" />
      </g>

      {/* Protruding Forward 3D Film Chamber Tray (Warm Cream Top + Charcoal Ejection Base) */}
      <g>
        {/* Top Sloped Cream Deck of Film Door */}
        <path
          d="M84 234 L352 258 L314 316 L44 282 Z"
          fill="url(#creamFrontTray)"
          stroke="#9b8f7a"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Subtle Front Horizontal Molding Ridge */}
        <path
          d="M44 282 L314 316 L316 332 L44 298 Z"
          fill="#c9bda6"
          stroke="#8c806c"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Iconic Coral-Red Shutter Button on Left Cream Shoulder */}
        <circle cx="52" cy="242" r="11" fill="#991b1b" />
        <circle cx="52" cy="240" r="9.5" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.2" />

        {/* Lower Charcoal-Black Film Ejection Housing */}
        <path
          d="M44 298 L316 332 L316 406 L48 366 Z"
          fill="url(#charcoalBase)"
          stroke="#18181b"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Recessed Film Ejection Slot */}
        <path
          d="M58 342 L298 374 L298 390 L58 358 Z"
          fill="#09090b"
          stroke="#3f3f46"
          strokeWidth="1.1"
        />
        {/* Red Micro Film Badge ("SIGAI 600") on Left Lip */}
        <circle cx="64" cy="316" r="3.5" fill="#ef4444" />
        <text
          x="74"
          y="320"
          fill="#ef4444"
          fontSize="7.5"
          fontWeight="700"
          letterSpacing="0.8"
          style={{ fontFamily: "monospace" }}
        >
          600 FILM
        </text>
      </g>

      {/* Hinged Flip-Up Cream Flash Hood Assembly */}
      <g>
        {/* Left & Right Cream Support Hinge Arms */}
        <path d="M84 102 L114 104 L106 164 L80 154 Z" fill="url(#creamSide)" stroke="#8c806c" strokeWidth="1.2" />
        <path d="M352 126 L388 134 L368 202 L342 192 Z" fill="url(#creamSide)" stroke="#8c806c" strokeWidth="1.4" />

        {/* Top Hood Side Perspective Depth */}
        <path
          d="M66 32 L360 56 C380 60 390 74 390 96 L390 144 L364 148 L364 98 Z"
          fill="url(#creamSide)"
          stroke="#8c806c"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Main Front Cream Flash Bar Hood */}
        <path
          d="M62 40 C62 32 70 28 78 30 L358 54 C368 56 374 64 374 76 L374 138 C374 146 366 150 356 148 L74 120 C66 118 62 110 62 100 Z"
          fill="url(#creamTop)"
          stroke="#9b8f7a"
          strokeWidth="1.5"
        />

        {/* Dark Charcoal Recessed Bar Face Inside Cream Hood */}
        <path
          d="M78 48 L352 72 L352 132 L78 106 Z"
          fill="#1b1b1e"
          stroke="#3f3f46"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Top-Left Polaroid/SIGAI Wordmark + Diamond Mark on Dark Strip */}
        <g fill="#f4efe3">
          <rect x="92" y="64" width="7" height="7" transform="rotate(45 95.5 67.5)" fill="none" stroke="#f4efe3" strokeWidth="1.5" />
          <text
            x="108"
            y="76"
            fontSize="18"
            fontWeight="800"
            letterSpacing="-0.5"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Polaroid
          </text>
        </g>

        {/* Right Ribbed Warm Amber-Silver Flash Reflector Window */}
        <g>
          <path
            d="M222 62 L338 72 L338 126 L222 114 Z"
            fill="url(#amberFlash)"
            stroke="#52525b"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Horizontal & Vertical Fresnel Flash Ribs */}
          {[72, 82, 92, 102, 112].map((yPos, idx) => (
            <line
              key={yPos}
              x1="224"
              y1={yPos}
              x2="336"
              y2={yPos + 8 + idx * 0.2}
              stroke="#78350f"
              strokeWidth="1"
              opacity="0.45"
            />
          ))}
          {[242, 262, 282, 302, 322].map((xPos) => (
            <line
              key={xPos}
              x1={xPos}
              y1="64"
              x2={xPos}
              y2="122"
              stroke="#fef3c7"
              strokeWidth="1"
              opacity="0.45"
            />
          ))}
          {/* Center Bright Flash Tube Highlight */}
          <rect x="260" y="76" width="38" height="32" rx="4" fill="#ffffff" opacity="0.42" />
        </g>
      </g>
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Archival Polaroid Member Print (Name & Designation on Bottom + Opens LinkedIn)
   ────────────────────────────────────────────── */
const POLAROID_TILTS = ["-1.2deg", "0.8deg", "-0.6deg", "1.0deg", "-0.8deg", "0.5deg"];

function PolaroidMemberCard({ member, index = 0, onSelect }) {
  const photoSrc = getMemberImage(member);
  const tilt = POLAROID_TILTS[index % POLAROID_TILTS.length];

  const handleOpenMember = () => {
    if (member.linkedin) {
      window.open(member.linkedin, "_blank", "noopener,noreferrer");
      return;
    }
    onSelect(member);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleOpenMember}
      role="link"
      tabIndex={0}
      aria-label={`${member.name}, ${member.position} — Open LinkedIn`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpenMember();
        }
      }}
      className="group flex flex-col items-center cursor-pointer select-none outline-none"
    >
      {/* Clean White Polaroid Frame */}
      <div
        style={{ "--polaroid-tilt": tilt }}
        className="w-full bg-[#f4f2ec] text-[#141416] rounded-[2px] p-2.5 sm:p-3 pb-4 border border-black/20 shadow-[0_16px_38px_rgba(0,0,0,0.48)] [transform:rotate(var(--polaroid-tilt))] group-hover:[transform:rotate(0deg)_translateY(-8px)_scale(1.03)] group-hover:shadow-[0_26px_58px_rgba(0,0,0,0.68)] transition-all duration-300"
      >
        <div className="relative w-full aspect-[4/4.2] overflow-hidden bg-[#dfddd6] border border-black/10">
          <img
            src={photoSrc}
            alt={member.name}
            loading="lazy"
            className="w-full h-full object-cover object-top saturate-[0.94] contrast-[1.03] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_2px_14px_rgba(0,0,0,0.25)]"
          />
        </div>

        {/* Full Name & Designation on Polaroid Bottom Chin */}
        <div className="pt-3 pb-0.5 px-1 text-center">
          <h3
            className="text-[20px] sm:text-[22px] font-bold leading-none text-[#18181b] truncate"
            style={{ fontFamily: "'Caveat', 'Playfair Display', cursive" }}
          >
            {member.name}
          </h3>
          <p className="mt-1 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525b] truncate">
            {member.position}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

/* ──────────────────────────────────────────────
   Upright Vertical Kodak 200 Canister Anchored Left of Film 1
   ────────────────────────────────────────────── */
function KodakUprightCanister() {
  return (
    <div className="relative z-20 shrink-0 w-[124px] sm:w-[144px] -mr-2 select-none pointer-events-none">
      <svg
        viewBox="0 0 180 280"
        className="w-full h-auto drop-shadow-[0_18px_36px_rgba(0,0,0,0.75)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="uprightBody" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a16207" />
            <stop offset="28%" stopColor="#eab308" />
            <stop offset="68%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
          <linearGradient id="uprightMetal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#09090b" />
            <stop offset="40%" stopColor="#27272a" />
            <stop offset="100%" stopColor="#18181b" />
          </linearGradient>
        </defs>

        {/* Top Protruding Film Spool Spindle */}
        <rect x="64" y="6" width="44" height="26" rx="6" fill="url(#uprightMetal)" stroke="#3f3f46" strokeWidth="1.2" />
        <ellipse cx="86" cy="8" rx="22" ry="5" fill="#27272a" />

        {/* Top & Bottom Black Canister End Caps */}
        <rect x="16" y="28" width="138" height="22" rx="10" fill="url(#uprightMetal)" stroke="#3f3f46" strokeWidth="1.2" />
        <rect x="16" y="246" width="138" height="22" rx="10" fill="url(#uprightMetal)" stroke="#3f3f46" strokeWidth="1.2" />

        {/* Main Upright Yellow-Gold Kodak Canister Body */}
        <rect x="20" y="44" width="128" height="206" rx="5" fill="url(#uprightBody)" />

        {/* Left Vertical Black Stripes */}
        {[28, 34, 40, 46].map((xPos) => (
          <line key={xPos} x1={xPos} y1="48" x2={xPos} y2="246" stroke="#141416" strokeWidth="1.8" opacity="0.85" />
        ))}

        {/* Rotated Side Copy: "200 / 35mm Film / for SIGAI Archive / DXN" */}
        <g transform="translate(86, 146) rotate(-90) translate(-86, -146)">
          <text
            x="148"
            y="108"
            fill="#fef08a"
            stroke="#141416"
            strokeWidth="2"
            fontSize="30"
            fontWeight="900"
            letterSpacing="-1"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            200
          </text>
          <text
            x="22"
            y="136"
            fill="#141416"
            fontSize="16"
            fontWeight="800"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            35mm Film
          </text>
          <text
            x="22"
            y="154"
            fill="#141416"
            fontSize="13.5"
            fontWeight="700"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            SIGAI Archive
          </text>
          <text
            x="130"
            y="152"
            fill="#141416"
            fontSize="20"
            fontWeight="900"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            DXN
          </text>
          <text
            x="22"
            y="174"
            fill="#422006"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="1.2"
            style={{ fontFamily: "monospace" }}
          >
            KODAK 200 · 36
          </text>
        </g>

        {/* Right Vertical Velvet Slit Lip Feeding the Film Out */}
        <path
          d="M142 36 H166 C171 36 174 40 174 46 V248 C174 254 171 258 166 258 H142 Z"
          fill="#0d0d10"
          stroke="#27272a"
          strokeWidth="1.5"
        />
        <g transform="translate(158, 147) rotate(-90) translate(-158, -147)">
          <text
            x="84"
            y="151"
            fill="#f4f4f5"
            fontSize="15"
            fontWeight="900"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            200
          </text>
          <text
            x="164"
            y="151"
            fill="#fef08a"
            fontSize="13"
            fontStyle="italic"
            fontWeight="800"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            36 EXP
          </text>
        </g>
      </svg>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Horizontal 35mm Sprocket Perforation Rail (Full-Width Black Celluloid Strip)
   ────────────────────────────────────────────── */
function HorizontalSprocketRail({ edgeLabel, holeFill = "#000000" }) {
  const holes = Array.from({ length: 32 });
  return (
    <div
      aria-hidden="true"
      className="w-full px-3 sm:px-6 py-1.5 flex items-center justify-between gap-2 select-none bg-[#09090b] border-y border-white/10"
    >
      <div className="flex-1 flex items-center justify-between gap-2 sm:gap-3 overflow-hidden">
        {holes.map((_, idx) => (
          <span
            key={idx}
            style={{ backgroundColor: holeFill }}
            className="w-2.5 h-3 sm:w-3.5 sm:h-4 rounded-[2px] shrink-0 border border-black/45 shadow-inner"
          />
        ))}
      </div>
      {edgeLabel && (
        <span className="hidden sm:inline font-mono text-[8px] font-bold tracking-[0.2em] uppercase shrink-0 ml-3 text-[#facc15]/85">
          {edgeLabel}
        </span>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────────
   Edge-to-Edge Black 35mm Film Strip Card (Unspooling Full-Bleed Horizontally)
   ────────────────────────────────────────────── */
function KodakHorizontalFilmStrip({ item, index, onOpen }) {
  const isFirst = index === 0;
  const fromLeft = isFirst || index % 2 === 0;
  const frameCode = `0${index + 1}A`;

  const alignClass = isFirst
    ? "w-full pl-2 sm:pl-8 md:pl-12 pr-0"
    : fromLeft
      ? "w-[94%] sm:w-[86%] lg:w-[82%] mr-auto pl-0"
      : "w-[94%] sm:w-[86%] lg:w-[82%] ml-auto pr-0";

  const cardInner = (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(item)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(item);
        }
      }}
      className={`group flex-1 min-w-0 overflow-hidden cursor-pointer outline-none shadow-[0_22px_55px_rgba(0,0,0,0.7)] bg-[#0d0d10] border-y border-white/15 transition-transform duration-300 hover:-translate-y-1 ${isFirst
        ? ""
        : fromLeft
          ? "border-r rounded-r-[4px]"
          : "border-l rounded-l-[4px]"
        }`}
    >
      {/* Top 35mm Sprocket Row */}
      <HorizontalSprocketRail edgeLabel={`► ${frameCode} · KODAK GOLD 200`} />

      {/* Inner 3-Column Horizontal Frame Window */}
      <div className={`py-3 sm:py-4 ${fromLeft ? "pl-3 sm:pl-6 pr-4 sm:pr-8" : "pl-4 sm:pl-8 pr-3 sm:pr-6"}`}>
        <div className="max-w-5xl mx-auto rounded-md overflow-hidden border border-white/15 bg-[#17171b] group-hover:bg-[#1e1e24] grid grid-cols-1 md:grid-cols-12 items-stretch transition-colors">
          {/* Column 1: Committee Photograph */}
          <div className="md:col-span-4 relative bg-[#09090b] aspect-[16/10] md:aspect-auto md:min-h-[152px] overflow-hidden">
            {item.groupPhoto && (
              <img
                src={item.groupPhoto}
                alt={`${item.year} SIGAI Committee`}
                loading="lazy"
                className="w-full h-full object-cover object-center contrast-110 group-hover:scale-[1.04] transition-transform duration-500"
              />
            )}
          </div>

          {/* Column 2: Dotted Perforation + Highlights */}
          <div className="md:col-span-5 relative p-4 sm:p-5 flex flex-col justify-center md:border-l md:border-r border-t md:border-t-0 border-dashed border-[#facc15]/30 text-left">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#facc15] mb-2">
              {item.leadLabel}
            </div>
            <ul className="space-y-1.5 font-sans text-xs sm:text-[13px] text-white/90">
              {item.highlights.map((hl) => (
                <li key={hl} className="flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2 rounded-[1px] shrink-0 border border-[#facc15]/75" />
                  <span className="truncate">{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Centered Big Serif Year Stamp */}
          <div className="md:col-span-3 p-4 flex md:flex-col items-center justify-between md:justify-center text-center bg-black/30">
            <span
              className="text-sm sm:text-base italic leading-none text-[#facc15]/90"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Term
            </span>
            <span
              className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-none my-1"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {item.shortYear}
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-white/60">
              {item.year}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom 35mm Sprocket Row */}
      <HorizontalSprocketRail edgeLabel={item.timecode} />
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: fromLeft ? -72 : 72 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={alignClass}
    >
      {isFirst ? (
        <div className="flex items-center w-full">
          <div className="hidden md:block">
            <KodakUprightCanister />
          </div>
          {cardInner}
        </div>
      ) : (
        cardInner
      )}
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Previous Year Details Modal (opens on window click)
   ────────────────────────────────────────────── */
function PastYearDetailsModal({ archive, yearEvents, onClose }) {
  useEffect(() => {
    if (!archive) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [archive, onClose]);

  if (!archive) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl bg-[#09090b] border border-white/20 p-6 sm:p-9 text-white shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close committee archive details"
            className="absolute top-3.5 right-3.5 w-9 h-9 bg-[#18181b] border border-white/20 text-white hover:bg-[#ff6a00] hover:text-black flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="font-mono text-xs uppercase tracking-[0.2em] text-white/55">
            {archive.fileName} // ARCHIVED TERM
          </div>
          <h3 className="font-sans text-3xl sm:text-5xl font-black tracking-[-0.03em] mt-1">
            {archive.year}
          </h3>
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-white/75 mt-2">
            {archive.leadLabel} — {archive.focus}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 mt-5 border-t border-white/15">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 mb-2">
                COMMITTEE DIVISIONS
              </div>
              <ul className="space-y-1.5 font-sans text-sm text-white/85">
                {archive.divisions.map((div) => (
                  <li key={div} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-white" />
                    <span>{div}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 mb-2">
                FACULTY &amp; KEY INITIATIVES
              </div>
              <p className="font-sans text-sm text-white/80 mb-2.5 leading-relaxed">
                {archive.facultyLead}
              </p>
              <ul className="space-y-1 font-mono text-xs text-white/65">
                {yearEvents.length > 0
                  ? yearEvents.map((ev) => (
                    <li key={ev.id || ev.slug} className="truncate">
                      · {ev.title}
                    </li>
                  ))
                  : archive.highlights.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
              </ul>
            </div>
          </div>
          {archive.members && archive.members.length > 0 && (
            <div className="pt-5 mt-5 border-t border-white/15">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 mb-3">
                TEAM MEMBERS
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {archive.members.map((m) => (
                  <div key={m.name} className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-white/60" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-sans text-xs font-semibold text-white truncate">{m.name}</div>
                      <div className="font-mono text-[10px] text-white/50 uppercase tracking-wide truncate">{m.position}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ──────────────────────────────────────────────
   Member Spotlight Modal (Dark Grey Surface)
   ────────────────────────────────────────────── */
function MemberSpotlightModal({ member, allMembers, onSelect, onClose }) {
  useEffect(() => {
    if (!member) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [member, onClose]);

  if (!member) return null;

  const idx = allMembers.findIndex((m) => m.name === member.name);
  const prevMember =
    idx >= 0
      ? allMembers[(idx - 1 + allMembers.length) % allMembers.length]
      : null;
  const nextMember =
    idx >= 0 ? allMembers[(idx + 1) % allMembers.length] : null;

  const hasLinkedin = isSpecificProfileUrl(member.linkedin, "linkedin");
  const hasGithub = isSpecificProfileUrl(member.github, "github");

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-8"
      >
        <motion.div
          key={member.name}
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-[#09090b] border border-white/20 grid grid-cols-1 md:grid-cols-12 overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close member details"
            className="absolute top-3 right-3 z-20 w-9 h-9 bg-[#18181b] border border-white/25 text-white hover:bg-[#ff6a00] hover:text-black flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="md:col-span-5 bg-[#141416] aspect-[4/4.2] md:aspect-auto relative overflow-hidden">
            <img
              src={getMemberImage(member)}
              alt={member.name}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-[#09090b] text-white">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.22em] text-white/55 mb-2">
                {member.badgeTag || "COMMITTEE"} // 2026–27
              </div>

              <h2 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-[-0.03em] leading-none text-white">
                {member.name}
              </h2>

              <p className="mt-2.5 font-mono text-sm uppercase tracking-[0.16em] text-white/75">
                {member.position}
              </p>

              <p className="mt-6 font-sans text-base sm:text-lg leading-relaxed text-white/85">
                {member.bio}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {hasLinkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-[#ff6a00] text-black font-mono text-[11px] font-bold uppercase tracking-[0.16em] px-4 py-2.5 transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {hasGithub && (
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-white/30 hover:border-white text-white font-mono text-[11px] uppercase tracking-[0.16em] px-4 py-2.5 transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                {prevMember && (
                  <button
                    type="button"
                    onClick={() => onSelect(prevMember)}
                    aria-label="Previous member"
                    className="w-9 h-9 border border-white/25 hover:border-white flex items-center justify-center text-white/75 hover:text-white cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                )}
                {nextMember && (
                  <button
                    type="button"
                    onClick={() => onSelect(nextMember)}
                    aria-label="Next member"
                    className="w-9 h-9 border border-white/25 hover:border-white flex items-center justify-center text-white/75 hover:text-white cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ──────────────────────────────────────────────
   Main Team Page (Smooth Black -> Dark Grey Blend + Polaroid Contact Sheet)
   ────────────────────────────────────────────── */
export default function Team() {
  const [selectedMember, setSelectedMember] = useState(null);
  const [openedArchive, setOpenedArchive] = useState(null);

  const heroStageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.85], [1.03, 0.62]);
  const heroOpacity = useTransform(scrollYProgress, [0.35, 0.85], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -45]);

  const { topPull, bottomPull } = useBoundaryScrollNav({
    prevTo: "/publications",
    prevState: { scrollToBottom: true, transitionDir: "up" },
    nextTo: "/acm-bytes",
    disabled: Boolean(selectedMember || openedArchive),
  });

  const allMembers = useMemo(
    () => [...facultyMembers, ...coreTeam, ...juniorCoreTeam],
    []
  );

  const archiveYearEvents = useMemo(
    () =>
      openedArchive
        ? eventsData
          .filter((ev) => ev.academicYear === openedArchive.academicKey)
          .slice(0, 4)
        : [],
    [openedArchive]
  );

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-[#ff6a00] selection:text-black">
      <BoundaryPullIndicators
        topPull={topPull}
        bottomPull={bottomPull}
        prevLabel="Returning to Magazine"
        nextLabel="Continue to ACM Bytes"
      />

      {/* =====================================================================
          1. HERO — Pure Black Background + Polaroid OneStep+ Hero
         ===================================================================== */}
      <section
        ref={heroStageRef}
        className="relative w-full h-[140vh] bg-[#000000]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-[#000000]">
          <motion.div
            style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* Two-Column Split Layout */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 pt-16 sm:pt-20 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
              {/* Left Editorial Heading */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-[#ff6a00] mb-4">
                  Introducing Committee 2026–27
                </p>
                <h1 className="font-sans font-black tracking-[-0.035em] leading-[0.95] text-5xl sm:text-7xl lg:text-[84px] xl:text-[96px] text-white">
                  People Behind
                  <br />
                  <span className="text-[#ff6a00]">TCET SIGAI.</span>
                </h1>
              </div>

              {/* Right Warm Cream Polaroid 600 OneStep Flip-Up Camera */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="w-[290px] sm:w-[390px] lg:w-[475px] xl:w-[515px] lg:-mr-6 xl:-mr-10">
                  <CreamOneStepCameraIllustration />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          2. MAIN COMMITTEE SECTIONS ("The Locals" Sidebar + 3-Col Polaroid Gallery)
         ===================================================================== */}
      <section className="max-w-7xl mx-auto px-5 sm:px-10 py-14 sm:py-24 space-y-24 sm:space-y-32">
        {/* A. FACULTY MENTORS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-3 lg:sticky lg:top-24">
            <h2
              className="text-5xl sm:text-6xl leading-[0.86] tracking-[-0.02em] text-white"
              style={{ fontFamily: "'Instrument Serif', 'Playfair Display', Georgia, serif" }}
            >
              Faculty
              <br />
              Mentors
            </h2>
          </div>

          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 sm:gap-x-10 gap-y-12 sm:gap-y-14">
            {facultyMembers.map((member, idx) => (
              <PolaroidMemberCard
                key={member.id || member.name}
                member={member}
                index={idx}
                onSelect={setSelectedMember}
              />
            ))}
          </div>
        </div>

        {/* B. CORE COMMITTEE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-8 border-t border-white/10">
          <div className="lg:col-span-3 lg:sticky lg:top-24">
            <h2
              className="text-5xl sm:text-6xl leading-[0.86] tracking-[-0.02em] text-white"
              style={{ fontFamily: "'Instrument Serif', 'Playfair Display', Georgia, serif" }}
            >
              Core
              <br />
              Committee
            </h2>
          </div>

          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 sm:gap-x-10 gap-y-12 sm:gap-y-14">
            {coreTeam.map((member, idx) => (
              <PolaroidMemberCard
                key={member.name}
                member={member}
                index={idx + 3}
                onSelect={setSelectedMember}
              />
            ))}
          </div>
        </div>

        {/* C. JUNIOR CORE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-8 border-t border-white/10">
          <div className="lg:col-span-3 lg:sticky lg:top-24">
            <h2
              className="text-5xl sm:text-6xl leading-[0.86] tracking-[-0.02em] text-white"
              style={{ fontFamily: "'Instrument Serif', 'Playfair Display', Georgia, serif" }}
            >
              Junior
              <br />
              Core
            </h2>
          </div>

          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 sm:gap-x-10 gap-y-12 sm:gap-y-14">
            {juniorCoreTeam.map((member, idx) => (
              <PolaroidMemberCard
                key={member.name}
                member={member}
                index={idx + 1}
                onSelect={setSelectedMember}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. PREVIOUS YEAR COMMITTEES (Full-Bleed Edge-to-Edge Black 35mm Film Strips on Pure Black)
         ===================================================================== */}
      <section className="bg-[#000000] border-t border-white/15 py-16 sm:py-24 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#facc15]/85 mb-2">
                KODAK 200 ARCHIVE // PAST COMMITTEES
              </p>
              <h2 className="font-sans text-4xl sm:text-6xl font-black uppercase tracking-[-0.03em] text-white">
                PREVIOUS YEAR COMMITTEES
              </h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/60">
              Select any film strip to expand details
            </p>
          </div>
        </div>

        <div className="w-full space-y-6 sm:space-y-8">
          {PAST_TEAMS.map((item, idx) => (
            <KodakHorizontalFilmStrip
              key={item.year}
              item={item}
              index={idx}
              onOpen={setOpenedArchive}
            />
          ))}
        </div>
      </section>

      <PastYearDetailsModal
        archive={openedArchive}
        yearEvents={archiveYearEvents}
        onClose={() => setOpenedArchive(null)}
      />

      <MemberSpotlightModal
        member={selectedMember}
        allMembers={allMembers}
        onSelect={setSelectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </div>
  );
}
