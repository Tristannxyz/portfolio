import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TopographicCanvas } from "./TopographicCanvas";

gsap.registerPlugin(ScrollTrigger);

/**
 * Sticky oversized "PORTFOLIO" section that scales up on scroll and
 * transitions the page atmosphere from Dark Mode (#030712) to Light Mode (#ffffff).
 */
export function PortfolioTransition() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLHeadingElement | null>(null);
  const lightOverlayRef = useRef<HTMLDivElement | null>(null);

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

      tl.fromTo(
        textRef.current,
        { scale: 0.72, opacity: 0.35 },
        { scale: 1.55, opacity: 1, ease: "power2.inOut" },
        0
      ).fromTo(
        lightOverlayRef.current,
        { opacity: 0 },
        { opacity: 1, ease: "power2.in" },
        0.45
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="Portfolio"
      ref={sectionRef}
      className="relative h-[135vh] w-full bg-[#030712]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        <TopographicCanvas mode="dark" />

        <h2
          ref={textRef}
          className="relative z-10 select-none px-4 text-center text-5xl sm:text-7xl md:text-8xl lg:text-[120px] font-bold tracking-[0.08em] text-[#f0f0ff]"
        >
          PORTFOLIO
        </h2>

        {/* Light-mode inversion overlay */}
        <div
          ref={lightOverlayRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-white opacity-0"
        />
      </div>
    </section>
  );
}
