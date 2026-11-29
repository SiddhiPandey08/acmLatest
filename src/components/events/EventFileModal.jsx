import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const GENERIC_ORGANIZERS = new Set([
  "tcet acm sigai",
  "acm sigai tcet",
  "acm sigai tcet core committee",
  "organizer",
]);

const MONTHS_SHORT = [
  ["january", "JAN"],
  ["february", "FEB"],
  ["march", "MAR"],
  ["april", "APR"],
  ["may", "MAY"],
  ["june", "JUN"],
  ["july", "JUL"],
  ["august", "AUG"],
  ["september", "SEP"],
  ["october", "OCT"],
  ["november", "NOV"],
  ["december", "DEC"],
  ["jan", "JAN"],
  ["feb", "FEB"],
  ["mar", "MAR"],
  ["apr", "APR"],
  ["jun", "JUN"],
  ["jul", "JUL"],
  ["aug", "AUG"],
  ["sep", "SEP"],
  ["oct", "OCT"],
  ["nov", "NOV"],
  ["dec", "DEC"],
];

const BARCODE_BARS = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3, 1, 2, 1, 2];

function isMeaningfulValue(val) {
  if (!val) return false;
  const clean = String(val).trim();
  return clean.length > 0 && !["tba", "n/a", "none", "null"].includes(clean.toLowerCase());
}

function parseCompactDate(dateStr, academicYear) {
  const raw = (dateStr || "").trim();
  const lower = raw.toLowerCase();
  let month = "AY";
  for (const [key, abbr] of MONTHS_SHORT) {
    if (lower.includes(key)) {
      month = abbr;
      break;
    }
  }
  const dayMatch = raw.match(/\b([1-9]|[12][0-9]|3[01])(?:st|nd|rd|th)?\b/);
  const day = dayMatch ? dayMatch[1].padStart(2, "0") : null;
  if (day && month !== "AY") return `${day}${month}`;
  return raw || academicYear || "2026";
}

function buildRelevantContext(event) {
  const typeLower = (event.type || "").toLowerCase();
  const isWorkshopOrSeminar =
    typeLower.includes("workshop") ||
    typeLower.includes("seminar") ||
    typeLower.includes("conference") ||
    typeLower.includes("talk");
  const isHackathon =
    typeLower.includes("hackathon") ||
    typeLower.includes("coding") ||
    typeLower.includes("competition");

  const speakers = Array.isArray(event.speakers)
    ? event.speakers.filter(isMeaningfulValue)
    : [];
  const winners = Array.isArray(event.winners)
    ? event.winners.filter(isMeaningfulValue)
    : [];
  const collaborators = Array.isArray(event.collaborators)
    ? event.collaborators.filter(isMeaningfulValue)
    : [];
  const namedOrganizers = Array.isArray(event.organizers)
    ? event.organizers
        .map((o) => (typeof o === "string" ? o : o?.name))
        .filter((name) => isMeaningfulValue(name) && !GENERIC_ORGANIZERS.has(name.trim().toLowerCase()))
    : [];

  const rows = [];
  if (isHackathon) {
    if (winners.length > 0) rows.push({ label: "Outcomes", value: winners.slice(0, 2).join(" · ") });
    if (isMeaningfulValue(event.participants)) {
      rows.push({ label: "Cohort", value: event.participants });
    }
  } else if (isWorkshopOrSeminar) {
    if (speakers.length > 0) rows.push({ label: "Speaker", value: speakers.slice(0, 2).join(" · ") });
    if (isMeaningfulValue(event.participants)) {
      rows.push({ label: "Attendees", value: event.participants });
    } else if (collaborators.length > 0) {
      rows.push({ label: "Partner", value: collaborators.join(" · ") });
    }
  } else {
    if (speakers.length > 0) rows.push({ label: "Speaker", value: speakers.slice(0, 2).join(" · ") });
    if (namedOrganizers.length > 0) {
      rows.push({ label: "Lead", value: namedOrganizers.slice(0, 2).join(" · ") });
    }
    if (collaborators.length > 0) {
      rows.push({ label: "With", value: collaborators.join(" · ") });
    } else if (isMeaningfulValue(event.participants) && rows.length < 2) {
      rows.push({ label: "Cohort", value: event.participants });
    }
  }
  return rows.slice(0, 2);
}

/**
 * Vintage Computer Terminal SVG illustration shown inside the Polaroid when no photo exists.
 */
function RetroComputerIllustration() {
  return (
    <svg
      viewBox="0 0 240 240"
      className="w-full h-full block select-none"
      role="img"
      aria-label="Vintage computer illustration"
    >
      <rect width="240" height="240" fill="#12141b" />
      <g stroke="rgba(255,106,0,0.15)" strokeWidth="1">
        <line x1="0" y1="40" x2="240" y2="40" />
        <line x1="0" y1="80" x2="240" y2="80" />
        <line x1="0" y1="120" x2="240" y2="120" />
        <line x1="0" y1="160" x2="240" y2="160" />
        <line x1="0" y1="200" x2="240" y2="200" />
      </g>
      <rect x="42" y="34" width="156" height="122" rx="10" fill="#e6e1d3" stroke="#18181b" strokeWidth="2.5" />
      <rect x="54" y="45" width="132" height="90" rx="6" fill="#090d16" stroke="#18181b" strokeWidth="2" />
      <text x="66" y="70" fontFamily="monospace" fontSize="9.5" fontWeight="700" fill="#38bdf8">
        &gt; SIGAI_ARCHIVE
      </text>
      <text x="66" y="88" fontFamily="monospace" fontSize="8.5" fill="#a7f3d0">
        STATUS: RECORDED
      </text>
      <rect x="66" y="102" width="76" height="5" fill="#ff6a00" />
      <rect x="66" y="113" width="98" height="4" fill="rgba(255,255,255,0.45)" />
      <rect x="168" y="110" width="7" height="11" fill="#38bdf8" />
      <rect x="66" y="142" width="40" height="5" rx="2" fill="#27272a" />
      <circle cx="176" cy="144" r="3" fill="#ff6a00" />
      <rect x="96" y="156" width="48" height="12" fill="#c7c0ae" stroke="#18181b" strokeWidth="2" />
      <polygon
        points="36,170 204,170 218,204 22,204"
        fill="#dcd5c4"
        stroke="#18181b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="48" y="178" width="144" height="6" rx="2" fill="#27272a" />
      <rect x="60" y="189" width="120" height="6" rx="2" fill="#27272a" />
    </svg>
  );
}

/**
 * Retro Spacecraft Illustration SVG shown inside the Polaroid for alternate imageless events.
 */
function SpacecraftIllustration() {
  return (
    <svg
      viewBox="0 0 240 240"
      className="w-full h-full block select-none"
      role="img"
      aria-label="Spacecraft illustration"
    >
      <rect width="240" height="240" fill="#090c14" />
      <circle cx="34" cy="40" r="1.8" fill="#ffffff" />
      <circle cx="72" cy="28" r="1.4" fill="#38bdf8" />
      <circle cx="196" cy="44" r="2" fill="#ffffff" />
      <circle cx="210" cy="108" r="1.5" fill="#facc15" />
      <circle cx="42" cy="168" r="1.6" fill="#38bdf8" />
      <circle cx="182" cy="186" r="1.6" fill="#ffffff" />
      <polygon points="108,166 132,166 120,214" fill="#ff6a00" />
      <polygon points="114,166 126,166 120,196" fill="#facc15" />
      <polygon points="90,118 64,162 96,158" fill="#eb6c24" stroke="#000000" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="150,118 176,162 144,158" fill="#eb6c24" stroke="#000000" strokeWidth="2.2" strokeLinejoin="round" />
      <path
        d="M 120 30 C 144 58 148 112 144 162 H 96 C 92 112 96 58 120 30 Z"
        fill="#f3f2ee"
        stroke="#18181b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 120 30 C 128 42 133 56 136 66 H 104 C 107 56 112 42 120 30 Z" fill="#38bdf8" />
      <circle cx="120" cy="98" r="14" fill="#0f172a" stroke="#18181b" strokeWidth="2.5" />
      <circle cx="116" cy="94" r="3.8" fill="#38bdf8" />
      <rect x="104" y="162" width="32" height="8" rx="2" fill="#3f3f46" stroke="#18181b" strokeWidth="2" />
    </svg>
  );
}

/**
 * Physical Paper Dossier + Paperclipped Single Polaroid + Overlapping Boarding Pass
 * modeled directly after the shared archival dossier reference image.
 */
export function EventFileContent({ event, onClose }) {
  const allCandidatePhotos = useMemo(() => {
    const combined = [
      event?.image,
      ...(Array.isArray(event?.gallery) ? event.gallery : []),
    ].filter(isMeaningfulValue);
    return Array.from(new Set(combined));
  }, [event]);

  const [failedUrls, setFailedUrls] = useState(() => new Set());

  const workingPhotos = useMemo(
    () => allCandidatePhotos.filter((url) => !failedUrls.has(url)),
    [allCandidatePhotos, failedUrls]
  );

  // Only ONE single photograph per event inside the text-free Polaroid
  const singlePhoto = workingPhotos[0] || "";

  const handleImgError = (url) => {
    setFailedUrls((prev) => {
      const next = new Set(prev);
      next.add(url);
      return next;
    });
  };

  const conciseSummary = useMemo(() => {
    const raw = (event.shortDescription || event.description || "").trim();
    if (!raw) return "";
    if (raw.length <= 200) return raw;
    return `${raw.slice(0, 197).trimEnd()}...`;
  }, [event]);

  const keyHighlights = useMemo(
    () => (Array.isArray(event.highlights) ? event.highlights.filter(isMeaningfulValue).slice(0, 5) : []),
    [event]
  );
  const collaborators = useMemo(
    () => (Array.isArray(event.collaborators) ? event.collaborators.filter(isMeaningfulValue) : []),
    [event]
  );

  const contextRows = useMemo(() => buildRelevantContext(event), [event]);
  const venueLabel = isMeaningfulValue(event.venue) ? event.venue : event.mode || "TCET Campus";
  const compactDate = useMemo(
    () => parseCompactDate(event.date, event.academicYear),
    [event.date, event.academicYear]
  );
  const useSpacecraft = Number(event.id || 0) % 2 === 1;

  return (
    <div className="relative w-full max-w-[780px] mx-auto px-2 sm:px-6 pt-3 pb-8">
      {/* Main Warm Kraft/Sand Dossier Sheet (#e8dfd5 matching Reference 2) */}
      <div className="relative bg-[#e8dfd5] text-[#18181b] shadow-[0_28px_80px_rgba(0,0,0,0.8)] border border-black/15 p-6 sm:p-9 pb-20 sm:pb-24">
        {/* Subtle Paper Grain Tint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        />

        {/* Top-Right Tucked Dark Blue Pass Corner + Single Text-Free Polaroid with Metal Paperclip */}
        <div className="relative sm:float-right sm:w-[44%] sm:ml-6 mb-6 sm:-mr-10 sm:-mt-2 z-20">
          {/* Dark Blue Access Card Peeking Top-Right Behind Polaroid */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-3 -right-4 w-28 h-36 bg-[#132c4e] rounded-md border border-white/15 shadow-lg rotate-6"
          />

          {/* Silver Metallic Paperclip SVG */}
          <svg
            viewBox="0 0 36 80"
            className="pointer-events-none absolute -top-5 right-7 z-30 w-6 h-14 text-[#b8bcc4] drop-shadow"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 10 24 V 62 C 10 70, 26 70, 26 62 V 14 C 26 4, 8 4, 8 14 V 54 C 8 60, 20 60, 20 54 V 20"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>

          {/* Pure Single Polaroid Frame — NO TEXT, JUST THE IMAGE (or Computer/Spacecraft SVG) */}
          <div className="relative z-20 bg-[#faf8f2] p-2.5 sm:p-3 pb-8 sm:pb-10 shadow-[0_18px_40px_rgba(0,0,0,0.45)] border border-black/10">
            <div className="w-full aspect-square bg-[#0e1017] overflow-hidden">
              {singlePhoto ? (
                <img
                  src={singlePhoto}
                  alt={event.title}
                  loading="lazy"
                  decoding="async"
                  onError={() => handleImgError(singlePhoto)}
                  className="w-full h-full object-cover"
                />
              ) : useSpacecraft ? (
                <SpacecraftIllustration />
              ) : (
                <RetroComputerIllustration />
              )}
            </div>
          </div>
        </div>

        {/* Left & Flowing Structured Paper Form Fields */}
        <div className="relative z-10 space-y-8">
          <div className="font-sans text-xs font-extrabold uppercase tracking-[0.14em] text-[#18181b]">
            TCET ACM SIGAI // {event.academicYear}
          </div>

          {/* Field 1: Event Title */}
          <div>
            <div className="font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-black/65">
              EVENT
            </div>
            <div
              className="mt-0.5 text-2xl sm:text-[28px] leading-[1.15] text-[#111113] border-b border-black/35 pb-1"
              style={{ fontFamily: "'Caveat', 'Instrument Serif', cursive", fontWeight: 700 }}
            >
              {event.title}
            </div>
          </div>

          {/* Field 2: Highlights & Collaborators */}
          {(keyHighlights.length > 0 || collaborators.length > 0) && (
            <div>
              {keyHighlights.length > 0 && (
                <div>
                  <div className="font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-black/65">
                    KEY HIGHLIGHTS
                  </div>
                  <div
                    className="mt-0.5 text-lg sm:text-[20px] leading-[1.28] text-[#111113] border-b border-black/30 pb-1.5 space-y-0.5"
                    style={{ fontFamily: "'Caveat', 'Instrument Serif', cursive" }}
                  >
                    {keyHighlights.map((hl, idx) => (
                      <div key={idx} className="truncate sm:whitespace-normal">
                        • {hl}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {collaborators.length > 0 && (
                <div className="mt-4">
                  <div className="font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-black/65">
                    COLLABORATORS
                  </div>
                  <div
                    className="mt-0.5 text-lg sm:text-[20px] leading-[1.28] text-[#111113] border-b border-black/30 pb-1.5 space-y-0.5"
                    style={{ fontFamily: "'Caveat', 'Instrument Serif', cursive" }}
                  >
                    {collaborators.map((col, idx) => (
                      <div key={idx} className="truncate sm:whitespace-normal">
                        • {col}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Field 3: Short Story / Outcomes */}
          <div>
            <div className="font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-black/65">
              ABOUT &amp; OUTCOMES
            </div>
            {conciseSummary && (
              <p
                className="mt-1 text-lg sm:text-[21px] leading-[1.26] text-[#111113] underline decoration-black/25 underline-offset-4"
                style={{ fontFamily: "'Caveat', 'Instrument Serif', cursive" }}
              >
                {conciseSummary}
              </p>
            )}
            {contextRows.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-black/75">
                {contextRows.map((row) => (
                  <span key={row.label}>
                    <strong className="uppercase">{row.label}:</strong> {row.value}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Inline Action Row (Bottom Right Clear of Boarding Pass) */}
          <div className="clear-both pt-4 flex flex-wrap items-center justify-end gap-2">
            {isMeaningfulValue(event.registrationLink) && (
              <a
                href={event.registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border border-black/35 bg-white text-black font-mono text-[11px] font-bold uppercase px-3 py-1.5 hover:bg-black hover:text-white transition-colors"
              >
                <span>Register</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 bg-[#18181b] text-white font-mono text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 hover:bg-[#ff6a00] hover:text-black transition-colors cursor-pointer"
              >
                <span>Close File</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom-Left Overlapping Vintage Boarding Pass Ticket Card (Qantas layout from Reference 2) */}
      <div className="relative sm:absolute sm:-bottom-2 sm:left-0 -mt-12 sm:mt-0 z-30 w-full max-w-[335px] mx-auto sm:mx-0 bg-[#f2ede0] text-[#111113] rounded-md shadow-[0_18px_42px_rgba(0,0,0,0.6)] border border-black/20 overflow-hidden flex sm:-rotate-1">
        {/* Vibrant Orange Left Vertical Ribbon */}
        <div className="w-7 bg-[#ff6a00] text-black flex items-center justify-center shrink-0">
          <span className="-rotate-90 whitespace-nowrap font-mono text-[9px] font-extrabold uppercase tracking-[0.22em]">
            SIGAI PASS
          </span>
        </div>

        {/* Main Ticket Stub Body */}
        <div className="flex-1 p-3 space-y-2">
          <div className="flex items-start justify-between gap-2 border-b border-black/15 pb-1.5">
            <div>
              <div className="font-sans text-[10px] font-black uppercase tracking-tight text-[#ff6a00]">
                TCET ACM SIGAI
              </div>
              <div className="font-mono text-[9.5px] font-bold uppercase text-black/80 truncate max-w-[155px]">
                {event.type || "EVENT"} · {event.mode || "OFFLINE"}
              </div>
            </div>

            {/* Compact Barcode Graphic */}
            <div className="flex items-center gap-[1.5px] h-4 shrink-0" aria-hidden="true">
              {BARCODE_BARS.map((w, idx) => (
                <span
                  key={idx}
                  style={{ width: `${w}px` }}
                  className="h-full bg-[#18181b] block"
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-[9.5px] leading-tight">
            <div>
              <div className="text-black/45 uppercase text-[8px]">DATE</div>
              <div className="font-bold text-black truncate">{compactDate}</div>
            </div>
            <div>
              <div className="text-black/45 uppercase text-[8px]">VENUE</div>
              <div className="font-bold text-black truncate">{venueLabel}</div>
            </div>
            <div className="text-right">
              <div className="text-black/45 uppercase text-[8px]">REF</div>
              <div className="font-black text-base leading-none text-black">
                #{event.id}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Scroll-or-swipe-RIGHT modal wrapper:
 * Accumulates rightward wheel/touch/drag motion to slide the opened file
 * smoothly off-screen to the right and return to the Events folder view.
 */
export function EventFileModal({ event, onClose }) {
  const pullRaw = useMotionValue(0);
  const pullX = useSpring(pullRaw, { stiffness: 260, damping: 28 });
  const scale = useTransform(pullX, [0, 220], [1, 0.92]);
  const opacity = useTransform(pullX, [0, 220], [1, 0.12]);

  const closingRef = useRef(false);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    if (!event) return undefined;
    closingRef.current = false;
    pullRaw.set(0);

    const onKeyDown = (e) => {
      if (e.key === "Escape" || e.key === "ArrowRight") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, [event, onClose, pullRaw]);

  const dismissRight = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    pullRaw.set(340);
    window.setTimeout(() => {
      onClose();
    }, 180);
  };

  const triggerRightPull = (deltaPositive) => {
    if (closingRef.current) return;
    const next = Math.max(0, pullRaw.get() + deltaPositive);
    pullRaw.set(next);

    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);

    if (next >= 120) {
      dismissRight();
    } else {
      resetTimerRef.current = window.setTimeout(() => {
        if (!closingRef.current) pullRaw.set(0);
      }, 220);
    }
  };

  const handleWheel = (e) => {
    if (e.deltaX > 2 || (e.shiftKey && e.deltaY > 2)) {
      e.preventDefault();
      const delta = e.deltaX > 2 ? e.deltaX : e.deltaY;
      triggerRightPull(delta * 0.75);
    } else if (pullRaw.get() > 0 && e.deltaX < 0) {
      pullRaw.set(Math.max(0, pullRaw.get() + e.deltaX * 0.75));
    }
  };

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          onWheel={handleWheel}
          className="fixed inset-0 z-50 bg-black/88 flex flex-col items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={event.title}
        >
          <motion.div
            initial={{ opacity: 0, x: -40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 260, scale: 0.92 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 260 }}
            dragElastic={{ left: 0.05, right: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 85 || info.velocity.x > 300) {
                dismissRight();
              } else {
                pullRaw.set(0);
              }
            }}
            style={{ x: pullX, scale, opacity }}
            onClick={(e) => e.stopPropagation()}
            className="w-full cursor-grab active:cursor-grabbing"
          >
            <EventFileContent
              key={event.id || event.slug || event.title}
              event={event}
              onClose={onClose}
            />
          </motion.div>

          <p className="mt-4 font-mono text-[10px] tracking-[0.24em] uppercase text-white/50 select-none pointer-events-none">
            Scroll or swipe right to close file →
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
