import { useEffect, useState } from "react";
import { navLinks } from "../data/content";

interface FloatingNavbarProps {
  onNavigate: (sectionId: string) => void;
}

/**
 * Centered single-row floating pill navbar with an animated ghost mascot
 * on the active link, adapting glassmorphism between dark and light sections.
 */
export function FloatingNavbar({ onNavigate }: FloatingNavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("Home");
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportMid = scrollY + window.innerHeight * 0.35;

      // Determine whether navbar is over light-mode sections
      const portfolioGallery = document.getElementById("Portfolio-Gallery");
      if (portfolioGallery) {
        const lightStart = portfolioGallery.offsetTop - 80;
        setIsLightMode(scrollY >= lightStart);
      }

      // Determine active section
      const orderedIds = ["Contact", "Portfolio-Gallery", "About", "Home"];
      for (const id of orderedIds) {
        const el = document.getElementById(id);
        if (el && viewportMid >= el.offsetTop) {
          setActiveSection(id);
          return;
        }
      }
      setActiveSection("Home");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-3 md:top-5 left-0 right-0 z-[9999] flex justify-center px-3 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto relative flex items-center gap-1 sm:gap-1.5 rounded-full px-2 py-1.5 transition-all duration-300 ${
          isLightMode
            ? "bg-white/75 text-zinc-900 shadow-[0_8px_30px_rgba(15,23,42,0.12)] ring-1 ring-zinc-900/10 backdrop-blur-md"
            : "bg-[#020617]/40 text-[#f0f0ff] shadow-[0_8px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/15 backdrop-blur-md"
        }`}
      >
        {navLinks.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => {
                setActiveSection(link.id);
                onNavigate(link.id);
              }}
              className={`relative rounded-full px-3.5 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c67ed] ${
                isActive
                  ? "bg-[#2c67ed] text-white shadow-[0_4px_14px_rgba(44,103,237,0.45)]"
                  : isLightMode
                    ? "text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100/80"
                    : "text-[#c0c0dc] hover:text-white hover:bg-white/10"
              }`}
            >
              {/* Cute Ghost Mascot sitting above active pill */}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="animate-ghost-float pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 drop-shadow-[0_2px_6px_rgba(44,103,237,0.5)]"
                >
                  <svg
                    width="20"
                    height="22"
                    viewBox="0 0 24 26"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 2C6.477 2 2 6.477 2 12v10.5c0 .7.8 1.1 1.35.65L6 21l3 2.2c.4.3.95.3 1.35 0L12 21.8l1.65 1.4c.4.3.95.3 1.35 0L18 21l2.65 2.15c.55.45 1.35.05 1.35-.65V12c0-5.523-4.477-10-10-10Z"
                      fill="#f0f0ff"
                      stroke="#2c67ed"
                      strokeWidth="1.5"
                    />
                    <circle cx="9" cy="11.5" r="1.5" fill="#050510" />
                    <circle cx="15" cy="11.5" r="1.5" fill="#050510" />
                    <ellipse
                      cx="12"
                      cy="14.5"
                      rx="1.6"
                      ry="1"
                      fill="#ec4899"
                      fillOpacity="0.65"
                    />
                  </svg>
                </span>
              )}
              <span>{link.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
