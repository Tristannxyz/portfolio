import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TopographicCanvas } from "./TopographicCanvas";

gsap.registerPlugin(ScrollTrigger);

/**
 * Sticky oversized "PORTFOLIO" section that zooms directly into the letter "T"
 * on scroll until white fills the viewport, seamlessly transitioning from
 * Dark Mode (#030712) into the Light Mode (#ffffff) Portfolio Gallery.
 */
export function PortfolioTransition() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLHeadingElement | null>(null);
  const targetLetterRef = useRef<HTMLSpanElement | null>(null);
  const lightOverlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const textEl = textRef.current;
    const letterEl = targetLetterRef.current;
    const overlayEl = lightOverlayRef.current;
    if (!section || !textEl || !letterEl || !overlayEl) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      overlayEl.style.opacity = "0";
      return;
    }

    const updateOrigin = () => {
      if (textEl.offsetWidth <= 0 || textEl.offsetHeight <= 0) return;

      // Aim at the solid top-center junction of the "T" using unscaled layout offsets
      const originX = letterEl.offsetLeft + letterEl.offsetWidth * 0.5;
      const originY = letterEl.offsetTop + letterEl.offsetHeight * 0.32;
      textEl.style.transformOrigin = `${originX}px ${originY}px`;
    };

    updateOrigin();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
          onRefresh: updateOrigin,
        },
      });

      tl.fromTo(
        textEl,
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.16, ease: "power2.out", force3D: false },
        0
      )
        .to(
          textEl,
          { scale: 65, duration: 0.84, ease: "power3.in", force3D: false },
          0.16
        )
        .fromTo(
          overlayEl,
          { opacity: 0 },
          { opacity: 1, duration: 0.28, ease: "power2.inOut" },
          0.68
        );
    }, sectionRef);

    window.addEventListener("resize", updateOrigin);
    return () => {
      window.removeEventListener("resize", updateOrigin);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="Portfolio"
      ref={sectionRef}
      className="relative h-[185vh] w-full bg-[#030712]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        <TopographicCanvas mode="dark" />

        <h2
          ref={textRef}
          className="relative z-10 select-none whitespace-nowrap px-4 text-center text-[13.5vw] sm:text-[13vw] font-black leading-none tracking-[-0.02em] text-white will-change-transform"
        >
          POR<span ref={targetLetterRef}>T</span>FOLIO
        </h2>

        {/* Safety white fill at the end of the zoom */}
        <div
          ref={lightOverlayRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-white opacity-0"
        />
      </div>
    </section>
  );
}
