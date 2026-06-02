"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { PHOTOS } from "@/lib/constants";

const PLACEHOLDER_COLORS = [
  "from-cyan-900 to-purple-900",
  "from-purple-900 to-blue-900",
  "from-blue-900 to-cyan-900",
  "from-indigo-900 to-purple-900",
];

export default function PhotoCarousel() {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const count = PHOTOS.length;

  const go = useCallback(
    (dir: number) => {
      setDirection(dir);
      setCurrent((c) => (c + dir + count) % count);
    },
    [count]
  );

  // Auto-play
  useEffect(() => {
    if (isPaused || lightbox) return;
    const t = setInterval(() => go(1), 4000);
    return () => clearInterval(t);
  }, [isPaused, lightbox, go]);

  // Swipe support
  useEffect(() => {
    let startX = 0;
    const onStart = (e: TouchEvent) => { startX = e.touches[0].clientX; };
    const onEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (dx < -40) go(1);
      if (dx > 40) go(-1);
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [go]);

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0, scale: 0.9 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0, scale: 0.9 }),
  };

  const photo = PHOTOS[current];
  const isPlaceholder = !photo || photo.src.includes("photo");

  return (
    <>
      <div
        className="relative w-full max-w-sm mx-auto select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Main frame */}
        <div
          className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
          style={{
            border: "1.5px solid var(--glass-border)",
            boxShadow:
              "0 0 40px var(--glow-cyan), 0 0 80px var(--glow-purple), inset 0 0 40px rgba(0,0,60,0.4)",
          }}
          onClick={() => setLightbox(true)}
        >
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              {isPlaceholder ? (
                <div
                  className={`w-full h-full bg-gradient-to-br ${PLACEHOLDER_COLORS[current % PLACEHOLDER_COLORS.length]} flex flex-col items-center justify-center`}
                >
                  <div className="text-6xl mb-4">🌊</div>
                  <p className="text-[var(--text-muted)] text-sm font-medium">
                    Photo {current + 1}
                  </p>
                  <p className="text-[var(--text-muted)] text-xs mt-1">
                    Add to /public/photos/
                  </p>
                </div>
              ) : (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 80vw, 380px"
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Cosmic glow overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(2,8,24,0.7) 100%)",
            }}
          />

          {/* Click to expand hint */}
          <div className="absolute bottom-3 right-3 glass rounded-lg px-2 py-1 text-xs text-[var(--text-muted)]">
            🔍 Click to expand
          </div>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={() => go(-1)}
          className="absolute left-[-16px] top-1/2 -translate-y-1/2 w-9 h-9 glass rounded-full flex items-center justify-center text-[var(--accent-cyan)] hover:border-[var(--accent-cyan)] transition-all duration-200 border border-[var(--glass-border)] hover:scale-110"
          aria-label="Previous photo"
        >
          ‹
        </button>
        <button
          onClick={() => go(1)}
          className="absolute right-[-16px] top-1/2 -translate-y-1/2 w-9 h-9 glass rounded-full flex items-center justify-center text-[var(--accent-cyan)] hover:border-[var(--accent-cyan)] transition-all duration-200 border border-[var(--glass-border)] hover:scale-110"
          aria-label="Next photo"
        >
          ›
        </button>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-4">
          {PHOTOS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? "w-6 h-2 bg-[var(--accent-cyan)]"
                  : "w-2 h-2 bg-[var(--text-muted)] hover:bg-[var(--text-secondary)]"
              }`}
              style={i === current ? { boxShadow: "0 0 8px var(--accent-cyan)" } : {}}
              aria-label={`Go to photo ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[500] flex items-center justify-center p-4"
            style={{ background: "rgba(2,8,24,0.95)" }}
            onClick={() => setLightbox(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-2xl w-full aspect-[3/4] rounded-2xl overflow-hidden"
              style={{ boxShadow: "0 0 80px var(--glow-cyan)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {isPlaceholder ? (
                <div
                  className={`w-full h-full bg-gradient-to-br ${PLACEHOLDER_COLORS[current % PLACEHOLDER_COLORS.length]} flex items-center justify-center`}
                >
                  <div className="text-9xl">🌊</div>
                </div>
              ) : (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
              )}
              <button
                onClick={() => setLightbox(false)}
                className="absolute top-4 right-4 glass w-10 h-10 rounded-full flex items-center justify-center text-[var(--accent-cyan)] text-xl hover:scale-110 transition-transform"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
