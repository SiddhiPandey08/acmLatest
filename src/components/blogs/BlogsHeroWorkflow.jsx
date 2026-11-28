import { motion } from "framer-motion";

/**
 * Hero matching Homepage hero typography (`font-black uppercase tracking-[-0.03em]`):
 * Bold stacked display lines ("READ BETWEEN" / "THE LINES."),
 * tilted highlighter-yellow "BLOGS" banner nestled across the seam,
 * and tiny pink "Swipe" pointer tag tucked below.
 */
export function BlogsHeroWorkflow() {
  return (
    <section className="relative w-full bg-[#000000] text-white px-4 flex flex-col items-center justify-center select-none">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col items-center justify-center text-center max-w-5xl w-full mx-auto"
      >
        <h1 className="font-sans font-black uppercase tracking-[-0.03em] leading-[0.95] text-[46px] sm:text-[74px] md:text-[92px] lg:text-[108px] text-white flex flex-col items-center gap-4 sm:gap-6">
          <span className="block">READ BETWEEN</span>
          <span className="block">THE LINES.</span>
        </h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: -2.8 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-[47%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-[#facc15] border-[2px] border-[#000000] shadow-[0_12px_32px_rgba(0,0,0,0.78)] px-5 sm:px-8 py-0.5 sm:py-1"
        >
          <span
            className="block font-sans font-black uppercase text-[#09090b] text-[28px] sm:text-[42px] md:text-[52px] leading-[0.95] tracking-[-0.03em]"
            style={{ transform: "scaleX(0.86)" }}
          >
            BLOGS
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.24 }}
          className="mt-5 sm:mt-6 inline-flex items-center gap-1.5 bg-[#ff70a6] text-[#09090b] border border-[#000000] px-4 py-1 text-xs sm:text-sm font-sans italic font-semibold tracking-tight -rotate-1"
        >
          <span>Swipe</span>
          <svg
            viewBox="0 0 24 24"
            className="w-3.5 h-3.5 fill-current"
            aria-hidden="true"
          >
            <path d="M10.5 5.5a1.5 1.5 0 0 1 3 0v5.1l1.1-.45a1.4 1.4 0 0 1 1.85.85l.35.95 1.05-.3a1.4 1.4 0 0 1 1.75 1.05l.65 3.1a4.5 4.5 0 0 1-4.4 5.45H11.5a4.5 4.5 0 0 1-4.1-2.65l-1.9-4.15a1.35 1.35 0 0 1 2.2-1.48l2.8 2.48V5.5Z" />
            <path
              d="M7 3.2 Q 12 1 17 3.2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
