import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";

import Home from "./pages/Home";
import ScrollToTop from "./components/ScrollToTop.jsx";
import "./index.css";

const Navbar = lazy(() =>
  import("./components/layouts/Navbar").then((m) => ({ default: m.Navbar }))
);
const Footer = lazy(() => import("./components/layouts/Footer.jsx"));
const PeekingRobot = lazy(() =>
  import("./components/ui/PeekingRobot").then((m) => ({ default: m.PeekingRobot }))
);
const Preloader = lazy(() => import("./components/ui/Preloader"));

const Events = lazy(() => import("./pages/Events"));
const EventDetails = lazy(() => import("./pages/EventDetails.jsx"));
const Team = lazy(() => import("./pages/Team"));
const Blogs = lazy(() => import("./pages/Blogs"));
const Publications = lazy(() => import("./pages/Publications"));
const AcmBytes = lazy(() => import("./pages/AcmBytes.jsx"));

function RouteFallback() {
  return (
    <div className="min-h-screen w-full bg-[#000000] flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-white/25 border-t-[#ff6a00] rounded-full animate-spin" />
    </div>
  );
}

function AppContent() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-[#ff6a00] selection:text-black font-sans">
      <Suspense fallback={null}>
        <Navbar />
      </Suspense>
      <ScrollToTop />

      <main className="w-full">
        <Suspense fallback={<RouteFallback />}>
          <AnimatePresence mode="wait">
            {/* Pure opacity crossfade preserves position: sticky on child sections */}
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/events" element={<Events />} />
                <Route path="/events/:eventId" element={<EventDetails />} />
                <Route path="/team" element={<Team />} />
                <Route path="/blogs" element={<Blogs />} />
                <Route path="/publications" element={<Publications />} />
                <Route path="/acm-bytes" element={<AcmBytes />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>
    </div>
  );
}

function shouldShowPreloader() {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    return window.sessionStorage.getItem("sigai_preloaded") !== "1";
  } catch {
    return true;
  }
}

export default function App() {
  const [loading, setLoading] = useState(() => shouldShowPreloader());

  const handleComplete = () => {
    try {
      window.sessionStorage.setItem("sigai_preloaded", "1");
    } catch {
      // ignore storage failure
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!loading) return undefined;
    const hardCap = window.setTimeout(handleComplete, 1600);
    return () => window.clearTimeout(hardCap);
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        {loading && (
          <Suspense fallback={null}>
            <Preloader onComplete={handleComplete} />
          </Suspense>
        )}
        <AppContent />
      </Router>
    </MotionConfig>
  );
}
