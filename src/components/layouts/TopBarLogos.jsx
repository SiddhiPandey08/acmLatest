import sigaiLogo from "../../assets/sigai-logo.webp";
import tcetLogo from "../../assets/tcetLogo.png";

/**
 * Shared top bar displaying the TCET ACM SIGAI and TCET logos,
 * extracted from the Home hero so all pages share identical branding.
 */
export function TopBarLogos({ className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-6 sm:gap-10 ${className}`.trim()}>
      <div className="flex items-center gap-2.5 bg-[#18181b] border border-white/20 text-white px-3 py-1.5 rounded-xl">
        <img
          src={sigaiLogo}
          alt="TCET ACM SIGAI Logo"
          width={32}
          height={32}
          decoding="async"
          fetchPriority="high"
          className="h-7 sm:h-8 w-auto object-contain"
        />
        <span className="font-mono text-[10px] sm:text-xs font-bold tracking-wider uppercase">
          TCET ACM SIGAI
        </span>
      </div>

      <span className="h-5 w-[1px] bg-white/25" />

      <div className="flex items-center gap-2.5 border border-white/25 bg-white/5 px-3.5 py-1.5 rounded-xl">
        <img
          src={tcetLogo}
          alt="TCET Emblem"
          width={32}
          height={32}
          decoding="async"
          fetchPriority="high"
          className="h-7 sm:h-8 w-auto object-contain rounded-md bg-white p-0.5"
        />
        <div className="text-left leading-tight">
          <span className="block font-sans font-extrabold text-xs sm:text-sm tracking-tight text-white">
            TCET
          </span>
          <span className="block font-mono text-[9px] tracking-[0.16em] text-white/60 uppercase">
            Mumbai
          </span>
        </div>
      </div>
    </div>
  );
}
