import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Smoothly reveals `[data-reveal]` elements (and staggers `[data-reveal-group]` children)
 * on scroll using GPU-composited transform and opacity, respecting reduced motion.
 */
export function useScrollReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const singles = gsap.utils.toArray<HTMLElement>(
        "[data-reveal]",
        container
      );
      singles.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      const groups = gsap.utils.toArray<HTMLElement>(
        "[data-reveal-group]",
        container
      );
      groups.forEach((group) => {
        const items = Array.from(group.children) as HTMLElement[];
        if (items.length === 0) return;

        gsap.fromTo(
          items,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, [containerRef]);
}
