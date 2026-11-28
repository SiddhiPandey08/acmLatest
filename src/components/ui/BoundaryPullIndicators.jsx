/**
 * Edge progress bars and concise directional labels shown while pulling past top or bottom.
 */
export function BoundaryPullIndicators({
  topPull = 0,
  bottomPull = 0,
  prevLabel,
  nextLabel,
  accentColor = "#ff6a00",
}) {
  return (
    <>
      {prevLabel && (
        <div
          className="fixed top-0 inset-x-0 z-50 pointer-events-none transition-opacity duration-200"
          style={{ opacity: topPull > 0.04 ? 1 : 0 }}
        >
          <div
            className="h-1 transition-all duration-100"
            style={{
              width: `${Math.round(topPull * 100)}%`,
              backgroundColor: accentColor,
            }}
          />
          <div
            className="text-center pt-2 font-mono text-[10px] tracking-[0.22em] uppercase drop-shadow-sm"
            style={{ color: accentColor }}
          >
            ↑ {prevLabel}
          </div>
        </div>
      )}

      {nextLabel && (
        <div
          className="fixed bottom-0 inset-x-0 z-50 pointer-events-none transition-opacity duration-200"
          style={{ opacity: bottomPull > 0.04 ? 1 : 0 }}
        >
          <div
            className="text-center pb-2 font-mono text-[10px] tracking-[0.22em] uppercase drop-shadow-sm"
            style={{ color: accentColor }}
          >
            ↓ {nextLabel}
          </div>
          <div
            className="h-1 transition-all duration-100"
            style={{
              width: `${Math.round(bottomPull * 100)}%`,
              backgroundColor: accentColor,
            }}
          />
        </div>
      )}
    </>
  );
}
