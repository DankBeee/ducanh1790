"use client";
import { useEffect, useRef } from "react";
import { useTheme } from "@/hooks/useTheme";
import { useMousePosition } from "@/hooks/useMousePosition";

interface Star {
  x: number; y: number;
  size: number; opacity: number;
  speed: number; twinkleOffset: number;
}

interface NebulaPatch {
  x: number; y: number;
  rx: number; ry: number;
  color: string; opacity: number;
}

export default function StarryBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isNight } = useTheme();
  const mouse = useMousePosition();
  const animRef = useRef<number>(0);
  const starsRef = useRef<Star[]>([]);
  const nebulaRef = useRef<NebulaPatch[]>([]);
  const nebulaCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const timeRef = useRef(0);

  const createNebulaTexture = () => {
    const offscreen = document.createElement("canvas");

    offscreen.width = 1600;
    offscreen.height = 900;

    const ctx = offscreen.getContext("2d")!;

    const colors = isNight
      ? [
        "rgba(124,58,237,",
        "rgba(0,229,255,",
        "rgba(0,255,136,"
      ]
      : [
        "rgba(56,189,248,",
        "rgba(167,139,250,",
        "rgba(52,211,153,"
      ];

    for (let i = 0; i < 3; i++) {
      const x = Math.random() * offscreen.width;
      const y = Math.random() * offscreen.height * 0.5;

      const radius =
        200 + Math.random() * 200;

      const grad =
        ctx.createRadialGradient(
          x,
          y,
          0,
          x,
          y,
          radius
        );

      const color =
        colors[i % colors.length];

      grad.addColorStop(
        0,
        `${color}0.08)`
      );

      grad.addColorStop(
        1,
        `${color}0)`
      );

      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.arc(
        x,
        y,
        radius,
        0,
        Math.PI * 2
      );

      ctx.fill();
    }

    nebulaCanvasRef.current =
      offscreen;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      initScene();
      createNebulaTexture();
    };

    const initScene = () => {
      const W = canvas.width;
      const H = canvas.height;
      const count = Math.min(280, Math.floor((W * H) / 6000));

      starsRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H * 0.8,
        size: Math.random() * 2 + 0.3,
        opacity: Math.random() * 0.7 + 0.3,
        speed: Math.random() * 0.08 + 0.01,
        twinkleOffset: Math.random() * Math.PI * 2,
      }));

      // Nebula patches
      const nightColors = [
        "rgba(124,58,237,", "rgba(0,229,255,", "rgba(0,100,200,",
        "rgba(80,0,180,", "rgba(0,255,136,",
      ];
      const dayColors = [
        "rgba(56,189,248,", "rgba(167,139,250,", "rgba(52,211,153,",
        "rgba(251,191,36,", "rgba(240,100,180,",
      ];
      const colors = isNight ? nightColors : dayColors;

      nebulaRef.current = Array.from({ length: 8 }, (_, i) => ({
        x: (i * 0.14 + 0.05) * W + Math.random() * W * 0.1,
        y: Math.random() * H * 0.6 + H * 0.05,
        rx: Math.random() * W * 0.18 + W * 0.08,
        ry: Math.random() * H * 0.12 + H * 0.05,
        color: colors[i % colors.length],
        opacity: Math.random() * 0.06 + 0.02,
      }));
    };

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      timeRef.current += 0.005;
      const t = timeRef.current;

      // Parallax offset from mouse
      const mx = (mouse.current.x / W - 0.5) * 20;
      const my = (mouse.current.y / H - 0.5) * 10;

      ctx.clearRect(0, 0, W, H);

      // Deep background gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      if (isNight) {
        bg.addColorStop(0, "#020818");
        bg.addColorStop(0.5, "#040e2e");
        bg.addColorStop(1, "#061540");
      } else {
        bg.addColorStop(0, "#0a1628");
        bg.addColorStop(0.5, "#0d2240");
        bg.addColorStop(1, "#102d54");
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // // ── NEBULA ──────────────────────────────────────────────
      // nebulaRef.current.forEach((n) => {
      //   const pulse = Math.sin(t * 0.3 + n.x) * 0.015;
      //   ctx.save();
      //   ctx.translate(n.x + mx * 0.5, n.y + my * 0.3);
      //   ctx.rotate(t * 0.02);
      //   const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, n.rx);
      //   grad.addColorStop(0, `${n.color}${n.opacity + pulse})`);
      //   grad.addColorStop(1, `${n.color}0)`);
      //   ctx.fillStyle = grad;
      //   ctx.scale(1, n.ry / n.rx);
      //   ctx.beginPath();
      //   ctx.arc(0, 0, n.rx, 0, Math.PI * 2);
      //   ctx.fill();
      //   ctx.restore();
      // });
      if (nebulaCanvasRef.current) {
        ctx.save();

        ctx.globalAlpha = 0.9;

        ctx.drawImage(
          nebulaCanvasRef.current,
          mx * 0.5,
          my * 0.3,
          W,
          H
        );

        ctx.restore();
      }

      // ── AURORA WAVES ─────────────────────────────────────────
      const auroraColors = isNight
        ? ["rgba(0,255,136,", "rgba(0,229,255,", "rgba(124,58,237,"]
        : ["rgba(52,211,153,", "rgba(56,189,248,", "rgba(167,139,250,"];

      for (let a = 0; a < 3; a++) {
        const yBase = H * (0.12 + a * 0.08);
        const col = auroraColors[a];
        ctx.save();
        ctx.globalAlpha = isNight ? 0.06 + Math.sin(t + a) * 0.02 : 0.04;
        ctx.beginPath();
        ctx.moveTo(-50 + mx, yBase);
        for (let x = -50; x <= W + 50; x += 30) {
          const y = yBase + Math.sin((x / W) * Math.PI * 3 + t + a * 1.2) * 30
            + Math.sin((x / W) * Math.PI * 6 + t * 0.7) * 12;
          ctx.lineTo(x + mx * 0.3, y + my * 0.2);
        }
        ctx.lineTo(W + 50, 0);
        ctx.lineTo(-50, 0);
        ctx.closePath();
        const aGrad = ctx.createLinearGradient(0, yBase - 40, 0, yBase + 60);
        aGrad.addColorStop(0, `${col}0)`);
        aGrad.addColorStop(0.5, `${col}0.8)`);
        aGrad.addColorStop(1, `${col}0)`);
        ctx.fillStyle = aGrad;
        ctx.fill();
        ctx.restore();
      }

      // ── STARS ────────────────────────────────────────────────
      const starOpacity = isNight ? 1 : 0.35;
      starsRef.current.forEach((s) => {
        const twinkle = Math.sin(t * 1.5 + s.twinkleOffset) * 0.3 + 0.7;
        ctx.save();
        ctx.globalAlpha = s.opacity * twinkle * starOpacity;
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = "#a0d8ef";
        ctx.shadowBlur = s.size * 3;
        ctx.beginPath();
        ctx.arc(s.x + mx * 0.15, s.y + my * 0.08, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // ── OCEAN SURFACE SHIMMER ─────────────────────────────────
      const surfaceY = H * 0.72;
      const shimmerGrad = ctx.createLinearGradient(0, surfaceY - 40, 0, surfaceY + 80);
      shimmerGrad.addColorStop(0, "rgba(0,229,255,0)");
      shimmerGrad.addColorStop(0.4, isNight ? "rgba(0,229,255,0.04)" : "rgba(56,189,248,0.03)");
      shimmerGrad.addColorStop(1, "rgba(0,0,60,0.3)");
      ctx.fillStyle = shimmerGrad;
      ctx.fillRect(0, surfaceY - 40, W, H - (surfaceY - 40));

      // Surface wave line
      ctx.save();
      ctx.globalAlpha = isNight ? 0.15 : 0.08;
      ctx.strokeStyle = isNight ? "#00e5ff" : "#38bdf8";
      ctx.lineWidth = 1;
      ctx.shadowColor = isNight ? "#00e5ff" : "#38bdf8";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 4) {
        const y = surfaceY + Math.sin((x / W) * Math.PI * 4 + t) * 6
          + Math.sin((x / W) * Math.PI * 8 + t * 1.3) * 3;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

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
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
