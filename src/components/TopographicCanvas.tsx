import { useEffect, useRef } from "react";

interface TopographicCanvasProps {
  mode: "dark" | "light";
  className?: string;
}

/**
 * Procedural topographic contour-line background rendered on an HTML5 canvas.
 * Gently animates over time and reacts subtly to scroll position.
 */
export function TopographicCanvas({
  mode,
  className = "",
}: TopographicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      time += 0.004;
      const scrollFactor = window.scrollY * 0.0005;

      ctx.clearRect(0, 0, width, height);

      const lineCount = 16;
      const stepX = Math.max(24, Math.floor(width / 36));

      for (let i = 0; i < lineCount; i++) {
        const progress = i / (lineCount - 1);
        const baseY = height * (0.08 + progress * 0.84);

        ctx.beginPath();
        for (let x = -stepX; x <= width + stepX; x += stepX) {
          const wave1 = Math.sin(x * 0.0035 + i * 0.55 + time + scrollFactor) * 34;
          const wave2 = Math.cos(x * 0.007 - i * 0.35 + time * 0.7) * 18;
          const wave3 = Math.sin(x * 0.0018 + time * 0.4 + i) * 26;
          const y = baseY + wave1 + wave2 + wave3;

          if (x === -stepX) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        if (mode === "dark") {
          const alpha = 0.05 + (i % 3) * 0.025;
          ctx.strokeStyle =
            i % 4 === 0
              ? `rgba(44, 103, 237, ${alpha + 0.06})`
              : `rgba(192, 192, 220, ${alpha})`;
        } else {
          const alpha = 0.06 + (i % 3) * 0.02;
          ctx.strokeStyle =
            i % 5 === 0
              ? `rgba(44, 103, 237, ${alpha + 0.05})`
              : `rgba(24, 24, 27, ${alpha})`;
        }

        ctx.lineWidth = i % 4 === 0 ? 1.4 : 1;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
