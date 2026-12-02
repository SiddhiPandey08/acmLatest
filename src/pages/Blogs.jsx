import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { blogsData } from "../data/blogsData";
import { BlogsHeroWorkflow } from "../components/blogs/BlogsHeroWorkflow";
import { BlogBinderView } from "../components/blogs/BlogBinderView";
import { BoundaryPullIndicators } from "../components/ui/BoundaryPullIndicators";
import { TopBarLogos } from "../components/layouts/TopBarLogos";

/* ──────────────────────────────────────────────
   Sleek Orange & Grey Editorial Palettes on Black (#000000)
   ────────────────────────────────────────────── */
const BUBBLE_PALETTES = [
  {
    top: "#ff6a00",
    topInk: "#09090b",
    bottom: "#3f3f46",
    bottomInk: "#ffffff",
    stroke: "rgba(255,255,255,0.18)",
  }, // Signal Orange + Dark Grey
  {
    top: "#27272a",
    topInk: "#ffffff",
    bottom: "#ff6a00",
    bottomInk: "#09090b",
    stroke: "rgba(255,255,255,0.22)",
  }, // Charcoal Dark Grey + Signal Orange
  {
    top: "#ff7b1c",
    topInk: "#09090b",
    bottom: "#3f3f46",
    bottomInk: "#ffffff",
    stroke: "rgba(255,255,255,0.18)",
  }, // Warm Orange + Graphite Dark Grey
  {
    top: "#52525b",
    topInk: "#ffffff",
    bottom: "#f97316",
    bottomInk: "#09090b",
    stroke: "rgba(255,255,255,0.2)",
  }, // Dark Slate Grey + Vivid Orange
];

function BlogSpeechBubbleCard({ blog, index, onClick }) {
  const pal = BUBBLE_PALETTES[index % BUBBLE_PALETTES.length];
  const cardIndex = String(index + 1).padStart(2, "0");

  return (
    <article
      onClick={() => onClick(blog)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick(blog);
        }
      }}
      className="group w-[240px] sm:w-[270px] lg:w-[288px] shrink-0 flex flex-col cursor-pointer select-none outline-none"
    >
      {/* Subtle Mono Index Line Above Each Card */}
      <div className="flex items-center justify-between px-2 mb-2 font-mono text-[10px] tracking-[0.18em] uppercase text-white/45 group-hover:text-[#ff6a00] transition-colors">
        <span>{cardIndex} // {blog.category}</span>
        <span>{blog.readTime}</span>
      </div>

      {/* Twin Interlocking Speech-Bubble SVG (Clean Editorial Contrast on Black) */}
      <div className="w-full transition-transform duration-300 group-hover:-translate-y-2">
        <svg
          viewBox="0 0 340 318"
          className="w-full h-auto block overflow-visible"
          aria-label={`${blog.title} by ${blog.author}`}
        >
          {/* BOTTOM BUBBLE: Author Name */}
          <path
            d="M 48 152 C 94 184 196 192 294 190 Q 330 190 330 226 V 264 Q 330 308 286 308 H 54 Q 10 308 10 264 V 222 Q 10 190 48 184 Z"
            fill={pal.bottom}
            stroke={pal.stroke}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* TOP BUBBLE: Blog Title (with downward-right sweeping tail overlapping author bubble) */}
          <path
            d="M 48 10 H 292 Q 330 10 330 48 V 146 Q 330 180 292 182 L 292 212 C 234 184 132 184 48 182 Q 10 180 10 146 V 48 Q 10 10 48 10 Z"
            fill={pal.top}
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Subtle outer rim highlight along top bubble */}
          <path
            d="M 48 10 H 292 Q 330 10 330 48 V 146 Q 330 180 292 182"
            fill="none"
            stroke={pal.stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* TOP BUBBLE TEXT: Bold Uppercase Blog Title */}
          <foreignObject x="26" y="22" width="288" height="148">
            <div className="w-full h-full flex items-center justify-center text-center px-2">
              <h3
                style={{ color: pal.topInk }}
                className="font-sans text-[14.5px] sm:text-[15.5px] font-bold uppercase tracking-[-0.02em] leading-[1.18]"
              >
                {blog.title}
              </h3>
            </div>
          </foreignObject>

          {/* BOTTOM BUBBLE TEXT: Bold Uppercase Author Name + Role */}
          <foreignObject x="26" y="200" width="288" height="94">
            <div className="w-full h-full flex flex-col items-center justify-center text-center px-2">
              <span
                style={{ color: pal.bottomInk }}
                className="font-sans text-[15px] sm:text-[16px] font-bold uppercase tracking-[-0.015em] leading-[1.15]"
              >
                {blog.author}
              </span>
              {blog.designation && (
                <span
                  style={{ color: pal.bottomInk }}
                  className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.06em] leading-tight opacity-80 mt-1 line-clamp-1"
                >
                  {blog.designation}
                </span>
              )}
            </div>
          </foreignObject>
        </svg>
      </div>
    </article>
  );
}

export default function Blogs() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialProgress = location.state?.fromNext ? 1 : 0;

  const [activeBlog, setActiveBlog] = useState(null);
  const [progressRatio, setProgressRatio] = useState(initialProgress);
  const [topPull, setTopPull] = useState(0);
  const [magazinePull, setMagazinePull] = useState(0);

  const viewportRef = useRef(null);
  const stripRef = useRef(null);
  const progressRef = useRef(initialProgress);
  const boundsRef = useRef({ startX: 64, endX: -360 });

  const rawProgress = useMotionValue(initialProgress);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.45,
  });

  // Phase 1 (0 -> 0.30): Hero zooms OUT cleanly into the Blogs section
  const heroZoomScale = useTransform(smoothProgress, [0, 0.3], [1.05, 0.52]);
  const heroZoomOpacity = useTransform(smoothProgress, [0.08, 0.28], [1, 0]);
  const stripRevealScale = useTransform(smoothProgress, [0.12, 0.34], [0.9, 1]);
  const stripRevealOpacity = useTransform(smoothProgress, [0.12, 0.32], [0, 1]);

  // Phase 2 (0.30 -> 1.00): Blogs shift smoothly from right to left across the static screen
  const stripX = useTransform(smoothProgress, (p) => {
    const { startX, endX } = boundsRef.current;
    const slideT = Math.max(0, Math.min(1, (p - 0.3) / 0.7));
    return startX + (endX - startX) * slideT;
  });

  // Measure horizontal strip vs viewport so Card 1 starts fully visible and glides cleanly right-to-left
  useEffect(() => {
    if (activeBlog) return;

    const updateBounds = () => {
      const vw = viewportRef.current?.clientWidth || window.innerWidth;
      const sw = stripRef.current?.scrollWidth || 1280;
      const startX = Math.max(24, Math.round(vw * 0.08));
      const endX = Math.round(Math.min(-180, vw - sw - vw * 0.14));
      boundsRef.current = { startX, endX };
      rawProgress.set(progressRef.current);
    };

    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => window.removeEventListener("resize", updateBounds);
  }, [activeBlog, rawProgress]);

  // Keep page static; scrolling shifts blogs right-to-left then advances to Magazine (/publications),
  // and scrolling back at the start returns smoothly to Events (/events).
  useEffect(() => {
    if (activeBlog) return;

    let startAcc = 0;
    let endAcc = 0;
    let navigating = false;
    let decayTimer = null;
    let touchStartY = null;
    const mountTime = performance.now();

    const SCROLL_SPAN = 1250;
    const EXIT_THRESHOLD = 42;

    const scheduleExitDecay = () => {
      if (decayTimer) clearTimeout(decayTimer);
      decayTimer = setTimeout(() => {
        if (!navigating) {
          startAcc = 0;
          endAcc = 0;
          setTopPull(0);
          setMagazinePull(0);
        }
      }, 360);
    };

    const applyDelta = (delta) => {
      if (navigating || !delta) return;
      if (performance.now() - mountTime < 180) return;

      const cur = progressRef.current;

      if (delta < 0 && cur <= 0.005) {
        endAcc = 0;
        setMagazinePull(0);
        startAcc = Math.min(EXIT_THRESHOLD, startAcc + Math.abs(delta));
        setTopPull(startAcc / EXIT_THRESHOLD);
        scheduleExitDecay();

        if (startAcc >= EXIT_THRESHOLD) {
          navigating = true;
          navigate("/events", {
            state: { scrollToBottom: true, transitionDir: "up" },
          });
        }
        return;
      }

      if (delta > 0 && cur >= 0.995) {
        startAcc = 0;
        setTopPull(0);
        endAcc = Math.min(EXIT_THRESHOLD, endAcc + delta);
        setMagazinePull(endAcc / EXIT_THRESHOLD);
        scheduleExitDecay();

        if (endAcc >= EXIT_THRESHOLD) {
          navigating = true;
          navigate("/publications", { state: { transitionDir: "down" } });
        }
        return;
      }

      if (startAcc > 0 || endAcc > 0) {
        startAcc = 0;
        endAcc = 0;
        setTopPull(0);
        setMagazinePull(0);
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
      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        applyDelta(140);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") {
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
  }, [activeBlog, navigate, rawProgress]);

  const handleSelectBlog = (blog) => {
    setActiveBlog(blog);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToList = () => {
    setActiveBlog(null);
  };

  /* ──────────────────────────────────────────────
     SINGLE BLOG DETAIL VIEW
     ────────────────────────────────────────────── */
  if (activeBlog) {
    return (
      <BlogBinderView
        blog={activeBlog}
        allBlogs={blogsData}
        onSelectBlog={handleSelectBlog}
        onBack={handleBackToList}
      />
    );
  }

  return (
    <div className="h-screen w-full overflow-hidden bg-[#000000] text-white flex flex-col justify-between relative">
      <BoundaryPullIndicators
        topPull={topPull}
        bottomPull={magazinePull}
        prevLabel="Returning to Events"
        nextLabel="Continue to Magazine"
      />

      <header className="relative z-20 pt-7 sm:pt-9 pb-2 px-6 sm:px-10 lg:px-14 shrink-0">
        <TopBarLogos />
      </header>

      {/* Overlapping Static Stage: Hero Zooms Out -> Blogs Strip Reveals & Scrolls Right -> Left */}
      <div className="relative flex-1 w-full overflow-hidden">
        {/* 1. HERO LAYER — Full-Screen "READ BETWEEN / BLOGS / THE LINES." Zooms Out */}
        <motion.div
          style={{
            scale: heroZoomScale,
            opacity: heroZoomOpacity,
            pointerEvents: progressRatio < 0.25 ? "auto" : "none",
          }}
          className="absolute inset-0 flex items-center justify-center origin-center"
        >
          <BlogsHeroWorkflow />
        </motion.div>

        {/* 2. BLOGS SECTION LAYER — Fades/Scales In and Shifts Right -> Left */}
        <motion.div
          ref={viewportRef}
          style={{
            scale: stripRevealScale,
            opacity: stripRevealOpacity,
            pointerEvents: progressRatio >= 0.18 ? "auto" : "none",
          }}
          className="absolute inset-0 flex flex-col justify-center overflow-hidden w-full"
        >
          <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 mb-6 flex items-baseline justify-between">
            <h2 className="font-sans font-black uppercase tracking-[-0.03em] text-3xl sm:text-5xl text-white">
              BLOGS
            </h2>
          </div>

          <motion.div
            ref={stripRef}
            style={{ x: stripX }}
            className="flex items-center gap-7 sm:gap-10 px-4 w-max will-change-transform"
          >
            {blogsData.map((blog, idx) => (
              <BlogSpeechBubbleCard
                key={blog.id}
                blog={blog}
                index={idx}
                onClick={handleSelectBlog}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Minimal Bottom Progress Indicator + Transition Cue to Magazine */}
      <div className="shrink-0 w-full px-6 pb-4 pt-1 flex flex-col items-center gap-1.5 select-none">
        <div className="w-44 h-[3px] bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#ff6a00] transition-[width] duration-75"
            style={{
              width: `${Math.round(
                progressRatio >= 0.995 && magazinePull > 0
                  ? 100
                  : Math.max(6, progressRatio * 100)
              )}%`,
            }}
          />
        </div>
        {progressRatio >= 0.995 && (
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff6a00] font-semibold">
            Keep scrolling for Magazine ↗
          </span>
        )}
      </div>
    </div>
  );
}
