// src/hooks/useAutoHideNav.jsx
// Reusable hook that controls the auto‑hide / reveal behaviour of the global navbar.
// It returns { visible, show, hide, toggle, hoverRef, floatingBtnRef, FloatingButton }

import { useState, useEffect, useRef, useCallback } from "react";
import { useLocation } from "react-router-dom";

export default function useAutoHideNav() {
  const [visible, setVisible] = useState(false);
  const hideTimer = useRef(null);
  const lastScrollY = useRef(window.scrollY);
  const hoverRef = useRef(null);
  const floatingBtnRef = useRef(null);
  const location = useLocation();

  const clearTimer = () => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  const show = useCallback(() => {
    clearTimer();
    setVisible(true);
  }, []);

  const hide = useCallback(() => {
    clearTimer();
    setVisible(false);
  }, []);

  const toggle = useCallback(() => {
    setVisible((v) => !v);
  }, []);

  // ---------------------------------------------------------------------
  // Hover zone (12px at top of viewport)
  // ---------------------------------------------------------------------
  useEffect(() => {
    const zone = document.createElement("div");
    zone.style.position = "fixed";
    zone.style.top = "0";
    zone.style.left = "0";
    zone.style.right = "0";
    zone.style.height = "12px";
    zone.style.zIndex = "49"; // just under the navbar (which uses z‑50)
    zone.style.pointerEvents = "none";
    document.body.appendChild(zone);

    const onMouseMove = (e) => {
      if (e.clientY <= 12) show();
    };
    const onMouseLeave = () => {
      if (!hoverRef.current?.matches(":hover")) {
        hideTimer.current = setTimeout(hide, 1500);
      }
    };
    zone.addEventListener("mousemove", onMouseMove);
    zone.addEventListener("mouseleave", onMouseLeave);
    return () => {
      zone.removeEventListener("mousemove", onMouseMove);
      zone.removeEventListener("mouseleave", onMouseLeave);
      document.body.removeChild(zone);
    };
  }, [show, hide]);

  // ---------------------------------------------------------------------
  // Scroll direction handling
  // ---------------------------------------------------------------------
  useEffect(() => {
    const onScroll = () => {
      const cur = window.scrollY;
      if (cur < lastScrollY.current) {
        show(); // scrolling up
      } else if (cur > lastScrollY.current) {
        hide(); // scrolling down
      }
      lastScrollY.current = cur;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [show, hide]);

  // ---------------------------------------------------------------------
  // Keyboard focus handling (keep visible while focus is inside)
  // ---------------------------------------------------------------------
  useEffect(() => {
    const onFocusIn = (e) => {
      if (hoverRef.current?.contains(e.target)) show();
    };
    const onFocusOut = (e) => {
      if (!hoverRef.current?.contains(e.relatedTarget)) {
        hideTimer.current = setTimeout(hide, 1500);
      }
    };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, [show, hide]);

  // ---------------------------------------------------------------------
  // Close on route change
  // ---------------------------------------------------------------------
  useEffect(() => {
    hide();
  }, [location.pathname, hide]);

  // ---------------------------------------------------------------------
  // Floating button for mobile (exposed to the caller via ref)
  // ---------------------------------------------------------------------
  const FloatingButton = (
    <button
      ref={floatingBtnRef}
      aria-label="Toggle navigation bar"
      className="fixed top-2 right-2 z-50 px-2.5 py-1 border border-white/30 bg-black text-white uppercase hover:bg-[#ff6a00] hover:text-black transition-colors cursor-pointer"
    >
      MENU
    </button>
  );

  // Cleanup timer on unmount
  useEffect(() => () => clearTimer(), []);

  return {
    visible,
    show,
    hide,
    toggle,
    hoverRef,
    FloatingButton,
  };
}
