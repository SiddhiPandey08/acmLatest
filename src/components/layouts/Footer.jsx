import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { NewsletterTypewriter } from "./NewsletterTypewriter";

const FOOTER_PAGES = [
  { name: "Home", path: "/" },
  { name: "Chapters", path: "/#chapters" },
  { name: "Events", path: "/events" },
  { name: "Blogs", path: "/blogs" },
  { name: "Magazine", path: "/publications" },
  { name: "Team", path: "/team" },
  { name: "ACM Bytes", path: "/acm-bytes" },
];

/**
 * Interlocking Modular Puzzle Block Wordmark: [corner emblem] + S-I-G-A-I
 * Styled faithfully after the uploaded reference image.
 */
function ModularSigaiWordmark() {
  return (
    <svg
      viewBox="0 0 1200 220"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="SIGAI modular geometric wordmark"
    >
      {/* Left 2-Part L-Bracket Emblem (Yellow + Cerulean Cyan) */}
      <g transform="translate(18, 18)">
        <polygon
          points="0,0 112,0 112,56 56,56 56,112 0,112"
          fill="#facc15"
          stroke="#000000"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <line x1="0" y1="0" x2="56" y2="56" stroke="#000000" strokeWidth="2.4" />
        <circle cx="88" cy="22" r="6" fill="none" stroke="#000000" strokeWidth="2.4" />
        <circle cx="34" cy="90" r="6" fill="none" stroke="#000000" strokeWidth="2.4" />

        <polygon
          points="154,154 42,154 42,98 98,98 98,42 154,42"
          transform="translate(26, 26)"
          fill="#ff70a6"
          stroke="#000000"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="158" cy="90" r="6" fill="none" stroke="#000000" strokeWidth="2.4" />
        <circle cx="94" cy="158" r="6" fill="none" stroke="#000000" strokeWidth="2.4" />
      </g>

      {/* Main Interlocking Modular Blocks: S - I - G - A - I */}
      <g transform="translate(232, 16)" stroke="#000000" strokeWidth="3.2" strokeLinejoin="round">
        {/* BLOCK 1: 'S' (Punchy Pink + Obsidian Cutout Accents) */}
        <g>
          <rect x="0" y="0" width="184" height="188" rx="18" fill="#ff70a6" />
          {/* Inner stepped 'S' cutouts */}
          <rect x="44" y="42" width="140" height="32" rx="4" fill="#18181b" />
          <rect x="0" y="114" width="140" height="32" rx="4" fill="#18181b" />
          {/* Interlocking right puzzle tab */}
          <circle cx="184" cy="48" r="14" fill="#ff70a6" />
          <circle cx="184" cy="144" r="14" fill="#ff70a6" />
          {/* Bolt details */}
          <circle cx="24" cy="24" r="5" fill="#000000" />
          <circle cx="24" cy="164" r="5" fill="#000000" />
        </g>

        {/* BLOCK 2: 'I' (Signal Vibrant Orange + Dark Cutout Notches) */}
        <g transform="translate(184, 0)">
          <rect x="0" y="0" width="176" height="188" fill="#ff6a00" />
          {/* Bold 'I' negative spaces left & right */}
          <rect x="0" y="44" width="54" height="100" rx="4" fill="#000000" />
          <rect x="122" y="44" width="54" height="100" rx="4" fill="#000000" />
          {/* Puzzle connector tabs into 'G' */}
          <circle cx="176" cy="48" r="14" fill="#ff6a00" />
          <circle cx="176" cy="144" r="14" fill="#ff6a00" />
          <circle cx="150" cy="22" r="5.5" fill="#000000" />
          <circle cx="150" cy="166" r="5.5" fill="#000000" />
        </g>

        {/* BLOCK 3: 'G' (Warm Amber Yellow + Dark Recesses) */}
        <g transform="translate(360, 0)">
          <rect x="0" y="0" width="196" height="188" fill="#facc15" />
          {/* Inner 'G' geometric channel */}
          <rect x="52" y="46" width="144" height="34" rx="4" fill="#18181b" />
          <rect x="52" y="46" width="38" height="98" rx="4" fill="#18181b" />
          <rect x="108" y="96" width="88" height="28" rx="4" fill="#000000" />
          {/* Interlocking right puzzle tabs */}
          <circle cx="196" cy="48" r="14" fill="#facc15" />
          <circle cx="196" cy="144" r="14" fill="#facc15" />
          <circle cx="24" cy="24" r="5" fill="#000000" />
          <circle cx="24" cy="164" r="5" fill="#000000" />
        </g>

        {/* BLOCK 4: 'A' (Punchy Pink + Obsidian Cutouts) */}
        <g transform="translate(556, 0)">
          <rect x="0" y="0" width="196" height="188" fill="#ff70a6" />
          {/* Upper window + lower arch of 'A' */}
          <rect x="54" y="40" width="88" height="44" rx="6" fill="#18181b" />
          <rect x="54" y="122" width="88" height="66" rx="4" fill="#000000" />
          {/* Puzzle tab into final 'I' */}
          <circle cx="196" cy="94" r="15" fill="#ff70a6" />
          <circle cx="164" cy="22" r="5" fill="#facc15" />
          <circle cx="178" cy="22" r="5" fill="#facc15" />
        </g>

        {/* BLOCK 5: 'I' (Signal Orange End Block) */}
        <g transform="translate(752, 0)">
          <path
            d="M 0 0 H 158 Q 204 0 204 48 V 140 Q 204 188 158 188 H 0 Z"
            fill="#ff6a00"
          />
          <rect x="0" y="44" width="58" height="100" rx="6" fill="#18181b" />
          <rect x="146" y="44" width="58" height="100" rx="6" fill="#18181b" />
          <circle cx="128" cy="24" r="5.5" fill="#000000" />
          <circle cx="128" cy="164" r="5.5" fill="#000000" />
        </g>
      </g>
    </svg>
  );
}

export default function Footer() {
  const footerBodyRef = useRef(null);

  const { scrollYProgress: footerProgress } = useScroll({
    target: footerBodyRef,
    offset: ["start end", "start 0.45"],
  });

  const footerScale = useTransform(footerProgress, [0, 1], [0.94, 1]);
  const footerOpacity = useTransform(footerProgress, [0, 0.85], [0.45, 1]);

  return (
    <footer className="relative w-full bg-[#000000] text-white overflow-x-clip">
      {/* =====================================================================
          1. RETRO TYPEWRITER NEWSLETTER SECTION (Flush above Footer)
         ===================================================================== */}
      <NewsletterTypewriter />

      {/* =====================================================================
          2. DASHED CIRCUIT FIELD + ALL ACM SIGAI INFO
         ===================================================================== */}
      <div
        ref={footerBodyRef}
        className="relative min-h-screen flex flex-col justify-between bg-[#000000] overflow-hidden"
      >
        <motion.div
          style={{ scale: footerScale, opacity: footerOpacity }}
          className="relative flex-1 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-20 sm:pt-24 pb-8 sm:pb-10 flex flex-col justify-between origin-top"
        >
        {/* Background Dotted Circuit Grid matching Reference Image */}
        <svg
          viewBox="0 0 1200 320"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" strokeDasharray="4 4">
            <line x1="90" y1="0" x2="90" y2="290" />
            <line x1="250" y1="40" x2="250" y2="210" />
            <line x1="250" y1="150" x2="950" y2="150" />
            <line x1="760" y1="0" x2="760" y2="150" />
            <line x1="950" y1="70" x2="950" y2="280" />
            <line x1="360" y1="150" x2="360" y2="245" />
            <line x1="650" y1="150" x2="650" y2="280" />
            <line x1="650" y1="220" x2="1120" y2="220" />
          </g>

          {/* Signal Dots along the Dashed Grid */}
          <circle cx="90" cy="46" r="4.5" fill="#ff6a00" />
          <circle cx="170" cy="192" r="4.5" fill="#ff70a6" />
          <circle cx="592" cy="150" r="4.5" fill="#ff6a00" />
          <circle cx="808" cy="220" r="4.5" fill="#facc15" />

          {/* Left Geometric Pink/Orange Pinwheel Accent */}
          <g transform="translate(230, 34)">
            <rect x="0" y="0" width="44" height="44" fill="#ff70a6" />
            <rect x="8" y="8" width="28" height="28" fill="#ff6a00" />
            <rect x="16" y="16" width="12" height="12" fill="#000000" />
          </g>

          {/* Right Interlocking Yellow/Orange Signal Cluster */}
          <g transform="translate(880, 32)">
            <circle cx="24" cy="24" r="22" stroke="#facc15" strokeWidth="5" strokeDasharray="8 5" />
            <rect x="14" y="14" width="20" height="20" fill="#ff6a00" />
            <rect x="19" y="19" width="10" height="10" fill="#000000" />
          </g>
        </svg>

        {/* Upper Content: Chapter Summary + Navigation + Contact/Social + AI Arcade */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10">
          {/* Col 1: Brand Title & About */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-sans text-2xl sm:text-3xl font-black tracking-tight text-white">
              TCET ACM SIGAI
            </h3>
            <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed max-w-sm">
              Special Interest Group on Artificial Intelligence at Thakur College
              of Engineering and Technology — an engine for builders, researchers,
              and curious minds.
            </p>
          </div>

          {/* Col 2: Navigation Pages */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              PAGES
            </div>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 font-sans text-xs sm:text-sm text-white/80">
              {FOOTER_PAGES.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-[#ff6a00] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              CONTACT
            </div>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#ff6a00] shrink-0 mt-0.5" />
                <a
                  href="https://maps.google.com/?q=Thakur+College+of+Engineering+and+Technology+Mumbai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Thakur College of Engineering &amp; Technology, Kandivali (E), Mumbai
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#ff70a6] shrink-0" />
                <a
                  href="mailto:tcetacmsigai@gmail.com"
                  className="hover:text-[#ff6a00] transition-colors"
                >
                  tcetacmsigai@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#facc15] shrink-0" />
                <a
                  href="tel:+917710829523"
                  className="hover:text-[#ff6a00] transition-colors"
                >
                  +91 77108 29523
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Socials */}
          <div className="lg:col-span-2 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              FOLLOW US
            </div>
            <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-wider text-white/80">
              <a
                href="https://www.instagram.com/tcet_acm.sigai?igsh=aHI0aXh4emQ4dmNp"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#ff70a6] transition-colors"
              >
                Instagram ↗
              </a>
              <a
                href="https://github.com/SIG-AI-OpenSource"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#ff6a00] transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/company/tcet-acm-sigai"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#facc15] transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>

        {/* =====================================================================
            3. OVERSIZED MODULAR INTERLOCKING WORDMARK ("SIGAI") & COPYRIGHT
           ===================================================================== */}
        <div className="relative z-10 pt-6">
          <ModularSigaiWordmark />

          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            <span>TCET ACM SIGAI STUDENT CHAPTER · EST. 2022</span>
            <span>ALL RIGHTS RESERVED</span>
          </div>
        </div>
        </motion.div>
      </div>
    </footer>
  );
}
