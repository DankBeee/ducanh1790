"use client";
import { motion, type Variants } from "framer-motion";
import { PERSONAL } from "@/lib/constants";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" as const },
  }),
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="section-hero relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
    >
      {/* ── TORII GATE — vivid vermilion-cyan glow ──────────────── */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none w-full flex justify-center">
        <svg
          width="520"
          height="280"
          viewBox="0 0 520 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            filter: `
  drop-shadow(0 0 10px rgba(255,80,80,.8))
  drop-shadow(0 0 25px rgba(255,80,80,.6))
  drop-shadow(0 0 45px rgba(255,80,80,.3))
`
          }}
        >
          <defs>
            {/* Vermilion-to-cyan gradient for structural members */}
            <linearGradient id="tori-post">
              <stop offset="0%" stopColor="#ff6b6b" />
              <stop offset="50%" stopColor="#d72638" />
              <stop offset="100%" stopColor="#8b0000" />
            </linearGradient>
            <linearGradient id="tori-beam">
              <stop offset="0%" stopColor="#8b0000" />
              <stop offset="50%" stopColor="#d72638" />
              <stop offset="100%" stopColor="#8b0000" />
            </linearGradient>
            <linearGradient id="tori-kasagi">
              <stop offset="0%" stopColor="#8b0000" />
              <stop offset="50%" stopColor="#d72638" />
              <stop offset="100%" stopColor="#8b0000" />
            </linearGradient>
            <filter id="gate-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Left post */}
          <rect x="68" y="72" width="20" height="208" fill="url(#tori-post)" rx="2" />
          {/* Right post */}
          <rect x="432" y="72" width="20" height="208" fill="url(#tori-post)" rx="2" />

          {/* Inner secondary posts */}
          <rect x="76" y="108" width="8" height="172" fill="#ff8a8a" opacity="0.25" rx="1" />
          <rect x="436" y="108" width="8" height="172" fill="#ff8a8a" opacity="0.25" rx="1" />

          {/* Kasagi — top curved beam (slightly curved ends) */}
          <path
            d="M 20 70 Q 260 50 500 70 L 500 88 Q 260 68 20 88 Z"
            fill="url(#tori-kasagi)"
          />

          {/* Shimaki — second horizontal beam */}
          <rect x="50" y="105" width="420" height="14" fill="url(#tori-beam)" rx="2" />

          {/* Nuki — connection piece between posts */}
          <rect x="68" y="125" width="384" height="7" fill="#ff8a8a" opacity="0.25" rx="1" />

          {/* Gakuzuka — central name plaque placeholder */}
          <rect x="218" y="100" width="84" height="30" fill="rgba(0,229,255,0.08)"
            stroke="#ff9e9e" strokeWidth="0.8" strokeOpacity="0.5" rx="3" />
          <text x="260" y="120" textAnchor="middle" fontSize="9"
            stroke="#ff9e9e" fillOpacity="0.7" fontFamily="serif">
            ⛩
          </text>

          {/* Shimenawa rope */}
          <path
            d="M 88 90 Q 260 78 432 90"
            stroke="#00e5ff"
            strokeWidth="1.5"
            fill="none"
            strokeOpacity="0.5"
            strokeDasharray="4 3"
          />

          {/* Gohei streamers */}
          {[130, 175, 220, 260, 300, 345, 390].map((x, i) => (
            <g key={i}>
              <line x1={x} y1="90" x2={x - 8} y2="108"
                stroke="#00e5ff" strokeWidth="1" strokeOpacity="0.4" />
              <line x1={x} y1="90" x2={x + 5} y2="110"
                stroke="#a855f7" strokeWidth="1" strokeOpacity="0.35" />
            </g>
          ))}

          {/* Ground glow beneath posts */}
          <ellipse cx="78" cy="280" rx="20" ry="6"
            fill="#00e5ff" fillOpacity="0.15" />
          <ellipse cx="442" cy="280" rx="20" ry="6"
            fill="#00e5ff" fillOpacity="0.15" />

          {/* Horizontal ground line */}
          <line x1="0" y1="278" x2="520" y2="278"
            stroke="url(#tori-beam)" strokeWidth="1" strokeOpacity="0.3" />
        </svg>
      </div>

      {/* ── WATER SURFACE HORIZON — where sky meets sea ──────── */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "28%",
          left: 0,
          right: 0,
          height: 2,
          background: "linear-gradient(90deg, transparent 0%, rgba(0,229,255,0.4) 20%, rgba(124,58,237,0.5) 50%, rgba(0,229,255,0.4) 80%, transparent 100%)",
          boxShadow: "0 0 20px rgba(0,229,255,0.3), 0 0 60px rgba(0,229,255,0.1)",
        }}
      />
      {/* Water reflection shimmer */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: 0,
          left: 0,
          right: 0,
          height: "28%",
          background: "linear-gradient(180deg, rgba(0,229,255,0.04) 0%, rgba(4,14,46,0.5) 100%)",
        }}
      />

      {/* ── AURORA LIGHT COLUMNS from top ────────────────────── */}
      <div className="absolute top-0 left-0 right-0 h-72 pointer-events-none overflow-hidden">
        {[
          { left: "15%", color: "#00e5ff", delay: 0 },
          { left: "30%", color: "#7c3aed", delay: 0.8 },
          { left: "50%", color: "#00ff88", delay: 1.5 },
          { left: "68%", color: "#00e5ff", delay: 0.4 },
          { left: "82%", color: "#ff6eb4", delay: 1.2 },
        ].map((ray, i) => (
          <motion.div
            key={i}
            className="absolute top-0"
            style={{
              left: ray.left,
              width: 1,
              height: "100%",
              background: `linear-gradient(180deg, ${ray.color}88 0%, transparent 100%)`,
              transform: `rotate(${(i - 2) * 2.5}deg)`,
              transformOrigin: "top center",
            }}
            animate={{ opacity: [0.2, 0.7, 0.2], scaleX: [0.8, 2.5, 0.8] }}
            transition={{
              repeat: Infinity,
              duration: 4 + i * 1.2,
              delay: ray.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* ── MAIN CONTENT ─────────────────────────────────────── */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Greeting */}
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-[var(--accent-aurora)] text-sm font-medium tracking-[0.3em] uppercase mb-8"
          style={{ textShadow: "0 0 20px var(--accent-aurora)" }}
        >
          ✦ Welcome to the Starry Sea ✦
        </motion.p>

        {/* Cosmic Avatar */}
        <motion.div
          custom={0.5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-8"
        >
          <div className="relative" style={{ width: 120, height: 120 }}>
            {/* Outer orbit ring */}
            <motion.div
              className="absolute rounded-full"
              style={{
                inset: -16,
                border: "1px solid rgba(0,229,255,0.25)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            />
            {/* Inner dashed ring */}
            <motion.div
              className="absolute rounded-full"
              style={{
                inset: -8,
                border: "1px dashed rgba(167,139,250,0.3)",
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            />
            {/* Orbiting particle — cyan */}
            <motion.div
              className="absolute w-2.5 h-2.5 rounded-full"
              style={{
                background: "var(--accent-cyan)",
                boxShadow: "0 0 10px var(--accent-cyan), 0 0 20px var(--accent-cyan)",
                top: "50%",
                left: "50%",
                marginTop: -5,
                marginLeft: -5,
              }}
              animate={{ x: [68, 0, -68, 0, 68], y: [0, -68, 0, 68, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            />
            {/* Orbiting particle — aurora */}
            <motion.div
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: "var(--accent-aurora)",
                boxShadow: "0 0 8px var(--accent-aurora)",
                top: "50%",
                left: "50%",
                marginTop: -4,
                marginLeft: -4,
              }}
              animate={{ x: [-76, 0, 76, 0, -76], y: [0, 76, 0, -76, 0] }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            />
            {/* Avatar circle */}
            <motion.div
              className="absolute inset-0 rounded-full overflow-hidden flex items-center justify-center"
              style={{
                border: "2px solid rgba(0,229,255,0.5)",
                boxShadow: "0 0 40px rgba(0,229,255,0.4), 0 0 80px rgba(124,58,237,0.3), inset 0 0 40px rgba(0,0,60,0.6)",
              }}
              animate={{
                boxShadow: [
                  "0 0 30px rgba(0,229,255,0.35), 0 0 60px rgba(124,58,237,0.25)",
                  "0 0 55px rgba(0,229,255,0.55), 0 0 100px rgba(124,58,237,0.4)",
                  "0 0 30px rgba(0,229,255,0.35), 0 0 60px rgba(124,58,237,0.25)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background: "radial-gradient(circle at 40% 35%, #1a3a6a 0%, #0a1a40 40%, #020818 100%)",
                }}
              />
              <span
                className="relative z-10 font-noto text-2xl font-bold"
                style={{
                  background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-aurora))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                LĐA
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-noto text-5xl md:text-7xl lg:text-8xl font-bold mb-3 shimmer-text"
        >
          Lê Đức Anh
        </motion.h1>

        {/* Nicknames */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-center gap-3 mb-6 flex-wrap"
        >
          {PERSONAL.nicknames.map((n, i) => (
            <span key={n} className="flex items-center gap-3">
              <span className="text-[var(--text-secondary)] text-sm font-medium tracking-wide">
                {n}
              </span>
              {i < PERSONAL.nicknames.length - 1 && (
                <span className="text-[var(--accent-cyan)] text-xs opacity-50">·</span>
              )}
            </span>
          ))}
        </motion.div>

        {/* Title */}
        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-[var(--accent-cyan)] text-lg md:text-2xl font-medium mb-6 tracking-wide"
          style={{ textShadow: "0 0 30px rgba(0,229,255,0.5)" }}
        >
          {PERSONAL.title}
        </motion.p>

        {/* Description */}
        <motion.blockquote
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-[var(--text-secondary)] text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed italic"
          style={{ textShadow: "0 0 30px rgba(0,229,255,0.15)" }}
        >
          &ldquo;{PERSONAL.description}&rdquo;
        </motion.blockquote>

        {/* Traits */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex justify-center gap-3 mb-8 flex-wrap"
        >
          {PERSONAL.traits.map((trait) => (
            <motion.span
              key={trait}
              whileHover={{ scale: 1.08, y: -2 }}
              className="glass px-5 py-2 rounded-full text-sm font-medium text-[var(--accent-cyan)] border border-[var(--glass-border)]"
              style={{
                boxShadow: "0 0 16px var(--glow-cyan)",
                textShadow: "0 0 12px var(--accent-cyan)",
              }}
            >
              {trait}
            </motion.span>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          custom={6}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <motion.button
            whileHover={{ scale: 1.06, boxShadow: "0 0 50px rgba(0,229,255,0.5)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-10 py-4 rounded-full font-semibold text-sm text-[var(--bg-deep)] transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-aurora))",
              boxShadow: "0 0 30px rgba(0,229,255,0.4), 0 0 60px rgba(0,255,136,0.2)",
            }}
          >
            Explore My Journey
          </motion.button>
        </motion.div>

        {/* Motto */}
        <motion.p
          custom={7}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-10 text-[var(--text-muted)] text-sm italic tracking-widest"
          style={{ textShadow: "0 0 15px rgba(0,229,255,0.2)" }}
        >
          ✦ &ldquo;{PERSONAL.motto}&rdquo; ✦
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-[var(--text-muted)] text-xs tracking-widest"
          style={{ textShadow: "0 0 10px var(--accent-cyan)" }}
        >
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-0.5 h-10 rounded-full"
          style={{
            background: "linear-gradient(180deg, var(--accent-cyan), transparent)",
            boxShadow: "0 0 8px var(--accent-cyan)",
          }}
        />
      </motion.div>
    </section>
  );
}
