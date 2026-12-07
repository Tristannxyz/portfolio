import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { personalInfo } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

/**
 * 6-layer GSAP scroll-driven parallax Hero section matching the reference:
 * Sky & stars -> Mountain ridge -> Giant title reveal -> Center subject -> Foreground framing -> #030712 fade.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const skyRef = useRef<HTMLDivElement | null>(null);
  const mountainRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const subjectRef = useRef<HTMLDivElement | null>(null);
  const leftFoliageRef = useRef<HTMLDivElement | null>(null);
  const rightFoliageRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      tl.to(
        skyRef.current,
        { yPercent: 12, scale: 1.08, ease: "none" },
        0
      )
        .to(
          mountainRef.current,
          { yPercent: 18, scale: 1.12, ease: "none" },
          0
        )
        .fromTo(
          titleRef.current,
          { opacity: 0, scale: 0.92, y: 30 },
          { opacity: 1, scale: 1.04, y: -10, ease: "power2.out" },
          0
        )
        .to(
          subjectRef.current,
          { yPercent: 6, scale: 1.05, ease: "none" },
          0
        )
        .to(
          leftFoliageRef.current,
          { xPercent: -35, yPercent: 10, scale: 1.15, ease: "none" },
          0
        )
        .to(
          rightFoliageRef.current,
          { xPercent: 35, yPercent: 10, scale: 1.15, ease: "none" },
          0
        )
        .to(
          scrollHintRef.current,
          { opacity: 0, y: 16, ease: "none" },
          0
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="Home"
      ref={sectionRef}
      className="relative h-[130svh] md:h-[140vh] w-full bg-[#050510]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Layer 1 (z-0): Night / dusk sky with stars & horizon glow */}
        <div
          ref={skyRef}
          data-parallax-layer="1"
          className="absolute inset-0 z-0 bg-gradient-to-b from-[#050510] via-[#091233] to-[#172554]"
        >
          {/* Subtle starfield */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "radial-gradient(1.5px 1.5px at 15% 20%, #f0f0ff 100%, transparent), radial-gradient(1px 1px at 32% 12%, #c0c0dc 100%, transparent), radial-gradient(1.5px 1.5px at 54% 18%, #f0f0ff 100%, transparent), radial-gradient(1px 1px at 72% 10%, #3c84f6 100%, transparent), radial-gradient(1.5px 1.5px at 85% 24%, #f0f0ff 100%, transparent), radial-gradient(1px 1px at 24% 38%, #c0c0dc 100%, transparent), radial-gradient(1.2px 1.2px at 66% 32%, #f0f0ff 100%, transparent), radial-gradient(1px 1px at 90% 42%, #c0c0dc 100%, transparent)",
            }}
          />
          {/* Horizon sun/aurora glow */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[48%] h-[340px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2c67ed]/30 blur-[110px]"
          />
        </div>

        {/* Layer 2 (z-10): Mountain ridge */}
        <div
          ref={mountainRef}
          data-parallax-layer="2"
          className="absolute inset-x-0 bottom-0 z-10 h-[58vh] pointer-events-none"
        >
          <svg
            viewBox="0 0 1440 520"
            preserveAspectRatio="none"
            className="h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M0 360 L190 220 L340 290 L540 130 L730 250 L920 110 L1140 245 L1310 175 L1440 270 L1440 520 L0 520 Z"
              fill="#0b132b"
            />
            <path
              d="M0 410 L260 280 L470 350 L690 205 L890 315 L1110 220 L1300 310 L1440 255 L1440 520 L0 520 Z"
              fill="#070d1f"
            />
          </svg>
        </div>

        {/* Layer 3 (z-20): Giant Portfolio Title Reveal behind subject */}
        <div
          ref={titleRef}
          data-parallax-layer="3"
          className="pointer-events-none absolute inset-x-0 top-[24%] md:top-[20%] z-20 flex flex-col items-center justify-center px-4 text-center opacity-0"
        >
          <h1 className="max-w-5xl text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-bold tracking-tight leading-[0.95] text-[#f0f0ff] drop-shadow-[0_10px_40px_rgba(44,103,237,0.45)]">
            {personalInfo.heroTitle}
          </h1>
        </div>

        {/* Layer 4 (z-30): Center Subject Silhouette / Portrait */}
        <div
          ref={subjectRef}
          data-parallax-layer="4"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center"
        >
          {personalInfo.portraitUrl ? (
            <img
              src={personalInfo.portraitUrl}
              alt={personalInfo.name}
              className="h-[54vh] sm:h-[62vh] w-auto object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
            />
          ) : (
            <div className="relative flex flex-col items-center">
              {/* Atmospheric stylized developer silhouette */}
              <div className="relative h-[44vh] sm:h-[52vh] w-[260px] sm:w-[320px] flex items-end justify-center">
                <div
                  aria-hidden="true"
                  className="absolute bottom-12 h-56 w-56 rounded-full bg-[#2c67ed]/25 blur-[65px]"
                />
                <svg
                  viewBox="0 0 260 340"
                  className="h-full w-full drop-shadow-[0_18px_40px_rgba(0,0,0,0.85)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="silBody" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1e293b" />
                      <stop offset="100%" stopColor="#030712" />
                    </linearGradient>
                  </defs>
                  {/* Head */}
                  <circle cx="130" cy="78" r="36" fill="url(#silBody)" />
                  {/* Shoulders & hoodie */}
                  <path
                    d="M42 340 C42 215, 72 145, 130 145 C188 145, 218 215, 218 340 Z"
                    fill="url(#silBody)"
                  />
                  {/* Subtle blue collar accent */}
                  <path
                    d="M98 152 Q130 182 162 152"
                    stroke="#2c67ed"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute bottom-16 rounded-full border border-white/15 bg-[#050510]/80 px-4 py-1.5 backdrop-blur-md">
                  <span className="text-xs font-semibold tracking-wider text-[#f0f0ff]">
                    {personalInfo.name}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Layer 5 (z-40): Foreground framing foliage that parts on scroll */}
        <div
          ref={leftFoliageRef}
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 bottom-0 z-40 h-[42vh] w-[38vw] max-w-[360px]"
        >
          <svg viewBox="0 0 320 400" preserveAspectRatio="none" className="h-full w-full">
            <path
              d="M0 400 L0 60 C65 95, 95 160, 140 220 C175 265, 220 315, 270 400 Z"
              fill="#030712"
            />
          </svg>
        </div>
        <div
          ref={rightFoliageRef}
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 bottom-0 z-40 h-[42vh] w-[38vw] max-w-[360px]"
        >
          <svg viewBox="0 0 320 400" preserveAspectRatio="none" className="h-full w-full">
            <path
              d="M320 400 L320 60 C255 95, 225 160, 180 220 C145 265, 100 315, 50 400 Z"
              fill="#030712"
            />
          </svg>
        </div>

        {/* Bottom fade into #030712 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[35] h-40 bg-gradient-to-t from-[#030712] via-[#030712]/70 to-transparent"
        />

        {/* Initial Scroll Indicator */}
        <div
          ref={scrollHintRef}
          className="pointer-events-none absolute bottom-8 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#c0c0dc]"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.25em]">
            Scroll to explore
          </span>
          <ChevronDown className="h-4 w-4 animate-bounce text-[#3c84f6]" />
        </div>
      </div>
    </section>
  );
}
