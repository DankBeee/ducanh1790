"use client";
import { useEffect, useRef } from "react";
import { useTheme } from "@/hooks/useTheme";

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  life: number;
  hue: number;
  size: number;
}

const MAX_TRAIL = 22;

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const animRef = useRef<number>(0);
  const mouseRef = useRef({ x: -999, y: -999 });
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const { isNight } = useTheme();

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top = e.clientY + "px";
      }
      if (ringRef.current) {
        ringRef.current.style.left = e.clientX + "px";
        ringRef.current.style.top = e.clientY + "px";
      }
    };
    const onEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a,button,[role=button]")) {
        dotRef.current?.classList.add("scale-150");
        ringRef.current?.classList.add("opacity-100", "scale-110");
      }
    };
    const onLeave = () => {
      dotRef.current?.classList.remove("scale-150");
      ringRef.current?.classList.remove("opacity-100", "scale-110");
    };
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let hueShift = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const draw = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      hueShift = (hueShift + 1) % 360;

      // Spawn particles
      if (mx > 0 && particles.current.length < MAX_TRAIL) {
        particles.current.push({
          x: mx + (Math.random() - 0.5) * 4,
          y: my + (Math.random() - 0.5) * 4,
          vx: (Math.random() - 0.5) * 0.8,
          vy: -Math.random() * 0.6 - 0.2,
          life: 1,
          hue: (hueShift + Math.random() * 30) % 360,
          size: Math.random() * 2.5 + 1,
        });
      }

      // Update & draw
      particles.current = particles.current.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.04;
        p.vy -= 0.01;
        if (p.life <= 0) return false;

        const alpha = p.life * (isNight ? 0.7 : 0.5);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = `hsl(${p.hue},100%,75%)`;
        ctx.shadowColor = `hsl(${p.hue},100%,75%)`;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return true;
      });

      animRef.current = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [isNight]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 9997 }}
        aria-hidden="true"
      />
      <div ref={dotRef} className="cursor-dot" style={{ zIndex: 9999 }} />
      <div ref={ringRef} className="cursor-ring" style={{ zIndex: 9998 }} />
    </>
  );
}
