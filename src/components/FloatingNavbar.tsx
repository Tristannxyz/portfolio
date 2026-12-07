import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { navLinks } from "../data/content";

interface FloatingNavbarProps {
  onNavigate: (sectionId: string) => void;
}

/**
 * Centered floating pill navbar with a smooth sliding blue pill indicator
 * and a cute chibi Spider-Man mascot that leans and shoots a web when
 * swinging between tabs.
 */
export function FloatingNavbar({ onNavigate }: FloatingNavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("Home");
  const [isLightMode, setIsLightMode] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prevLeftRef = useRef<number | null>(null);
  const webTimeoutRef = useRef<number | null>(null);

  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 8,
    width: 72,
  });
  const [swingState, setSwingState] = useState<{
    shooting: boolean;
    dir: 1 | -1;
  }>({ shooting: false, dir: 1 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportMid = scrollY + window.innerHeight * 0.35;

      const portfolioGallery = document.getElementById("Portfolio-Gallery");
      if (portfolioGallery) {
        const lightStart = portfolioGallery.offsetTop - 80;
        setIsLightMode(scrollY >= lightStart);
      }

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

  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = buttonRefs.current[activeSection];
      if (!btn) return;
      const nextLeft = btn.offsetLeft;
      const nextWidth = btn.offsetWidth;

      if (
        prevLeftRef.current !== null &&
        Math.abs(nextLeft - prevLeftRef.current) > 4
      ) {
        const dir: 1 | -1 = nextLeft > prevLeftRef.current ? 1 : -1;
        setSwingState({ shooting: true, dir });
        if (webTimeoutRef.current) window.clearTimeout(webTimeoutRef.current);
        webTimeoutRef.current = window.setTimeout(() => {
          setSwingState((s) => ({ ...s, shooting: false }));
        }, 480);
      }

      prevLeftRef.current = nextLeft;
      setPillStyle({ left: nextLeft, width: nextWidth });
    };

    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [activeSection]);

  useEffect(() => {
    return () => {
      if (webTimeoutRef.current) window.clearTimeout(webTimeoutRef.current);
    };
  }, []);

  return (
    <header className="fixed top-3 md:top-5 left-0 right-0 z-[9999] flex justify-center px-3 pointer-events-none">
      <nav
        ref={navRef}
        aria-label="Primary Navigation"
        className={`pointer-events-auto relative flex items-center gap-1 sm:gap-1.5 rounded-full px-2 py-1.5 transition-colors duration-300 ${
          isLightMode
            ? "bg-white/80 text-zinc-900 shadow-[0_8px_30px_rgba(15,23,42,0.12)] ring-1 ring-zinc-900/10 backdrop-blur-md"
            : "bg-[#020617]/55 text-[#f0f0ff] shadow-[0_8px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/15 backdrop-blur-md"
        }`}
      >
        {/* Sliding Blue Active Pill + Web-Shooting Spider-Man */}
        <div
          aria-hidden="true"
          style={{
            transform: `translateX(${pillStyle.left}px)`,
            width: `${pillStyle.width}px`,
          }}
          className="pointer-events-none absolute left-0 top-1.5 bottom-1.5 rounded-full bg-[#2c67ed] shadow-[0_4px_18px_rgba(44,103,237,0.55)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        >
          {/* Cute Chibi Spider-Man perched on top-right of the sliding pill */}
          <div
            style={{
              transform: swingState.shooting
                ? `rotate(${swingState.dir * 18}deg) translateY(-2px) scale(1.08)`
                : "rotate(0deg) translateY(0px) scale(1)",
            }}
            className="absolute -top-6 right-0.5 transition-transform duration-300 ease-out"
          >
            {/* Web Strand shooting out during tab transitions */}
            {swingState.shooting && (
              <svg
                width="64"
                height="24"
                viewBox="0 0 64 24"
                fill="none"
                className={`pointer-events-none absolute top-2 ${
                  swingState.dir === 1
                    ? "left-4 origin-left"
                    : "right-4 origin-right -scale-x-100"
                }`}
              >
                <path
                  d="M0 10 Q28 2 58 14"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeDasharray="64"
                  className="animate-[pulse_0.35s_ease-in-out_infinite]"
                />
                {/* Little web splat at tip */}
                <circle cx="58" cy="14" r="3" fill="#FFFFFF" fillOpacity="0.9" />
                <path
                  d="M55 11L61 17M61 11L55 17"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            )}

            <div className="animate-ghost-float drop-shadow-[0_3px_8px_rgba(220,38,38,0.55)]">
              <svg
                width="26"
                height="28"
                viewBox="0 0 28 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Tiny blue suit shoulders */}
                <path
                  d="M7 25.5C7 22.5 9.2 21 14 21C18.8 21 21 22.5 21 25.5V27H7V25.5Z"
                  fill="#2563EB"
                  stroke="#09090B"
                  strokeWidth="1.3"
                />
                {/* Red chest stripe */}
                <path d="M11.5 21.3H16.5V27H11.5V21.3Z" fill="#DC2626" />
                {/* Extended web-shooting arm when transitioning */}
                {swingState.shooting && (
                  <path
                    d={
                      swingState.dir === 1
                        ? "M19 22.5L26 17.5"
                        : "M9 22.5L2 17.5"
                    }
                    stroke="#DC2626"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                )}
                {/* Chibi Spider-Man head */}
                <ellipse
                  cx="14"
                  cy="12.5"
                  rx="9.5"
                  ry="9"
                  fill="#EF4444"
                  stroke="#09090B"
                  strokeWidth="1.4"
                />
                {/* Subtle web lines on mask */}
                <path
                  d="M14 3.6V21.2M6 8.5L22 16.5M22 8.5L6 16.5"
                  stroke="#7F1D1D"
                  strokeOpacity="0.45"
                  strokeWidth="0.9"
                />
                <path
                  d="M8.2 7.2C10.5 8.8 17.5 8.8 19.8 7.2"
                  stroke="#7F1D1D"
                  strokeOpacity="0.45"
                  strokeWidth="0.9"
                  fill="none"
                />
                {/* Big cute white Spider-Man eyes */}
                <path
                  d="M6.8 11.2C8.4 9.8 11.4 10.8 12.2 13.6C10.2 15.2 7.2 14.3 6.8 11.2Z"
                  fill="#FFFFFF"
                  stroke="#09090B"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M21.2 11.2C19.6 9.8 16.6 10.8 15.8 13.6C17.8 15.2 20.8 14.3 21.2 11.2Z"
                  fill="#FFFFFF"
                  stroke="#09090B"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {navLinks.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <button
              key={link.id}
              ref={(el) => {
                buttonRefs.current[link.id] = el;
              }}
              type="button"
              onClick={() => {
                setActiveSection(link.id);
                onNavigate(link.id);
              }}
              className={`relative z-10 rounded-full px-3.5 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c67ed] ${
                isActive
                  ? "text-white"
                  : isLightMode
                    ? "text-zinc-700 hover:text-zinc-950"
                    : "text-[#c0c0dc] hover:text-white"
              }`}
            >
              <span>{link.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
