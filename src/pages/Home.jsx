import { lazy, Suspense, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  BlackZoneCircuit,
  BlackToGreyBlendBand,
} from "../components/home/CircuitPathways";
import { GreenKeycap, HandDrawnArrow } from "../components/home/GreenKeycap";
import {
  TechnologiaPuzzleIllustration,
  OutreachHandsIllustration,
} from "../components/home/HighlightIllustrations";
import { CreativeNavSection } from "../components/home/CreativeNavSection";
import { useBoundaryScrollNav } from "../hooks/useBoundaryScrollNav";
import { BoundaryPullIndicators } from "../components/ui/BoundaryPullIndicators";
import sigaiLogo from "../assets/sigai-logo.webp";
import tcetLogo from "../assets/tcetLogo.png"

const Footer = lazy(() => import("../components/layouts/Footer"));

const fadeUpContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Compact centered viewport wrapper with lightweight GPU scale/opacity/y scroll
 * easing so each section settles smoothly in the center without dead vertical gaps.
 */
function CenteredHomeSection({ children, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.32, 0.68, 1], [0.3, 1, 1, 0.3]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [24, 0, -24]);

  return (
    <section
      ref={ref}
      className={`relative min-h-[78vh] sm:min-h-[82vh] flex items-center justify-center py-10 sm:py-14 ${className}`}
    >
      <motion.div
        style={{ scale, opacity, y }}
        className="w-full origin-center will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}

export default function Home() {
  const blackZoneRef = useRef(null);
  const heroRef = useRef(null);

  const { scrollYProgress: blackZoneProgress } = useScroll({
    target: blackZoneRef,
    offset: ["start start", "end end"],
  });

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(heroProgress, [0, 1], [0, -56]);
  const heroScale = useTransform(heroProgress, [0, 1], [1, 0.92]);
  const heroOpacity = useTransform(heroProgress, [0, 0.85], [1, 0.2]);

  const { bottomPull } = useBoundaryScrollNav({
    nextTo: "/events",
  });

  return (
    <div className="relative bg-[#000000] text-white overflow-x-clip selection:bg-[#ff6a00] selection:text-black">
      <BoundaryPullIndicators
        bottomPull={bottomPull}
        nextLabel="Continue to Events"
      />

      {/* =====================================================================
          BLACK ZONE: Hero + TCET ACM SIGAI Introduction (Continuous Circuit)
         ===================================================================== */}
      <div
        ref={blackZoneRef}
        className="relative bg-[#000000] text-white overflow-hidden"
      >
        <BlackZoneCircuit scrollYProgress={blackZoneProgress} />

        {/* 1. HERO SECTION */}
        <section
          ref={heroRef}
          className="relative z-10 min-h-[92vh] sm:min-h-screen flex flex-col justify-between px-6 sm:px-10 lg:px-14 py-7 sm:py-9 pb-8 sm:pb-12"
        >
          {/* Top Logos: TCET ACM SIGAI + TCET */}
          <div className="flex items-center justify-center gap-6 sm:gap-10">
            <div className="flex items-center gap-2.5 bg-[#18181b] border border-white/20 text-white px-3 py-1.5 rounded-xl">
              <img
                src={sigaiLogo}
                alt="TCET ACM SIGAI Logo"
                width={32}
                height={32}
                decoding="async"
                fetchPriority="high"
                className="h-7 sm:h-8 w-auto object-contain"
              />
              <span className="font-mono text-[10px] sm:text-xs font-bold tracking-wider uppercase">
                TCET ACM SIGAI
              </span>
            </div>

            <span className="h-5 w-[1px] bg-white/25" />

            <div className="flex items-center gap-2.5 border border-white/25 bg-white/5 px-3.5 py-1.5 rounded-xl">
              <img
                src={tcetLogo}
                alt="TCET Emblem"
                width={32}
                height={32}
                decoding="async"
                fetchPriority="high"
                className="h-7 sm:h-8 w-auto object-contain rounded-md bg-white p-0.5"
              />
              <div className="text-left leading-tight">
                <span className="block font-sans font-extrabold text-xs sm:text-sm tracking-tight text-white">
                  TCET
                </span>
                <span className="block font-mono text-[9px] tracking-[0.16em] text-white/60 uppercase">
                  Mumbai
                </span>
              </div>
            </div>
          </div>

          {/* Centered Hero Typography */}
          <motion.div
            style={{ y: heroY, scale: heroScale, opacity: heroOpacity }}
            className="my-auto text-center max-w-4xl mx-auto px-2 py-8 origin-center"
          >
            <h1 className="font-sans font-black uppercase tracking-[-0.03em] leading-[1.03] text-3xl sm:text-5xl md:text-6xl lg:text-[64px] text-white">
              WE ARE THE ASSOCIATION FOR MACHINE LEARNING{" "}
              <span className="text-[#facc15]">—</span>{" "}
              <span className="text-[#ff6a00]">TCET ACM SIGAI.</span>
            </h1>
          </motion.div>

          {/* Bottom Labels */}
          <div className="w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 font-mono text-[11px] sm:text-xs tracking-[0.18em] uppercase text-white/80">
            <div>
              ESTABLISHED ON <span className="text-[#ff6a00]">2022</span>
            </div>
            <div className="sm:text-right">
              WE ARE NOT JUST ANOTHER{" "}
              <span className="text-[#facc15]">TECH CHAPTER.</span>
            </div>
          </div>
        </section>

        {/* 2. TCET ACM SIGAI INTRODUCTION ("COMMUNITY" Small Heading) */}
        <CenteredHomeSection className="z-10 px-6 sm:px-10 lg:px-14">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Tilted 3D Green Keycaps */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex flex-col items-center justify-center"
            >
              <div className="self-start sm:ml-4 mb-2 flex items-end gap-2">
                <span
                  className="text-4xl sm:text-5xl text-white -rotate-6 leading-none"
                  style={{ fontFamily: "'Permanent Marker', 'Caveat', cursive" }}
                >
                  WHO
                </span>
                <HandDrawnArrow
                  variant="left-down"
                  className="translate-y-3 text-white/80"
                />
              </div>

              <div className="flex items-center justify-center gap-5 sm:gap-6">
                <GreenKeycap legend="W" tilt={-6} size="md" />
                <GreenKeycap legend="E" tilt={5} size="md" />
              </div>

              <div className="self-end sm:mr-6 mt-2 flex items-start gap-2">
                <HandDrawnArrow
                  variant="right-down"
                  className="-translate-y-4 text-white/80"
                />
                <span
                  className="text-3xl sm:text-4xl text-white rotate-3 leading-none pt-3"
                  style={{ fontFamily: "'Permanent Marker', 'Caveat', cursive" }}
                >
                  ARE
                </span>
              </div>
            </motion.div>

            {/* Brief TCET ACM SIGAI Introduction */}
            <motion.div
              variants={fadeUpContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
              className="lg:col-span-7 space-y-5"
            >
              <motion.p
                variants={fadeUpItem}
                className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#ff6a00]"
              >
                COMMUNITY
              </motion.p>
              <motion.h2
                variants={fadeUpItem}
                className="font-sans text-4xl sm:text-5xl font-black uppercase tracking-[-0.03em] text-white leading-none"
              >
                TCET ACM SIGAI
              </motion.h2>
              <motion.p
                variants={fadeUpItem}
                className="font-sans text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl"
              >
                TCET ACM SIGAI is the student-led Artificial Intelligence
                chapter at Thakur College of Engineering &amp; Technology,
                Mumbai. Backed by the Department of AI &amp; ML and the global
                Association for Computing Machinery, we bring together student
                researchers, engineers, and builders to turn machine learning
                curiosity into real-world impact.
              </motion.p>
              <motion.p
                variants={fadeUpItem}
                className="font-mono text-xs sm:text-sm text-white/60 leading-relaxed max-w-xl"
              >
                Through hands-on workshops, national competitions, open-source
                engineering, and our flagship Tejas technical publications, we
                build a culture where students learn by shipping.
              </motion.p>
            </motion.div>
          </div>
        </CenteredHomeSection>
      </div>

      {/* =====================================================================
          TECHNICAL TRANSITION DIVIDER
         ===================================================================== */}
      <BlackToGreyBlendBand />

      {/* =====================================================================
          3. VISION & MISSION (Content Left, Title Right on Pure Black)
         ===================================================================== */}
      <CenteredHomeSection className="bg-[#000000] text-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative">
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-0 items-center">
            {/* Vertical Center Dashed Divider (Desktop) */}
            <div
              className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px border-l border-dashed border-white/20 -translate-x-1/2"
              aria-hidden="true"
            />

            {/* LEFT SIDE: Vision & Mission Content Stacked */}
            <motion.div
              variants={fadeUpContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
              className="order-2 lg:order-1 lg:pr-14 flex flex-col justify-center space-y-8"
            >
              {/* Vision Block */}
              <motion.div variants={fadeUpItem} className="space-y-2.5">
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#ff6a00]">
                  VISION
                </h3>
                <p className="font-mono text-sm sm:text-[15px] leading-relaxed text-white/85">
                  To be a leading student chapter that inspires innovation,
                  fosters peer-led research, and cultivates future leaders in
                  Artificial Intelligence and Machine Learning.
                </p>
              </motion.div>

              {/* Mission Block */}
              <motion.div
                variants={fadeUpItem}
                className="space-y-2.5 pt-7 border-t border-dashed border-white/20"
              >
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#facc15]">
                  MISSION
                </h3>
                <p className="font-mono text-sm sm:text-[15px] leading-relaxed text-white/85">
                  To empower students with deep technical mastery, hands-on
                  engineering, and open-source AI builds — encouraging them to
                  apply intelligent systems for the betterment of society.
                </p>
              </motion.div>
            </motion.div>

            {/* RIGHT SIDE: Large Bold Vision & Mission Title */}
            <motion.div
              variants={fadeUpContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
              className="order-1 lg:order-2 lg:pl-14 lg:text-right space-y-6"
            >
              <motion.h2
                variants={fadeUpItem}
                className="font-sans text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-[-0.04em] leading-[0.94] text-white"
              >
                VISION
                <span className="block text-[#ff6a00]">&amp; MISSION</span>
              </motion.h2>
            </motion.div>
          </div>
        </div>
      </CenteredHomeSection>

      {/* =====================================================================
          4. EVENT HIGHLIGHTS — TECHNOLOGIA 2.0 (Pure Black #000000)
         ===================================================================== */}
      <CenteredHomeSection className="bg-[#000000] text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative">
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-0 items-center">
            {/* Vertical Center Dashed Divider matching Vision & Mission */}
            <div
              className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px border-l border-dashed border-white/20 -translate-x-1/2"
              aria-hidden="true"
            />

            {/* Left: Event Introduction, Name & Description */}
            <motion.div
              variants={fadeUpContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
              className="lg:pr-14 space-y-5"
            >
              <motion.div
                variants={fadeUpItem}
                className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-white/65"
              >
                <span className="text-[#ff6a00] font-bold">EVENT HIGHLIGHT</span>
                <span>·</span>
                <span>7TH AUGUST 2026</span>
              </motion.div>

              <motion.h2
                variants={fadeUpItem}
                className="font-sans text-4xl sm:text-5xl font-black uppercase tracking-[-0.03em] text-white leading-none"
              >
                Technologia 2.0
              </motion.h2>

              <motion.p
                variants={fadeUpItem}
                className="font-sans text-base sm:text-lg text-white/80 leading-relaxed"
              >
                Our flagship placement-preparation and core technical series
                designed for second- and third-year engineering students. Across
                coding rounds, debugging sprints, and technical interviews,
                participants sharpen problem-solving speed and industry
                readiness.
              </motion.p>

              <motion.div variants={fadeUpItem} className="pt-2">
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white font-bold hover:text-[#ff6a00] transition-colors"
                >
                  <span>Explore All Events</span>
                  <span>↗</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: Shared Puzzle Illustration */}
            <div className="lg:pl-14 flex items-center justify-center">
              <TechnologiaPuzzleIllustration />
            </div>
          </div>
        </div>
      </CenteredHomeSection>

      {/* =====================================================================
          5. COMMUNITY HIGHLIGHTS — MOTHER FOUNDATION (Pure Black #000000)
         ===================================================================== */}
      <CenteredHomeSection className="bg-[#000000] text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative">
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-0 items-center">
            {/* Vertical Center Dashed Divider matching Vision & Mission */}
            <div
              className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px border-l border-dashed border-white/20 -translate-x-1/2"
              aria-hidden="true"
            />

            {/* Left: Shared Interlocking Hands Illustration */}
            <div className="lg:pr-14 order-2 lg:order-1 flex items-center justify-center">
              <OutreachHandsIllustration />
            </div>

            {/* Right: Event Name & Description */}
            <motion.div
              variants={fadeUpContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
              className="lg:pl-14 order-1 lg:order-2 space-y-5"
            >
              <motion.div
                variants={fadeUpItem}
                className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-white/65"
              >
                <span className="text-[#ff70a6] font-bold">COMMUNITY</span>
                <span>·</span>
                <span>SOCIAL OUTREACH · 14TH AUGUST 2026</span>
              </motion.div>

              <motion.h2
                variants={fadeUpItem}
                className="font-sans text-4xl sm:text-5xl font-black uppercase tracking-[-0.03em] text-white leading-none"
              >
                Mother Foundation
              </motion.h2>

              <motion.p
                variants={fadeUpItem}
                className="font-sans text-base sm:text-lg text-white/80 leading-relaxed"
              >
                A heartfelt donation drive and interactive learning session with
                children at Mother Foundation NGO / Orphanage, jointly
                organised by TCET ACM SIGAI and the TCET SORT Literary Club.
                Student volunteers spent the day sharing essentials, games,
                storytelling, and creative activities with the children.
              </motion.p>

              <motion.p
                variants={fadeUpItem}
                className="font-mono text-xs sm:text-sm text-white/65 leading-relaxed"
              >
                Jointly organised with TCET SORT Literary Club · Giving back to
                our local community beyond technology.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </CenteredHomeSection>

      {/* =====================================================================
          6. CREATIVE NAVIGATION CHAPTER (Full-Screen Centered Chapters)
         ===================================================================== */}
      <CreativeNavSection />

      {/* =====================================================================
          7. STANDARDIZED MODULAR FOOTER
         ===================================================================== */}
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
