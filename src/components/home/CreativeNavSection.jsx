import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Chapters", to: "/#chapters" },
  { label: "Events", to: "/events" },
  { label: "Blogs", to: "/blogs" },
  { label: "Magazine", to: "/publications" },
  { label: "Team", to: "/team" },
  { label: "ACM Bytes", to: "/acm-bytes" },
];

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function CreativeNavSection() {
  const sectionRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  // Editorial background stays pure black (#000000)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 25%"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0.15, 0.9], [0.15, 1]);

  // Subtle cursor-responsive horizontal/vertical drift
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 18);
    mouseY.set(ny * 10);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHoveredIdx(null);
  };

  const activeIdx = hoveredIdx;

  return (
    <motion.section
      id="chapters"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100dvh] h-[100dvh] flex flex-col justify-between text-[#e4e4e7] bg-[#000000] overflow-hidden pt-4 sm:pt-6 pb-0"
      aria-label="Chapter Navigation"
    >
      {/* Center Editorial Navigation Stack (Full-Screen Centered Layout) */}
      <motion.div
        style={{ y: contentY, x: springX }}
        className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-4"
      >
        <motion.nav
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.25 }}
          style={{ y: springY }}
          aria-label="Site sections"
        >
          <ul className="flex flex-col items-center gap-2 sm:gap-3 text-center">
            {NAV_ITEMS.map((item, idx) => {
              const isHovered = activeIdx === idx;
              const isDimmed = activeIdx !== null && !isHovered;
              const hoverColor =
                idx % 3 === 0
                  ? "text-[#ff6a00]"
                  : idx % 3 === 1
                  ? "text-[#facc15]"
                  : "text-[#ff70a6]";

              return (
                <motion.li
                  key={item.to}
                  variants={itemVariants}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="transition-opacity duration-300"
                  style={{ opacity: isDimmed ? 0.35 : 1 }}
                >
                  <Link
                    to={item.to}
                    onClick={() => {
                      if (item.to === "/") {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      } else if (item.to === "/#chapters") {
                        document
                          .getElementById("chapters")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="group inline-flex items-baseline justify-center gap-2.5 sm:gap-3.5 transition-transform duration-300 hover:translate-x-2"
                  >
                    <span
                      className={`text-4xl sm:text-5xl md:text-[62px] leading-[0.96] tracking-tight transition-colors duration-200 ${
                        isHovered ? hoverColor : "text-[#d4d4d8]"
                      }`}
                      style={{
                        fontFamily:
                          "'Instrument Serif', 'Playfair Display', Georgia, serif",
                      }}
                    >
                      {item.label}
                    </span>

                    <span
                      className={`font-mono text-xs transition-all duration-200 ${
                        isHovered
                          ? `opacity-100 translate-x-0 ${hoverColor}`
                          : "opacity-0 -translate-x-2 text-[#71717a]"
                      }`}
                    >
                      ↗
                    </span>
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        </motion.nav>
      </motion.div>

      {/* Bottom Oversized Display Wordmark */}
      <motion.div
        style={{ scale: wordmarkScale, opacity: wordmarkOpacity }}
        className="relative z-10 w-full overflow-hidden select-none pointer-events-none px-1 -mb-3 sm:-mb-5 md:-mb-7"
        aria-hidden="true"
      >
        <div className="w-full text-center font-sans font-black uppercase text-white/10 tracking-[-0.07em] leading-[0.78] text-[18.5vw] sm:text-[16vw] md:text-[14.5vw]">
          CHAPTERS
        </div>
      </motion.div>
    </motion.section>
  );
}
