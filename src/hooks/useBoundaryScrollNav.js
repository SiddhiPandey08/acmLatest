import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Shared boundary scroll navigation hook for seamless Up/Down page transitions.
 * Guards against leftover wheel momentum on mount and immediately upon reaching edges.
 */
export function useBoundaryScrollNav({
  prevTo = null,
  prevState = { scrollToBottom: true, transitionDir: "up" },
  nextTo = null,
  nextState = { transitionDir: "down" },
  disabled = false,
} = {}) {
  const navigate = useNavigate();
  const [topPull, setTopPull] = useState(0);
  const [bottomPull, setBottomPull] = useState(0);

  useEffect(() => {
    if (disabled || (!prevTo && !nextTo)) {
      return undefined;
    }

    let upAcc = 0;
    let downAcc = 0;
    let navigating = false;
    let decayTimer = null;
    let touchStartY = null;

    const mountTime = performance.now();
    let arrivedAtEdgeTime = 0;
    let lastEdgeState = "middle";

    // Low threshold & short guard so one intentional edge scroll switches smoothly
    const THRESHOLD = 36;

    const resetAcc = () => {
      upAcc = 0;
      downAcc = 0;
      setTopPull(0);
      setBottomPull(0);
    };

    const scheduleDecay = () => {
      if (decayTimer) clearTimeout(decayTimer);
      decayTimer = setTimeout(() => {
        if (!navigating) resetAcc();
      }, 360);
    };

    const handleBoundaryPull = (deltaY) => {
      if (navigating || !deltaY) return;
      const now = performance.now();
      if (now - mountTime < 180) return;

      const scrollTop = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const atTop = scrollTop <= 4;
      const atBottom = maxScroll === 0 || scrollTop >= maxScroll - 6;

      const currentEdge =
        atTop && deltaY < 0
          ? "top"
          : atBottom && deltaY > 0
          ? "bottom"
          : "middle";

      if (currentEdge !== lastEdgeState) {
        lastEdgeState = currentEdge;
        arrivedAtEdgeTime = now;
        resetAcc();
        return;
      }

      if (now - arrivedAtEdgeTime < 90) return;

      if (prevTo && atTop && deltaY < 0) {
        downAcc = 0;
        setBottomPull(0);
        upAcc = Math.min(THRESHOLD, upAcc + Math.abs(deltaY));
        setTopPull(upAcc / THRESHOLD);
        scheduleDecay();

        if (upAcc >= THRESHOLD) {
          navigating = true;
          navigate(prevTo, { state: prevState });
        }
      } else if (nextTo && atBottom && deltaY > 0) {
        upAcc = 0;
        setTopPull(0);
        downAcc = Math.min(THRESHOLD, downAcc + deltaY);
        setBottomPull(downAcc / THRESHOLD);
        scheduleDecay();

        if (downAcc >= THRESHOLD) {
          navigating = true;
          navigate(nextTo, { state: nextState });
        }
      } else {
        resetAcc();
      }
    };

    const onWheel = (e) => {
      handleBoundaryPull(e.deltaY);
    };

    const onTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (touchStartY === null) return;
      const dy = touchStartY - e.touches[0].clientY;
      touchStartY = e.touches[0].clientY;
      handleBoundaryPull(dy * 1.45);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      if (decayTimer) clearTimeout(decayTimer);
    };
  }, [disabled, navigate, nextState, nextTo, prevState, prevTo]);

  return {
    topPull: disabled || !prevTo ? 0 : topPull,
    bottomPull: disabled || !nextTo ? 0 : bottomPull,
  };
}
