import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Deterministically splits a blog's HTML block elements across Left & Right booklet pages
 * so content fills both pages evenly without vertical scrolling.
 */
function splitHtmlIntoTwoPages(html) {
  const blocks =
    (html || "").match(/<(h3|p|ul|ol|blockquote)[^>]*>[\s\S]*?<\/\1>/gi) || [];
  if (blocks.length === 0) {
    return { leftHtml: html || "", rightHtml: "" };
  }

  // Group each <h3> with its immediately following paragraph so headings never orphan
  const units = [];
  for (let i = 0; i < blocks.length; i += 1) {
    const cur = blocks[i];
    if (/^<h3/i.test(cur) && i + 1 < blocks.length) {
      units.push(`${cur}${blocks[i + 1]}`);
      i += 1;
    } else {
      units.push(cur);
    }
  }

  if (units.length <= 1) {
    return { leftHtml: units[0] || "", rightHtml: "" };
  }

  const totalLen = units.reduce((acc, u) => acc + u.length, 0);
  const leftParts = [];
  const rightParts = [];
  let running = 0;

  units.forEach((unit, idx) => {
    const atHalf = running > totalLen * 0.42 && leftParts.length > 0;
    const forceRight = idx === units.length - 1 && rightParts.length === 0;
    if (atHalf || forceRight) {
      rightParts.push(unit);
    } else {
      leftParts.push(unit);
    }
    running += unit.length;
  });

  return {
    leftHtml: leftParts.join(""),
    rightHtml: rightParts.join(""),
  };
}

/**
 * 2-Page Open Blush-Pink Booklet inside Sky-Blue Pressboard Binder
 * matching the shared reference image:
 * - Sky-blue outer folder cover with chrome top clip, paperclip, index strip & side tabs
 * - Two-page open dusty-pink spread (#deb2be) split down the center crease
 * - Zero vertical scroll length; article sits evenly across Left & Right pages
 * - Right shift / ArrowRight / wheel right / right-page click triggers 3D Right Page flip -> Next Blog
 */
export function BlogBinderView({ blog, allBlogs = [], onSelectBlog, onBack }) {
  const [flipState, setFlipState] = useState(null); // { dir: 1 | -1, key: number }
  const wheelAccRef = useRef(0);
  const cooldownUntilRef = useRef(0);
  const resetWheelTimerRef = useRef(null);

  const currentIdx = Math.max(
    0,
    allBlogs.findIndex((b) => b.id === blog.id)
  );

  const prevBlog =
    allBlogs.length > 1
      ? allBlogs[(currentIdx - 1 + allBlogs.length) % allBlogs.length]
      : null;
  const nextBlog =
    allBlogs.length > 1 ? allBlogs[(currentIdx + 1) % allBlogs.length] : null;

  const { leftHtml, rightHtml } = useMemo(
    () => splitHtmlIntoTwoPages(blog.content),
    [blog.content]
  );

  const triggerFlipNext = () => {
    if (!nextBlog) return;
    setFlipState({ dir: 1, key: Date.now() });
    window.setTimeout(() => {
      onSelectBlog(nextBlog);
    }, 180);
  };

  const triggerFlipPrev = () => {
    if (!prevBlog) return;
    setFlipState({ dir: -1, key: Date.now() });
    window.setTimeout(() => {
      onSelectBlog(prevBlog);
    }, 180);
  };

  // Keyboard navigation: Right Shift / ArrowRight flips right page to Next blog; ArrowLeft -> Previous blog
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onBack();
      } else if (e.key === "ArrowRight" || e.code === "ShiftRight") {
        e.preventDefault();
        triggerFlipNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        triggerFlipPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (resetWheelTimerRef.current) clearTimeout(resetWheelTimerRef.current);
    };
  });

  // Horizontal scroll / swipe detection (vertical scroll disabled between blogs)
  const handleWheel = (e) => {
    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);
    if (absX <= absY || absX < 2) return;

    const now = performance.now();
    if (now < cooldownUntilRef.current) return;

    e.preventDefault();
    wheelAccRef.current += e.deltaX;

    if (resetWheelTimerRef.current) clearTimeout(resetWheelTimerRef.current);
    resetWheelTimerRef.current = window.setTimeout(() => {
      wheelAccRef.current = 0;
    }, 220);

    const WHEEL_THRESHOLD = 48;
    if (wheelAccRef.current >= WHEEL_THRESHOLD) {
      // Rightward scroll/shift flips right page & opens next blog
      wheelAccRef.current = 0;
      cooldownUntilRef.current = now + 480;
      triggerFlipNext();
    } else if (wheelAccRef.current <= -WHEEL_THRESHOLD) {
      // Leftward scroll/shift opens previous blog
      wheelAccRef.current = 0;
      cooldownUntilRef.current = now + 480;
      triggerFlipPrev();
    }
  };

  const leftPageNum = currentIdx * 2;
  const rightPageNum = currentIdx * 2 + 1;

  return (
    <div
      onWheel={handleWheel}
      className="min-h-screen bg-[#000000] text-white py-5 sm:py-8 px-4 sm:px-8 flex flex-col items-center justify-center overflow-x-clip"
    >
      {/* Top Minimal Controls */}
      <div className="max-w-5xl w-full mb-5 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-white/75 hover:text-[#ff6a00] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Blogs</span>
        </button>

        <div className="flex items-center gap-3 text-white/65">
          {prevBlog && (
            <button
              type="button"
              onClick={triggerFlipPrev}
              className="p-1.5 rounded-full border border-white/15 hover:border-white/50 hover:text-white transition-colors cursor-pointer"
              aria-label="Previous blog"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          )}
          <span>
            BLOG {String(currentIdx + 1).padStart(2, "0")} /{" "}
            {String(allBlogs.length).padStart(2, "0")}
          </span>
          {nextBlog && (
            <button
              type="button"
              onClick={triggerFlipNext}
              className="p-1.5 rounded-full border border-white/15 hover:border-white/50 hover:text-white transition-colors cursor-pointer"
              aria-label="Next blog (flip page)"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* =================================================================
          SKY-BLUE PRESSBOARD BINDER BACKING + 2-PAGE PINK BOOKLET SPREAD
         ================================================================= */}
      <div
        className="relative max-w-5xl w-full select-none"
        style={{ perspective: "1800px" }}
      >
        {/* Right-Edge Sky-Blue Folder Side Tabs */}
        <div
          aria-hidden="true"
          className="hidden md:flex flex-col justify-between pointer-events-none absolute -right-5 top-10 bottom-12 z-0"
        >
          <div className="bg-[#93bdd6] text-[#18222a] px-1.5 py-5 rounded-r-md font-sans text-[10px] font-bold tracking-wider border border-l-0 border-black/15 shadow-md">
            <span className="block [writing-mode:vertical-rl]">
              TCET ACM SIGAI
            </span>
          </div>
          <div className="bg-[#e5e2d7] text-[#18222a] px-1.5 py-4 rounded-r-md font-sans text-[10px] font-bold tracking-wider border border-l-0 border-black/15 shadow-md">
            <span className="block [writing-mode:vertical-rl]">
              {blog.category || "Blog"}
            </span>
          </div>
        </div>

        {/* Sky-Blue Folder Frame */}
        <div className="relative z-10 bg-[#96bfd7] rounded-xl p-2.5 sm:p-4 shadow-[0_28px_80px_rgba(0,0,0,0.85)] border border-white/25">
          {/* Top-Left Cream INDEX Underlay + Steel Paperclip */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -top-2 left-8 w-44 h-7 bg-[#ece8db] border border-black/15 rounded-t-sm px-3 pt-1 font-serif text-[11px] tracking-[0.18em] text-[#27272a]"
          >
            INDEX
          </div>
          <svg
            viewBox="0 0 36 28"
            className="hidden sm:block pointer-events-none absolute -top-3.5 left-12 z-30 w-8 h-7 text-[#9ea3ab] drop-shadow"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 8 24 C 2 14, 10 4, 18 10 C 26 4, 34 14, 28 24"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>

          {/* Top-Right Chrome Clipboard Clasp + Cream Bookmark Tab */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -top-7 right-16 z-0 w-16 h-12 bg-[#f3efd2] border border-black/15 shadow-sm"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 right-28 sm:right-40 z-30 w-24 h-7 bg-gradient-to-b from-[#e4e4e7] via-[#9ca3af] to-[#3f3f46] rounded-sm border border-black/40 shadow-md flex items-center justify-center"
          >
            <span className="w-12 h-2 bg-[#18181b]/70 rounded-full" />
          </div>

          {/* Inner Cream Folder Liner */}
          <div className="relative bg-[#ece8dc] rounded-lg p-1.5 sm:p-2 border border-black/15 shadow-inner">
            {/* OPEN 2-PAGE DUSTY-PINK BOOKLET SPREAD */}
            <motion.div
              drag="x"
              dragDirectionLock
              dragConstraints={{ left: -120, right: 120 }}
              dragElastic={0.22}
              dragSnapToOrigin
              onDragEnd={(_, info) => {
                // Swipe / shift right OR swipe left across spread flips right page cleanly
                if (info.offset.x > 65 || info.velocity.x > 260) {
                  triggerFlipNext();
                } else if (info.offset.x < -65 || info.velocity.x < -260) {
                  triggerFlipPrev();
                }
              }}
              className="relative bg-[#deb2be] text-[#1c1316] rounded-[4px] border border-black/20 shadow-md overflow-hidden cursor-grab active:cursor-grabbing"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Center Book Spine Shadow & Vertical Fold Crease */}
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 z-20"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.16) 49%, rgba(255,255,255,0.22) 51%, rgba(0,0,0,0) 100%)",
                }}
              />

              {/* Animated 3D Flipping Right Page Leaf */}
              <AnimatePresence>
                {flipState && (
                  <motion.div
                    key={flipState.key}
                    initial={{ rotateY: 0, opacity: 0.95 }}
                    animate={{
                      rotateY: flipState.dir > 0 ? -175 : 175,
                      opacity: 0,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin:
                        flipState.dir > 0 ? "left center" : "right center",
                      backfaceVisibility: "hidden",
                    }}
                    className={`pointer-events-none hidden md:block absolute top-0 bottom-0 w-1/2 z-30 shadow-2xl border border-black/20 ${
                      flipState.dir > 0
                        ? "right-0 bg-gradient-to-l from-[#d39fae] to-[#e4bec9]"
                        : "left-0 bg-gradient-to-r from-[#d39fae] to-[#e4bec9]"
                    }`}
                  />
                )}
              </AnimatePresence>

              {/* Spread Grid: LEFT PAGE + RIGHT PAGE */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={blog.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 md:grid-cols-2 min-h-[400px] sm:min-h-[445px]"
                >
                  {/* ================= LEFT PAGE ================= */}
                  <div className="relative p-5 sm:p-7 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-black/10">
                    <div>
                      {/* Title & Author Block */}
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#2a181e]/70 mb-2">
                        <span>{blog.category}</span>
                        <span>{blog.readTime}</span>
                      </div>

                      <h1
                        className="text-xl sm:text-2xl lg:text-[26px] font-bold leading-[1.15] tracking-tight text-[#1a0f13] mb-2"
                        style={{
                          fontFamily:
                            "'Instrument Serif', 'Playfair Display', Georgia, serif",
                        }}
                      >
                        {blog.title}
                      </h1>

                      <p className="font-mono text-[10.5px] text-[#2a181e]/75 pb-3 mb-4 border-b border-black/15">
                        {blog.author} · {blog.designation} · {blog.date}
                      </p>

                      {/* Left Half of Blog Article */}
                      <div
                        className="font-serif text-[13px] sm:text-[14px] leading-[1.55] text-[#1c1316]/90 [&_h3]:font-sans [&_h3]:text-xs [&_h3]:font-extrabold [&_h3]:uppercase [&_h3]:tracking-wider [&_h3]:text-[#11090c] [&_h3]:mt-3 [&_h3]:mb-1 [&_h3:first-child]:mt-0 [&_p]:mb-2.5"
                        dangerouslySetInnerHTML={{ __html: leftHtml }}
                      />
                    </div>

                    <div className="pt-3 flex items-center justify-between font-mono text-[10px] text-[#1c1316]/65">
                      <span>- {leftPageNum}</span>
                      {prevBlog && (
                        <button
                          type="button"
                          onClick={triggerFlipPrev}
                          className="uppercase tracking-wider hover:text-black cursor-pointer"
                        >
                          ← Prev
                        </button>
                      )}
                    </div>
                  </div>

                  {/* ================= RIGHT PAGE (Click / Shift Right Flips -> Next Blog) ================= */}
                  <div
                    onClick={triggerFlipNext}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        triggerFlipNext();
                      }
                    }}
                    title="Click or scroll/shift right to flip to next blog"
                    className="relative p-5 sm:p-7 md:p-8 flex flex-col justify-between cursor-pointer group hover:bg-black/[0.02] transition-colors outline-none"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#2a181e]/60 pb-2 mb-4 border-b border-black/15">
                        <span>@TCET.ACM.SIGAI</span>
                        <span className="group-hover:text-black transition-colors">
                          FLIP PAGE ↗
                        </span>
                      </div>

                      {/* Right Half of Blog Article */}
                      {rightHtml ? (
                        <div
                          className="font-serif text-[13px] sm:text-[14px] leading-[1.55] text-[#1c1316]/90 [&_h3]:font-sans [&_h3]:text-xs [&_h3]:font-extrabold [&_h3]:uppercase [&_h3]:tracking-wider [&_h3]:text-[#11090c] [&_h3]:mt-3 [&_h3]:mb-1 [&_h3:first-child]:mt-0 [&_p]:mb-2.5"
                          dangerouslySetInnerHTML={{ __html: rightHtml }}
                        />
                      ) : (
                        <p className="font-serif italic text-base text-[#1c1316]/80">
                          {blog.excerpt}
                        </p>
                      )}

                      {/* Topic Tags */}
                      {Array.isArray(blog.tags) && blog.tags.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-black/15 flex flex-wrap gap-1.5">
                          {blog.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[9.5px] uppercase tracking-wider px-2 py-0.5 border border-black/25 text-[#1c1316]/80"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 flex items-center justify-between font-mono text-[10px] text-[#1c1316]/65">
                      <span className="uppercase tracking-wider group-hover:text-black transition-colors">
                        Shift / Scroll Right: Next Blog →
                      </span>
                      <span>- {rightPageNum}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
