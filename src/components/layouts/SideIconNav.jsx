import { Link, useLocation } from "react-router-dom";
import {
  BookOpen,
  Calendar,
  Compass,
  Cpu,
  FileText,
  Home,
  Users,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", to: "/", icon: Home },
  { label: "Chapters", to: "/#chapters", icon: Compass },
  { label: "Events", to: "/events", icon: Calendar },
  { label: "Blogs", to: "/blogs", icon: FileText },
  { label: "Magazine", to: "/publications", icon: BookOpen },
  { label: "Team", to: "/team", icon: Users },
  { label: "ACM Bytes", to: "/acm-bytes", icon: Cpu },
];

/**
 * Global compact icon navigation:
 * - Desktop (md+): slim fixed vertical sidebar on the left edge, vertically centered
 * - Mobile (<md): compact fixed bottom bar
 */
export function SideIconNav() {
  const location = useLocation();

  return (
    <nav
      aria-label="Primary icon navigation"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 md:bottom-auto md:left-4 md:top-1/2 md:-translate-y-1/2 md:translate-x-0 z-40 max-w-[calc(100vw-1.5rem)]"
    >
      <div className="flex flex-row md:flex-col items-center gap-1 md:gap-1.5 p-1.5 rounded-2xl bg-[#18181b]/90 backdrop-blur-md border border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.65)] overflow-x-auto md:overflow-visible">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.to === "/#chapters"
              ? location.pathname === "/" && location.hash === "#chapters"
              : item.to === "/"
              ? location.pathname === "/" && location.hash !== "#chapters"
              : location.pathname === item.to ||
                location.pathname.startsWith(`${item.to}/`);

          return (
            <Link
              key={item.to}
              to={item.to}
              aria-label={item.label}
              title={item.label}
              aria-current={isActive ? "page" : undefined}
              onClick={() => {
                if (item.to === "/") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else if (item.to === "/#chapters") {
                  document
                    .getElementById("chapters")
                    ?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className={`group relative w-9 h-9 md:w-10 md:h-10 shrink-0 flex items-center justify-center rounded-xl border transition-all duration-200 ${
                isActive
                  ? "bg-[#ff6a00]/15 border-[#ff6a00]/60 text-[#ff6a00]"
                  : "border-transparent text-white/65 hover:text-white hover:bg-white/10 hover:border-white/15"
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span
                role="tooltip"
                className="hidden md:block pointer-events-none absolute left-full ml-3 px-2.5 py-1 rounded-lg bg-[#18181b] border border-white/15 font-mono text-[11px] uppercase tracking-wider text-white whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg"
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
