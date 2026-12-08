import { useEffect, useRef } from "react";

interface HeroPortraitRevealProps {
  baseSrc: string;
  suitSrc: string;
  alt: string;
}

const WAYPOINTS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 0.5, y: 0.14 }, // head
  { x: 0.78, y: 0.38 }, // right shoulder
  { x: 0.3, y: 0.48 }, // chest
  { x: 0.1, y: 0.45 }, // left arm
  { x: 0.88, y: 0.6 }, // right arm
];

const LOOP_DURATION_MS = 8000;
const SEGMENT_COUNT = WAYPOINTS.length;
const SEGMENT_MS = LOOP_DURATION_MS / SEGMENT_COUNT; // 1600ms per segment
const PAUSE_MS = 800; // pause ~0.8s at each waypoint, glide ~0.8s to next
const IDLE_DELAY_MS = 1500;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Stacked borderless portrait with a soft feathered radial Spider-Man suit reveal,
 * rAF-lerped custom dot & trailing ring, 8s idle loop, touch support, and reduced-motion fallback.
 */
export function HeroPortraitReveal({
  baseSrc,
  suitSrc,
  alt,
}: HeroPortraitRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const baseLayerRef = useRef<HTMLImageElement | null>(null);
  const suitLayerRef = useRef<HTMLImageElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const baseLayer = baseLayerRef.current;
    const suitLayer = suitLayerRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!container || !baseLayer || !suitLayer || !dot || !ring) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchDevice =
      window.matchMedia("(hover: none), (pointer: coarse)").matches ||
      navigator.maxTouchPoints > 0;

    const getFullRadius = () => (window.innerWidth >= 768 ? 170 : 110);

    // Static soft patch over the head when prefers-reduced-motion is enabled
    if (reducedMotion) {
      const r = getFullRadius();
      baseLayer.style.setProperty("--x", "50%");
      baseLayer.style.setProperty("--y", "14%");
      baseLayer.style.setProperty("--r", `${r}px`);
      suitLayer.style.setProperty("--x", "50%");
      suitLayer.style.setProperty("--y", "14%");
      suitLayer.style.setProperty("--r", `${r}px`);
      suitLayer.style.opacity = "1";
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      return;
    }

    const rectInit = container.getBoundingClientRect();
    let width = rectInit.width || 320;
    let height = rectInit.height || 294;

    // Physics state (no React state updates on pointer move)
    let targetX = width * WAYPOINTS[0].x;
    let targetY = height * WAYPOINTS[0].y;
    let patchX = targetX;
    let patchY = targetY;
    let dotX = targetX;
    let dotY = targetY;
    let ringX = targetX;
    let ringY = targetY;

    let currentRadius = 0;
    let currentOpacity = 0;

    let isHovering = false;
    let isTouching = false;
    let isIdle = isTouchDevice;
    let idleStartTime = performance.now();
    let idleTimerId: number | null = null;
    let rafId = 0;

    const updateBounds = () => {
      const r = container.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        width = r.width;
        height = r.height;
      }
    };

    const scheduleIdle = () => {
      if (idleTimerId !== null) window.clearTimeout(idleTimerId);
      idleTimerId = window.setTimeout(() => {
        if (!isHovering && !isTouching) {
          isIdle = true;
          idleStartTime = performance.now();
        }
      }, IDLE_DELAY_MS);
    };

    if (!isTouchDevice) {
      scheduleIdle();
    }

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      updateBounds();
      isHovering = true;
      isIdle = false;
      if (idleTimerId !== null) window.clearTimeout(idleTimerId);
      const r = container.getBoundingClientRect();
      targetX = e.clientX - r.left;
      targetY = e.clientY - r.top;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      isHovering = true;
      isIdle = false;
      const r = container.getBoundingClientRect();
      targetX = e.clientX - r.left;
      targetY = e.clientY - r.top;
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      isHovering = false;
      scheduleIdle();
    };

    const onTouchStart = (e: TouchEvent) => {
      updateBounds();
      isTouching = true;
      isIdle = false;
      if (idleTimerId !== null) window.clearTimeout(idleTimerId);
      const touch = e.touches[0];
      if (!touch) return;
      const r = container.getBoundingClientRect();
      targetX = Math.max(0, Math.min(width, touch.clientX - r.left));
      targetY = Math.max(0, Math.min(height, touch.clientY - r.top));
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const r = container.getBoundingClientRect();
      targetX = Math.max(0, Math.min(width, touch.clientX - r.left));
      targetY = Math.max(0, Math.min(height, touch.clientY - r.top));
    };

    const onTouchEnd = () => {
      isTouching = false;
      scheduleIdle();
    };

    container.addEventListener("pointerenter", onPointerEnter);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: true });
    container.addEventListener("touchend", onTouchEnd);
    window.addEventListener("resize", updateBounds);

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(32, now - lastTime);
      lastTime = now;
      const frameScale = dt / 16.667;

      // Idle 8s waypoint loop
      if (isIdle && !isHovering && !isTouching) {
        const elapsed = Math.max(0, now - idleStartTime) % LOOP_DURATION_MS;
        const segIdx = Math.floor(elapsed / SEGMENT_MS);
        const segElapsed = elapsed - segIdx * SEGMENT_MS;
        const from = WAYPOINTS[segIdx];
        const to = WAYPOINTS[(segIdx + 1) % SEGMENT_COUNT];

        if (segElapsed < PAUSE_MS) {
          targetX = width * from.x;
          targetY = height * from.y;
        } else {
          const moveT = (segElapsed - PAUSE_MS) / (SEGMENT_MS - PAUSE_MS);
          const eased = easeInOutCubic(Math.min(1, Math.max(0, moveT)));
          targetX = width * (from.x + (to.x - from.x) * eased);
          targetY = height * (from.y + (to.y - from.y) * eased);
        }
      }

      const active = isHovering || isTouching || isIdle;
      const fullR = getFullRadius();
      const targetR = active ? fullR : 0;
      const targetOp = active ? 1 : 0;

      // ~350ms ease-out for radius & opacity appear/disappear
      const rLerp = 1 - Math.pow(1 - 0.14, frameScale);
      currentRadius += (targetR - currentRadius) * rLerp;
      currentOpacity += (targetOp - currentOpacity) * rLerp;

      // Lerped positions: dot leads (0.38), patch follows (0.12), ring trails (0.08)
      const dotLerp = 1 - Math.pow(1 - 0.38, frameScale);
      const patchLerp = 1 - Math.pow(1 - 0.12, frameScale);
      const ringLerp = 1 - Math.pow(1 - 0.08, frameScale);

      dotX += (targetX - dotX) * dotLerp;
      dotY += (targetY - dotY) * dotLerp;
      patchX += (targetX - patchX) * patchLerp;
      patchY += (targetY - patchY) * patchLerp;
      ringX += (targetX - ringX) * ringLerp;
      ringY += (targetY - ringY) * ringLerp;

      // Apply CSS variables & transforms directly (zero layout thrash)
      const xVal = `${patchX.toFixed(1)}px`;
      const yVal = `${patchY.toFixed(1)}px`;
      const rVal = `${Math.max(0, currentRadius).toFixed(1)}px`;

      baseLayer.style.setProperty("--x", xVal);
      baseLayer.style.setProperty("--y", yVal);
      baseLayer.style.setProperty("--r", rVal);

      suitLayer.style.setProperty("--x", xVal);
      suitLayer.style.setProperty("--y", yVal);
      suitLayer.style.setProperty("--r", rVal);
      suitLayer.style.opacity = currentOpacity.toFixed(3);

      const indicatorOpacity = active ? currentOpacity : 0;
      dot.style.transform = `translate3d(${(dotX - 4).toFixed(1)}px, ${(dotY - 4).toFixed(1)}px, 0)`;
      dot.style.opacity = indicatorOpacity.toFixed(3);

      ring.style.transform = `translate3d(${(ringX - 14).toFixed(1)}px, ${(ringY - 14).toFixed(1)}px, 0)`;
      ring.style.opacity = (indicatorOpacity * 0.45).toFixed(3);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (idleTimerId !== null) window.clearTimeout(idleTimerId);
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", updateBounds);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[720/662] w-[320px] sm:w-[400px] lg:w-[450px] cursor-none select-none overflow-hidden"
    >
      {/* Layer 1: Base Portrait (fades out inside spotlight so ears/hair don't show behind mask) */}
      <img
        ref={baseLayerRef}
        src={baseSrc}
        alt={alt}
        draggable={false}
        style={{
          maskImage:
            "radial-gradient(circle var(--r, 0px) at var(--x, 50%) var(--y, 14%), transparent 0%, transparent 45%, black 95%)",
          WebkitMaskImage:
            "radial-gradient(circle var(--r, 0px) at var(--x, 50%) var(--y, 14%), transparent 0%, transparent 45%, black 95%)",
        }}
        className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_0_8px_rgba(0,0,0,0.95)]"
      />

      {/* Layer 2: Same-Canvas Spider-Man Suit revealed via CSS radial mask */}
      <img
        ref={suitLayerRef}
        src={suitSrc}
        alt=""
        aria-hidden="true"
        draggable={false}
        style={{
          opacity: 0,
          maskImage:
            "radial-gradient(circle var(--r, 0px) at var(--x, 50%) var(--y, 14%), black 0%, black 55%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle var(--r, 0px) at var(--x, 50%) var(--y, 14%), black 0%, black 55%, transparent 100%)",
        }}
        className="pointer-events-none absolute inset-0 z-20 h-full w-full object-contain object-bottom drop-shadow-[0_0_8px_rgba(0,0,0,0.95)]"
      />

      {/* Bottom fade into #030712 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-20 bg-gradient-to-t from-[#030712] to-transparent"
      />

      {/* Trailing 28px faint ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute left-0 top-0 z-40 h-7 w-7 rounded-full border border-white/70 will-change-transform"
      />

      {/* Leading 8px white dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute left-0 top-0 z-50 h-2 w-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] will-change-transform"
      />
    </div>
  );
}
