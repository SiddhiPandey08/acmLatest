import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const BARCODE_WIDTHS = [
  3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 2, 1, 3, 4, 1, 2, 1,
  3, 1, 1, 2, 3, 1, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2, 1, 3, 2, 1, 3, 1, 2,
];

function computeTicketSerial(name) {
  const clean = (name || "SIGAI MEMBER").trim().toUpperCase();
  let hash = 123456789;
  for (let i = 0; i < clean.length; i += 1) {
    hash = (hash * 31 + clean.charCodeAt(i)) % 999999999999;
  }
  const padded = String(Math.abs(hash)).padStart(12, "0");
  return `0123${padded}`;
}

/**
 * Vintage Yellow Typewriter SVG modeled after the editorial reference.
 * Animates subtly while the user types their name.
 */
function VintageTypewriterIllustration({ activeKeyPulse }) {
  return (
    <div className="relative w-full max-w-[430px] mx-auto select-none">
      {/* Ground shadow */}
      <div
        className="w-[88%] h-5 mx-auto -mb-3 rounded-full bg-black/25 blur-md translate-y-2"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 460 220"
        className="w-full h-auto block drop-shadow-[0_14px_24px_rgba(0,0,0,0.22)]"
        role="img"
        aria-label="Vintage yellow typewriter illustration"
      >
        {/* Left Carriage Return Lever */}
        <path
          d="M 22 48 L 62 28 L 70 36 L 34 55 Z"
          fill="#262629"
          stroke="#111"
          strokeWidth="1.5"
        />
        <path
          d="M 10 56 L 24 44 L 30 50 L 14 66 Z"
          fill="#d4af37"
          stroke="#111"
          strokeWidth="1.2"
        />

        {/* Chrome Carriage Bar + Platen Roller + Right Knob */}
        <rect x="64" y="14" width="332" height="24" rx="5" fill="#2a2a2e" />
        <rect x="76" y="18" width="308" height="10" rx="3" fill="#d4d4d8" />
        {/* Platen Knobs */}
        <rect x="44" y="18" width="18" height="18" rx="3" fill="#e4e4e7" stroke="#52525b" strokeWidth="1.5" />
        <rect x="398" y="15" width="24" height="24" rx="5" fill="#f4f4f5" stroke="#52525b" strokeWidth="1.5" />
        <rect x="422" y="21" width="8" height="12" rx="2" fill="#a1a1aa" />

        {/* Inner Paper Guide Bar */}
        <rect x="98" y="8" width="264" height="8" rx="2" fill="#e4e4e7" />

        {/* Typewriter Outer Yellow Shell */}
        <path
          d="M 54 42 Q 56 32 72 32 H 388 Q 404 32 406 42 L 424 176 Q 427 202 396 202 H 64 Q 33 202 36 176 Z"
          fill="#f2d14e"
          stroke="#b88e14"
          strokeWidth="2.5"
        />
        {/* Side Shading Panels */}
        <path
          d="M 54 42 L 72 42 L 58 188 L 40 184 Z"
          fill="#e2ba32"
          opacity="0.7"
        />
        <path
          d="M 406 42 L 388 42 L 402 188 L 420 184 Z"
          fill="#d6ab24"
          opacity="0.75"
        />

        {/* Top Typebar Basket Opening */}
        <path
          d="M 96 42 H 364 Q 374 42 370 54 L 354 78 Q 348 86 336 86 H 124 Q 112 86 106 78 L 90 54 Q 86 42 96 42 Z"
          fill="#1b1b1e"
          stroke="#9a740e"
          strokeWidth="2"
        />
        {/* Chrome Typebar Arc */}
        <path
          d="M 142 82 Q 230 50 318 82"
          fill="none"
          stroke="#d4d4d8"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <motion.path
          animate={activeKeyPulse ? { y: [-3, 0] } : { y: 0 }}
          transition={{ duration: 0.14 }}
          d="M 224 84 L 230 46 L 236 84 Z"
          fill="#f4f4f5"
        />

        {/* Brand Plaque */}
        <rect
          x="306"
          y="96"
          width="74"
          height="16"
          rx="3"
          fill="#e5e5e0"
          stroke="#785e10"
          strokeWidth="1.2"
        />
        <text
          x="343"
          y="107"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="800"
          fontFamily="monospace"
          fill="#27272a"
          letterSpacing="0.8"
        >
          SIGAI-26
        </text>

        {/* Keyboard Recess Tray */}
        <rect
          x="64"
          y="116"
          width="332"
          height="74"
          rx="10"
          fill="#201e19"
          stroke="#9c7610"
          strokeWidth="2"
        />

        {/* Staggered Cream Keycaps */}
        {[0, 1, 2].map((rowIdx) => {
          const count = rowIdx === 0 ? 11 : rowIdx === 1 ? 10 : 9;
          const startX = 82 + rowIdx * 12;
          const y = 124 + rowIdx * 16;
          return Array.from({ length: count }).map((_, colIdx) => {
            const isPressed =
              activeKeyPulse && (rowIdx * 11 + colIdx) % 7 === activeKeyPulse % 7;
            return (
              <g key={`${rowIdx}-${colIdx}`}>
                <rect
                  x={startX + colIdx * 27}
                  y={isPressed ? y + 2 : y}
                  width="18"
                  height="11"
                  rx="4"
                  fill="#faf5e4"
                  stroke="#57534e"
                  strokeWidth="1.2"
                />
              </g>
            );
          });
        })}

        {/* Long Cream Spacebar */}
        <rect
          x="130"
          y={activeKeyPulse && activeKeyPulse % 5 === 0 ? 174 : 172}
          width="200"
          height="12"
          rx="5"
          fill="#f3ecd8"
          stroke="#57534e"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
}

/**
 * Scalloped / Perforated Ticket Modal matching the second uploaded image.
 * Appears dead-center with no close button, floats briefly in a wave motion,
 * and flies off the page within 3 seconds.
 */
function PerforatedTicketModal({ ticket, onComplete }) {
  useEffect(() => {
    if (!ticket) return undefined;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [ticket, onComplete]);

  const notchOffsets = useMemo(
    () => [22, 42, 62, 82, 102, 122, 142, 162, 182, 202, 222],
    []
  );

  return (
    <AnimatePresence>
      {ticket && (
        <motion.div
          key={`backdrop-${ticket.issuedAt}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.8, times: [0, 0.14, 0.72, 1], ease: "easeInOut" }}
          className="pointer-events-none fixed inset-0 z-50 bg-[#2d303c]/55 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-8 overflow-hidden"
          role="status"
          aria-live="polite"
          aria-label="SIGAI Newsletter Subscriber Ticket"
        >
          <motion.div
            key={ticket.issuedAt}
            initial={{ opacity: 0, scale: 0.75, x: -40, y: 120, rotate: -7 }}
            animate={{
              opacity: [0, 1, 1, 1, 0.92, 0],
              scale: [0.75, 1.03, 1, 1, 0.94, 0.68],
              x: [-40, 0, 0, 180, 560, 1250],
              y: [120, -10, 14, -64, 38, -260],
              rotate: [-7, 2.5, -2, 5, -9, 18],
            }}
            transition={{
              duration: 2.8,
              times: [0, 0.16, 0.42, 0.64, 0.82, 1],
              ease: "easeInOut",
            }}
            className="relative w-full max-w-[680px]"
          >

            {/* Ticket SVG Shape + Crisp Overlay Content */}
            <div className="relative drop-shadow-[0_28px_60px_rgba(0,0,0,0.55)]">
              <svg
                viewBox="0 0 680 264"
                className="w-full h-auto block"
                aria-hidden="true"
              >
                <defs>
                  <mask id="sigai-ticket-mask">
                    <rect x="0" y="0" width="680" height="264" fill="#ffffff" />
                    {/* Corner Cutouts */}
                    <circle cx="0" cy="0" r="24" fill="#000000" />
                    <circle cx="680" cy="0" r="24" fill="#000000" />
                    <circle cx="0" cy="264" r="24" fill="#000000" />
                    <circle cx="680" cy="264" r="24" fill="#000000" />
                    {/* Left & Right Scalloped Perforation Notches */}
                    {notchOffsets.map((yPos) => (
                      <g key={yPos}>
                        <circle cx="0" cy={yPos + 10} r="6.5" fill="#000000" />
                        <circle cx="680" cy={yPos + 10} r="6.5" fill="#000000" />
                      </g>
                    ))}
                  </mask>
                </defs>

                {/* Ticket Off-White Paper Stock */}
                <rect
                  x="0"
                  y="0"
                  width="680"
                  height="264"
                  fill="#faf7ee"
                  mask="url(#sigai-ticket-mask)"
                />

                {/* Vertical Dashed Tear Line */}
                <line
                  x1="146"
                  y1="14"
                  x2="146"
                  y2="250"
                  stroke="#3f3f46"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />

                {/* Horizontal Barcode on Left Stub */}
                <g transform="translate(46, 52)">
                  {BARCODE_WIDTHS.reduce(
                    (acc, barW, idx) => {
                      const nextY = acc.offset + barW + (idx % 2 === 0 ? 1.5 : 2.5);
                      acc.items.push(
                        <rect
                          key={idx}
                          x="0"
                          y={acc.offset}
                          width="56"
                          height={barW}
                          fill="#18181b"
                        />
                      );
                      acc.offset = nextY;
                      return acc;
                    },
                    { offset: 0, items: [] }
                  ).items}
                </g>

                {/* Vertical Serial Number Beside Barcode */}
                <text
                  x="114"
                  y="132"
                  transform="rotate(90 114 132)"
                  textAnchor="middle"
                  fontFamily="monospace"
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="2"
                  fill="#27272a"
                >
                  {ticket.serial}
                </text>
              </svg>

              {/* Main Right-Side Ticket Content */}
              <div className="absolute inset-y-0 left-[23%] right-[6%] py-5 sm:py-7 px-4 sm:px-8 flex flex-col justify-between text-[#111115]">
                <div className="flex items-start justify-between gap-3 border-b border-black/15 pb-3">
                  <div>
                    <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#9c1b09] font-bold">
                      TCET ACM SIGAI // NEWSLETTER PASS
                    </p>
                    <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-black/55 mt-0.5">
                      OFFICIAL READER STUB · EST. 2022
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-[#9c1b09] text-[#faf7ee] px-2.5 py-1 font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] shrink-0">
                    <Sparkles className="w-3 h-3" />
                    CONFIRMED
                  </span>
                </div>

                <div className="my-auto py-2">
                  <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-black/50">
                    ADMITTED SUBSCRIBER
                  </div>
                  <h3 className="font-sans text-xl sm:text-3xl md:text-4xl font-black uppercase tracking-[-0.03em] leading-tight text-[#09090b] truncate">
                    {ticket.name}
                  </h3>
                  {ticket.email && (
                    <p className="font-mono text-[10px] sm:text-xs text-black/65 mt-1 truncate">
                      {ticket.email}
                    </p>
                  )}
                </div>

                <div className="border-t border-black/15 pt-3 flex items-center justify-between gap-3 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-black/65">
                  <span>EDITION: TEJAS &amp; ACM BYTES</span>
                  <span className="font-bold text-[#09090b]">
                    NO. #{ticket.serial.slice(-6)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Editorial Split Crimson/Cream Typewriter Newsletter Section.
 * Typing a name renders it live on the typed paper emerging from the yellow typewriter.
 * Submitting opens the personalized perforated ticket at the center of the page.
 */
export function NewsletterTypewriter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [keyPulse, setKeyPulse] = useState(0);
  const [activeTicket, setActiveTicket] = useState(null);
  const stageRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "start 0.35"],
  });

  const newsletterScale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const newsletterOpacity = useTransform(scrollYProgress, [0, 0.85], [0.45, 1]);

  const handleNameChange = (e) => {
    setName(e.target.value);
    setKeyPulse((prev) => prev + 1);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setKeyPulse((prev) => prev + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;
    setActiveTicket({
      name: cleanName,
      email: email.trim(),
      serial: computeTicketSerial(cleanName),
      issuedAt: Date.now(),
    });
  };

  return (
    <section
      ref={stageRef}
      aria-label="Subscribe to Newsletter"
      className="relative w-full min-h-screen flex flex-col bg-[#000000] border-t border-white/10 overflow-hidden"
    >
      <div className="w-full flex-1 flex flex-col">
        {/* Unified Pure Black Editorial Background with Subtle Circuit Guide Lines */}
        <motion.div
          style={{
            scale: newsletterScale,
            opacity: newsletterOpacity,
          }}
          className="relative w-full flex-1 min-h-screen flex flex-col justify-center origin-bottom overflow-hidden bg-[#000000]"
        >
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/[0.04] via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN: Continuous Typed Paper Roll + Yellow Vintage Typewriter */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* Typed Paper Strip Emerging Out of the Platen */}
            <div className="relative w-[84%] max-w-[330px] bg-[#f8f4e8] text-[#17171a] shadow-[10px_8px_22px_rgba(0,0,0,0.65)] border-x border-black/20 -mb-3 z-10">
              {/* Segment 1: Editorial Intro */}
              <div className="px-5 sm:px-6 pt-6 pb-5 border-b-2 border-dashed border-[#17171a]/75">
                <p className="font-sans text-xs sm:text-[13px] font-extrabold leading-snug text-[#09090b]">
                  Good AI isn&apos;t just code.
                  <br />
                  It&apos;s a future well-typed.
                </p>
                <p className="mt-2.5 font-sans text-[11px] leading-relaxed text-[#27272a]/85">
                  Every month, TCET ACM SIGAI dispatches Tejas stories, research
                  breakdowns, hackathon alerts, and curated ACM Bytes straight
                  to your desk.
                </p>
              </div>

              {/* Segment 2: Live Typed Subscriber Name Paper Preview */}
              <div className="px-5 sm:px-6 py-5 border-b-2 border-dashed border-[#17171a]/75 min-h-[124px] flex flex-col justify-between bg-[#fbf8ef]">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#ff6a00]">
                    SUBSCRIBER ROLL // LIVE PRINT
                  </div>
                  <div className="mt-2 font-mono text-base sm:text-lg font-bold tracking-tight text-[#09090b] break-words">
                    {name ? (
                      <span>
                        {name}
                        <span className="inline-block w-2 h-4 ml-1 align-middle bg-[#ff6a00] animate-pulse" />
                      </span>
                    ) : (
                      <span className="text-black/35 italic">
                        Type your name to print...
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-3 font-mono text-[10px] text-black/65 truncate">
                  {email ? `DISPATCH: ${email}` : "PASS STATUS: READY TO STAMP"}
                </p>
              </div>

              {/* Segment 3: Lower Hashtags & Chapter Tag Above Platen */}
              <div className="px-5 sm:px-6 pt-5 pb-7">
                <div className="font-sans text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#09090b]">
                  ACM SIGAI DISPATCH
                </div>
                <p className="mt-2 font-sans text-[10.5px] leading-relaxed text-[#27272a]/80">
                  Whether it&apos;s workshops, research sprints, or Tejas
                  editions, we make sure every issue counts.
                  <br />
                  <span className="font-mono text-[9.5px] text-black/65">
                    #TCETACMSIGAI #TejasMagazine #ACMBytes #AIBuilders
                  </span>
                </p>
              </div>
            </div>

            {/* Yellow Vintage Typewriter */}
            <div className="relative z-20 w-full">
              <VintageTypewriterIllustration activeKeyPulse={keyPulse} />
            </div>
          </div>

          {/* RIGHT COLUMN: Split Typography Headline + Newsletter Form on Pure Black */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full gap-8 lg:gap-10">
            {/* Top: Bold Stacked Headline in White + Vibrant Orange */}
            <div className="pt-2 lg:pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-white/60 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ff6a00]" />
                <span>TCET ACM SIGAI · NEWSLETTER</span>
              </p>
              <h2 className="font-sans font-black uppercase tracking-[-0.04em] leading-[0.9] text-4xl sm:text-5xl xl:text-[58px]">
                <span className="block text-white">WE TYPE THE FUTURE</span>
                <span className="block text-[#ff6a00] mt-1">
                  IN YOUR INBOX.
                </span>
              </h2>
            </div>

            {/* Bottom: Clean Interactive Form in Matte Obsidian with Brutalist Border & Shadow */}
            <form
              onSubmit={handleSubmit}
              className="bg-[#09090b] border border-white/20 p-5 sm:p-7 shadow-[8px_8px_0px_#ff6a00] space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff6a00]">
                  ISSUE YOUR DISPATCH TICKET
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                  PRESS ENTER OR CLICK SUBSCRIBE
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="newsletter-name"
                    className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/80 mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="newsletter-name"
                    type="text"
                    required
                    value={name}
                    onChange={handleNameChange}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full bg-[#141416] border border-white/20 focus:border-[#ff6a00] px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-white/30 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="newsletter-email"
                    className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/80 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    placeholder="you@tcetmumbai.in"
                    className="w-full bg-[#141416] border border-white/20 focus:border-[#ff6a00] px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-white/30 outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#ff6a00] hover:bg-white hover:text-black text-black font-mono text-xs font-black uppercase tracking-[0.18em] px-6 py-3.5 transition-colors cursor-pointer shadow-[3px_3px_0px_#000000]"
              >
                <span>Subscribe &amp; Print Ticket</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
        </motion.div>
      </div>

      {/* Centered Perforated Ticket (Wave Exit Within 3s) */}
      <PerforatedTicketModal
        ticket={activeTicket}
        onComplete={() => setActiveTicket(null)}
      />
    </section>
  );
}
