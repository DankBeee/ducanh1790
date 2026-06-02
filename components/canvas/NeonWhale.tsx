"use client";
import { useEffect, useRef } from "react";
import { useTheme } from "@/hooks/useTheme";

interface Whale {
  x: number;
  y: number;
  targetY: number;
  size: number;
  hue: number;
  progress: number; // 0 → 1 across screen
  speed: number;
  direction: number; // 1 = left→right, -1 = right→left
  particles: { x: number; y: number; vx: number; vy: number; life: number; hue: number }[];
  active: boolean;
}

export default function NeonWhale() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const whalesRef = useRef<Whale[]>([]);
  const lastSpawnRef = useRef<number>(0);
  const { isNight } = useTheme();

  const randomWhale = (W: number, H: number): Whale => {
    const dir = Math.random() > 0.5 ? 1 : -1;
    const hue = Math.random() * 60 + 180; // cyan-blue-purple range
    return {
      x: dir === 1 ? -W * 0.3 : W * 1.3,
      y: H * (0.2 + Math.random() * 0.45),
      targetY: H * (0.2 + Math.random() * 0.45),
      size: W * (0.12 + Math.random() * 0.08),
      hue,
      progress: 0,
      speed: 0.008 + Math.random() * 0.0005,
      direction: dir,
      particles: [],
      active: true,
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const drawWhaleBody = (
      ctx: CanvasRenderingContext2D,
      whale: Whale,
      W: number,
      alpha: number
    ) => {
      const { x, y, size, hue, direction } = whale;
      const bodyLen = size * 2.8;
      const bodyH = size * 0.55;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(direction, 1);
      ctx.globalAlpha = alpha;

      // Outer glow
      const glowGrad = ctx.createRadialGradient(0, 0, bodyLen * 0.2, 0, 0, bodyLen * 0.9);
      const col = isNight ? `hsl(${hue},100%,70%)` : `hsl(${hue},80%,65%)`;
      glowGrad.addColorStop(0, `hsla(${hue},100%,70%,0.06)`);
      glowGrad.addColorStop(1, `hsla(${hue},100%,70%,0)`);
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, bodyLen, bodyLen * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Body
      ctx.shadowColor = col;
      ctx.shadowBlur = 18;
      ctx.fillStyle = `hsla(${hue},100%,70%,0.12)`;
      ctx.strokeStyle = `hsla(${hue},100%,80%,0.7)`;
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.moveTo(-bodyLen, 0);
      ctx.bezierCurveTo(
        -bodyLen * 0.6, -bodyH * 1.1,
        bodyLen * 0.1, -bodyH,
        bodyLen * 0.7, -bodyH * 0.3
      );
      ctx.bezierCurveTo(bodyLen * 0.9, 0, bodyLen * 0.8, bodyH * 0.4, bodyLen * 0.4, bodyH * 0.6);
      ctx.bezierCurveTo(0, bodyH * 0.8, -bodyLen * 0.5, bodyH * 0.8, -bodyLen, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Tail
      ctx.beginPath();
      ctx.moveTo(-bodyLen, 0);
      ctx.bezierCurveTo(-bodyLen * 1.2, -bodyH * 0.8, -bodyLen * 1.5, -bodyH * 0.5, -bodyLen * 1.6, -bodyH * 1.3);
      ctx.moveTo(-bodyLen, 0);
      ctx.bezierCurveTo(-bodyLen * 1.2, bodyH * 0.8, -bodyLen * 1.5, bodyH * 0.5, -bodyLen * 1.6, bodyH * 1.3);
      ctx.stroke();

      // Dorsal fin
      ctx.beginPath();
      ctx.moveTo(bodyLen * 0.1, -bodyH * 0.7);
      ctx.bezierCurveTo(bodyLen * 0.2, -bodyH * 1.6, bodyLen * 0.4, -bodyH * 1.4, bodyLen * 0.5, -bodyH * 0.5);
      ctx.stroke();

      // Eye
      ctx.beginPath();
      ctx.arc(bodyLen * 0.55, -bodyH * 0.1, size * 0.04, 0, Math.PI * 2);
      ctx.fillStyle = `hsl(${hue},100%,95%)`;
      ctx.shadowBlur = 8;
      ctx.fill();

      // Inner glow lines (bioluminescence)
      ctx.globalAlpha = alpha * 0.25;
      ctx.strokeStyle = `hsla(${hue},100%,90%,0.5)`;
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 4; i++) {
        const lx = -bodyLen * 0.5 + i * bodyLen * 0.3;
        ctx.beginPath();
        ctx.moveTo(lx, -bodyH * 0.3);
        ctx.bezierCurveTo(lx + bodyLen * 0.05, 0, lx + bodyLen * 0.05, 0, lx, bodyH * 0.3);
        ctx.stroke();
      }

      ctx.restore();
    };

    const spawnParticles = (whale: Whale) => {
      for (let i = 0; i < 3; i++) {
        whale.particles.push({
          x: whale.x + (Math.random() - 0.5) * whale.size,
          y: whale.y + (Math.random() - 0.5) * whale.size * 0.5,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6 - 0.3,
          life: 1,
          hue: whale.hue + Math.random() * 40 - 20,
        });
      }
    };

    const spawnHerd = (W: number, H: number) => {
      const roll = Math.random();
      let count = 1;

      if (roll > 0.92) count = 2;
      if (roll > 0.985) count = 3;

      const baseDir = Math.random() > 0.5 ? 1 : -1;
      const baseY = H * (0.2 + Math.random() * 0.4);
      const baseHue = Math.random() * 60 + 180;

      for (let i = 0; i < count; i++) {
        const w = randomWhale(W, H);
        w.direction = baseDir;
        w.hue = (baseHue + i * 25) % 360;
        w.y = baseY + (i - count / 2) * H * 0.08;
        w.targetY = w.y;
        w.x = baseDir === 1
          ? -W * 0.3 - i * W * 0.12
          : W * 1.3 + i * W * 0.12;
        w.size = W * (0.1 + Math.random() * 0.06 - i * 0.01);
        whalesRef.current.push(w);
      }
    };

    const draw = (timestamp: number) => {
      const W = canvas.width;
      const H = canvas.height;

      ctx.clearRect(0, 0, W, H);

      // Spawn whales every 5-8 seconds
      const interval = 12000 + Math.random() * 10000;
      if (
        timestamp - lastSpawnRef.current > interval &&
        whalesRef.current.length === 0
      ) {
        lastSpawnRef.current = timestamp;
        spawnHerd(W, H);
      }

      // Update & draw whales
      whalesRef.current = whalesRef.current.filter((w) => w.active);

      for (const whale of whalesRef.current) {
        whale.progress = Math.min(whale.progress + whale.speed, 1);

        // Smooth arc movement
        whale.x += whale.direction * whale.speed * W * 1.6;
        whale.y += (whale.targetY - whale.y) * 0.01;

        // Dispatch whale-near event (for fish scatter)
        if (whale.progress > 0.1 && whale.progress < 0.9 && Math.random() < 0.05) {
          window.dispatchEvent(
            new CustomEvent("whale-near", { detail: { x: whale.x, y: whale.y } })
          );
        }

        // Fade in / out
        const fadeIn = Math.min(whale.progress * 8, 1);
        const fadeOut = Math.min((1 - whale.progress) * 8, 1);
        const alpha = Math.min(fadeIn, fadeOut) * (isNight ? 0.85 : 0.6);

        // Spawn trail particles
        if (Math.random() < 0.4) spawnParticles(whale);

        drawWhaleBody(ctx, whale, W, alpha);

        // Draw particles
        whale.particles = whale.particles.filter((p) => p.life > 0);
        for (const p of whale.particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.015;
          ctx.save();
          ctx.globalAlpha = p.life * alpha * 0.6;
          ctx.fillStyle = `hsl(${p.hue},100%,80%)`;
          ctx.shadowColor = `hsl(${p.hue},100%,80%)`;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (whale.progress >= 1) whale.active = false;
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
      className="fixed inset-0 z-20 pointer-events-none"
      aria-hidden="true"
    />
  );
}
