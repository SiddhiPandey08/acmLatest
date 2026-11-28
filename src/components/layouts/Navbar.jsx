import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const NAV_CHAPTERS = [
  { name: "Home", tag: "PROLOGUE", path: "/" },
  { name: "Chapters", tag: "INDEX", path: "/#chapters" },
  { name: "Events", tag: "CHAPTER I", path: "/events" },
  { name: "Blogs", tag: "CHAPTER II", path: "/blogs" },
  { name: "Magazine", tag: "CHAPTER III", path: "/publications" },
  { name: "Team", tag: "CHAPTER IV", path: "/team" },
  { name: "ACM Bytes", tag: "CHAPTER V", path: "/acm-bytes" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Experimental Minimal Black & Grey Bracketed Top Bar */}
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          scrolled
            ? "bg-[#0a0a0c]/92 backdrop-blur-md border-b border-white/12"
            : "bg-[#000000]/85 backdrop-blur-sm border-b border-white/10"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-4 font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#e6e6e8]">
          {/* Left Bracket Brand */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-[#ff6a00] transition-colors shrink-0 font-semibold"
          >
            [TCET ACM SIGAI]
          </Link>

          {/* Center Inline Quick Navigation (Desktop) */}
          <div className="hidden md:flex items-center gap-5 lg:gap-7">
            {NAV_CHAPTERS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `relative flex items-center gap-1.5 transition-colors ${
                    isActive
                      ? "text-white font-bold"
                      : "text-white/55 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        isActive ? "bg-[#ff6a00]" : "bg-transparent"
                      }`}
                    />
                    <span>{item.name}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right Bracketed Interactive Chapter Index Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="px-2.5 py-1 rounded border border-white/35 text-white hover:border-[#ff6a00] hover:text-[#ff6a00] transition-colors cursor-pointer shrink-0"
            aria-expanded={menuOpen}
            aria-label="Toggle chapter navigation index"
          >
            {menuOpen ? "[CLOSE]" : "[CHAPTERS]"}
          </button>
        </nav>
      </header>

      {/* Fullscreen Experimental Editorial Index Overlay (Pinterest Reference Inspired) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#0a0a0c] text-[#e6e6e8] flex flex-col justify-between overflow-hidden"
          >
            {/* Top Utility Strip */}
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase border-b border-white/10">
              <span className="text-white/80">[TCET ACM SIGAI]</span>
              <span className="hidden sm:inline text-white/55">
                • NAVIGATION &nbsp;&nbsp; INDEX
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="px-2.5 py-1 rounded border border-[#ff6a00] text-[#ff6a00] hover:bg-[#ff6a00] hover:text-black transition-colors cursor-pointer"
              >
                [CLOSE]
              </button>
            </div>

            {/* Centered Editorial Serif Chapter List */}
            <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
              <ul className="flex flex-col items-center gap-3 sm:gap-4 text-center">
                {NAV_CHAPTERS.map((item, idx) => {
                  const isActive = location.pathname === item.path;
                  const hoverAccent =
                    idx % 3 === 0
                      ? "group-hover:text-[#ff6a00]"
                      : idx % 3 === 1
                      ? "group-hover:text-[#facc15]"
                      : "group-hover:text-[#ff70a6]";
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        onClick={() => setMenuOpen(false)}
                        className="group inline-flex items-baseline gap-2.5 sm:gap-3.5 transition-transform duration-200 hover:translate-x-1.5"
                      >
                        <span
                          className={`text-3xl sm:text-5xl md:text-[54px] leading-none tracking-tight transition-colors ${
                            isActive
                              ? "text-[#ff6a00]"
                              : `text-[#e6e6e8] ${hoverAccent}`
                          }`}
                          style={{
                            fontFamily: "'Instrument Serif', 'Playfair Display', Georgia, serif",
                          }}
                        >
                          {item.name}
                        </span>
                        <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-white/45 group-hover:text-white/80">
                          {item.tag}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Bottom Ultra-Bold Display Wordmark */}
            <div className="w-full overflow-hidden select-none pointer-events-none px-2 -mb-3 sm:-mb-5">
              <div className="w-full text-center font-sans font-black uppercase text-[#e6e6e8]/15 tracking-[-0.06em] leading-[0.8] text-[18vw] sm:text-[15vw] md:text-[13vw]">
                CHAPTERS
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
