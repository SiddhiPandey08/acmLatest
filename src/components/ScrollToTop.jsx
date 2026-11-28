// src/components/ScrollToTop.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash, state } = useLocation();

  useEffect(() => {
    let timer = null;

    if (hash) {
      const id = hash.replace("#", "");
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "auto", block: "start" });
          return;
        }
        window.scrollTo(0, 0);
      });
    } else if (state?.scrollToBottom) {
      const jumpBottom = () => {
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );
        window.scrollTo(0, maxScroll);
      };
      requestAnimationFrame(jumpBottom);
      timer = setTimeout(jumpBottom, 45);
    } else {
      window.scrollTo(0, 0);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [pathname, hash, state]);

  return null;
}
