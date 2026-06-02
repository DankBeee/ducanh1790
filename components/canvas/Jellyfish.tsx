"use client";
import { useEffect, useRef } from "react";
import { useTheme } from "@/hooks/useTheme";

interface JellyfishData {
  x: number;
  y: number;
  baseY: number;
  size: number;
  hue: number;
  phase: number;
  speed: number;
  drift: number;
}

export default function Jellyfish() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const jelliesRef = useRef<JellyfishData[]>([]);
  const animRef = useRef<number>(0);
  const scrollRef = useRef(0);
  const { isNight } = useTheme();

  useEffect(() => {
    const onScroll = () => { scrollRef.current = window.scrollY; };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initJellies();
    };

    const hues = [180, 200, 270, 300, 160, 240, 320];

    const initJellies = () => {
      const W = canvas.width;
      const H = canvas.height;
      jelliesRef.current = Array.from({ length: 7 }, (_, i) => ({
        x: (i / 7) * W * 1.1 + Math.random() * W * 0.1,
        y: H * (0.3 + Math.random() * 0.4),
        baseY: H * (0.3 + Math.random() * 0.4),
        size: 18 + Math.random() * 26,
        hue: hues[i],
        phase: Math.random() * Math.PI * 2,
        speed: 0.006 + Math.random() * 0.005,
        drift: (Math.random() - 0.5) * 0.3,
      }));
    };

    const drawJellyfish = (
      ctx: CanvasRenderingContext2D,
      j: JellyfishData,
      t: number,
      scrollSpeed: number,
      isNight: boolean
    ) => {
      const { x, y, size, hue, phase } = j;
      const pulse = Math.sin(t * 1.2 + phase) * 0.15 + 1;
      const alpha = isNight ? 0.7 : 0.5;
      const sat = isNight ? "100%" : "80%";

      ctx.save();
      ctx.translate(x, y);

      // Bell
      const bellGrad = ctx.createRadialGradient(0, -size * 0.3, 0, 0, 0, size);
      bellGrad.addColorStop(0, `hsla(${hue},${sat},80%,${alpha * 0.5})`);
      bellGrad.addColorStop(0.6, `hsla(${hue},${sat},60%,${alpha * 0.25})`);
      bellGrad.addColorStop(1, `hsla(${hue},${sat},40%,0)`);

      ctx.shadowColor = `hsl(${hue},${sat},70%)`;
      ctx.shadowBlur = 20;
      ctx.fillStyle = bellGrad;

      ctx.beginPath();
      ctx.arc(0, 0, size * pulse, Math.PI, 0, false);
      ctx.bezierCurveTo(size * pulse, size * 0.3, -size * pulse, size * 0.3, -size * pulse, 0);
      ctx.closePath();
      ctx.fill();

      // Bell outline
      ctx.strokeStyle = `hsla(${hue},100%,80%,${alpha * 0.6})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Tentacles
      const numTentacles = 8;
      for (let k = 0; k < numTentacles; k++) {
        const tx = (-size * pulse * 0.8) + (k / (numTentacles - 1)) * size * pulse * 1.6;
        const tenLen = size * (0.8 + Math.random() * 0.3);
        const wave = Math.sin(t * 2 + k + scrollSpeed * 0.05 + phase) * size * 0.3;

        ctx.beginPath();
        ctx.moveTo(tx, size * 0.1 * pulse);
        ctx.bezierCurveTo(
          tx + wave * 0.3, size * 0.4,
          tx + wave * 0.7, size * 0.7,
          tx + wave, size * 0.1 + tenLen
        );
        ctx.strokeStyle = `hsla(${hue},100%,75%,${alpha * 0.4})`;
        ctx.lineWidth = 1;
        ctx.shadowBlur = 8;
        ctx.stroke();
      }

      ctx.restore();
    };

    let lastScroll = 0;
    const draw = (timestamp: number) => {
      const W = canvas.width;
      const H = canvas.height;
      const t = timestamp * 0.001;
      const currentScroll = scrollRef.current;
      const scrollSpeed = currentScroll - lastScroll;
      lastScroll = currentScroll;

      ctx.clearRect(0, 0, W, H);

      for (const j of jelliesRef.current) {
        // Float up/down based on time and scroll reaction
        const floatY = Math.sin(t * j.speed * 5 + j.phase) * 18;
        const scrollReaction = scrollSpeed * 0.3;
        j.y = j.baseY + floatY + scrollReaction;
        j.x += j.drift * 0.5;

        // Wrap horizontally
        if (j.x > W + j.size * 2) j.x = -j.size;
        if (j.x < -j.size * 2) j.x = W + j.size;

        drawJellyfish(ctx, j, t, scrollSpeed, isNight);
      }

      animRef.current = requestAnimationFrame(draw);
    };

    resize();
    animRef.current = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [isNight]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-15 pointer-events-none"
      aria-hidden="true"
      style={{ zIndex: 15 }}
    />
  );
}
