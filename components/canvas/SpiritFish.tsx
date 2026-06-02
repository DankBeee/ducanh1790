"use client";
import { useEffect, useRef } from "react";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useTheme } from "@/hooks/useTheme";

interface Fish {
  x: number; y: number;
  vx: number; vy: number;
  size: number;
  hue: number;
  brightness: number;
  trailPoints: { x: number; y: number }[];
  scatter: number; // scatter velocity multiplier
}

const FISH_COUNT = 90;
const MAX_SPEED = 2.2;
const MIN_SPEED = 0.4;
const TRAIL_LEN = 8;
const CURSOR_RADIUS = 120;
const CURSOR_FORCE = 0.6;
const SEPARATION = 28;
const ALIGNMENT = 80;
const COHESION = 150;

export default function SpiritFish() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fishRef = useRef<Fish[]>([]);
  const animRef = useRef<number>(0);
  const mouse = useMousePosition();
  const { isNight } = useTheme();
  const whaleNearRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0, y: 0, active: false,
  });

  useEffect(() => {
    // Listen for whale events
    const onWhale = (e: Event) => {
      const ce = e as CustomEvent<{ x: number; y: number }>;
      whaleNearRef.current = { ...ce.detail, active: true };
      setTimeout(() => { whaleNearRef.current.active = false; }, 4000);
    };
    window.addEventListener("whale-near", onWhale);
    return () => window.removeEventListener("whale-near", onWhale);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initFish();
    };

    const initFish = () => {
      const W = canvas.width;
      const H = canvas.height;
      fishRef.current = Array.from({ length: FISH_COUNT }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * (MAX_SPEED - MIN_SPEED) + MIN_SPEED;
        return {
          x: Math.random() * W,
          y: Math.random() * H * 0.8 + H * 0.1,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed * 0.4,
          size: Math.random() * 4 + 2.5,
          hue: (i / FISH_COUNT) * 360,
          brightness: Math.random() * 30 + 70,
          trailPoints: [],
          scatter: 1,
        };
      });
    };

    const steer = (fish: Fish[], i: number, W: number, H: number) => {
      const f = fish[i];
      let sepX = 0, sepY = 0, sepCount = 0;
      let aliX = 0, aliY = 0, aliCount = 0;
      let cohX = 0, cohY = 0, cohCount = 0;

      for (let j = 0; j < fish.length; j++) {
        if (i === j) continue;
        const o = fish[j];
        const dx = f.x - o.x;
        const dy = f.y - o.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < SEPARATION && dist > 0) {
          sepX += dx / dist;
          sepY += dy / dist;
          sepCount++;
        }
        if (dist < ALIGNMENT) {
          aliX += o.vx;
          aliY += o.vy;
          aliCount++;
        }
        if (dist < COHESION) {
          cohX += o.x;
          cohY += o.y;
          cohCount++;
        }
      }

      let ax = 0, ay = 0;
      if (sepCount > 0) { ax += (sepX / sepCount) * 0.08; ay += (sepY / sepCount) * 0.08; }
      if (aliCount > 0) { ax += ((aliX / aliCount) - f.vx) * 0.02; ay += ((aliY / aliCount) - f.vy) * 0.02; }
      if (cohCount > 0) {
        ax += ((cohX / cohCount) - f.x) * 0.0003;
        ay += ((cohY / cohCount) - f.y) * 0.0003;
      }

      // Mouse influence (scatter/attract)
      const mx = mouse.current.x;
      const my = mouse.current.y;
      const mdx = f.x - mx;
      const mdy = f.y - my;
      const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mdist < CURSOR_RADIUS && mdist > 0) {
        const force = (CURSOR_RADIUS - mdist) / CURSOR_RADIUS;
        ax += (mdx / mdist) * force * CURSOR_FORCE;
        ay += (mdy / mdist) * force * CURSOR_FORCE * 0.4;
      }

      // Whale scatter
      if (whaleNearRef.current.active) {
        const wdx = f.x - whaleNearRef.current.x;
        const wdy = f.y - whaleNearRef.current.y;
        const wdist = Math.sqrt(wdx * wdx + wdy * wdy);
        if (wdist < 300 && wdist > 0) {
          const wForce = (300 - wdist) / 300;
          ax += (wdx / wdist) * wForce * 1.5;
          ay += (wdy / wdist) * wForce * 1.0;
        }
      }

      // Boundary repulsion
      const margin = 80;
      if (f.x < margin)  ax += 0.15;
      if (f.x > W - margin) ax -= 0.15;
      if (f.y < margin)  ay += 0.1;
      if (f.y > H * 0.85 - margin) ay -= 0.1;

      // Gentle downward drift (swimming in ocean)
      ay += 0.002;

      return { ax, ay };
    };

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const fish = fishRef.current;

      // Update
      for (let i = 0; i < fish.length; i++) {
        const f = fish[i];
        const { ax, ay } = steer(fish, i, W, H);

        f.vx += ax;
        f.vy += ay;

        // Speed clamp
        const speed = Math.sqrt(f.vx * f.vx + f.vy * f.vy);
        if (speed > MAX_SPEED) { f.vx = (f.vx / speed) * MAX_SPEED; f.vy = (f.vy / speed) * MAX_SPEED; }
        if (speed < MIN_SPEED && speed > 0) { f.vx = (f.vx / speed) * MIN_SPEED; f.vy = (f.vy / speed) * MIN_SPEED; }

        // Store trail
        f.trailPoints.unshift({ x: f.x, y: f.y });
        if (f.trailPoints.length > TRAIL_LEN) f.trailPoints.pop();

        f.x += f.vx;
        f.y += f.vy;

        // Wrap
        if (f.x < -20) f.x = W + 20;
        if (f.x > W + 20) f.x = -20;
        if (f.y < -20) f.y = H * 0.85 + 20;
        if (f.y > H * 0.85 + 20) f.y = -20;

        // Hue cycle slowly
        f.hue = (f.hue + 0.2) % 360;
      }

      // Draw
      for (let i = 0; i < fish.length; i++) {
        const f = fish[i];
        const angle = Math.atan2(f.vy, f.vx);
        const sat = isNight ? "100%" : "80%";
        const alpha = isNight ? 0.85 : 0.6;

        // Trail
        for (let t = 0; t < f.trailPoints.length; t++) {
          const tp = f.trailPoints[t];
          const trailAlpha = ((TRAIL_LEN - t) / TRAIL_LEN) * 0.25 * alpha;
          ctx.save();
          ctx.globalAlpha = trailAlpha;
          ctx.fillStyle = `hsla(${f.hue},${sat},${f.brightness}%,1)`;
          ctx.shadowColor = `hsl(${f.hue},${sat},${f.brightness}%)`;
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(tp.x, tp.y, (f.size * (TRAIL_LEN - t)) / TRAIL_LEN / 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Fish body
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(angle);
        ctx.globalAlpha = alpha;
        ctx.shadowColor = `hsl(${f.hue},${sat},${f.brightness}%)`;
        ctx.shadowBlur = 10;

        // Body
        ctx.fillStyle = `hsl(${f.hue},${sat},${f.brightness}%)`;
        ctx.beginPath();
        ctx.ellipse(0, 0, f.size, f.size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Tail
        ctx.beginPath();
        ctx.moveTo(-f.size, 0);
        ctx.lineTo(-f.size * 2, -f.size * 0.6);
        ctx.lineTo(-f.size * 2, f.size * 0.6);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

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
      className="fixed inset-0 z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
}
