"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { SOCIAL_LINKS, PERSONAL } from "@/lib/constants";

const SOCIAL = [
  { key: "email",    label: "Email",    icon: "✉️",  href: SOCIAL_LINKS.email,    color: "#00e5ff", detail: PERSONAL.email },
  { key: "linkedin", label: "LinkedIn", icon: "💼",  href: SOCIAL_LINKS.linkedin, color: "#0a66c2", detail: "dank-lê" },
  { key: "github",   label: "GitHub",   icon: "🐙",  href: SOCIAL_LINKS.github,   color: "#a78bfa", detail: "DankBeee" },
  { key: "facebook", label: "Facebook", icon: "📘",  href: SOCIAL_LINKS.facebook, color: "#1877f2", detail: "le.ducanh.7583" },
  { key: "threads",  label: "Threads",  icon: "🧵",  href: SOCIAL_LINKS.threads,  color: "#ff6eb4", detail: "@danhlamnguoi" },
  { key: "discord",  label: "Discord",  icon: "🎮",  href: SOCIAL_LINKS.discord,  color: "#5865f2", detail: "Coming soon" },
];

// Individual building component
function CityBuilding({
  height, width, x, color, windowCount, delay, antenna = true,
}: {
  height: number; width: number; x: string; color: string;
  windowCount: number; delay: number; antenna?: boolean;
}) {
  const rows = Math.ceil(windowCount / 2);
  return (
    <motion.div
      className="absolute bottom-0 flex flex-col items-center"
      style={{ left: x, width }}
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay, duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Antenna */}
      {antenna && (
        <>
          <motion.div
            className="w-px"
            style={{ height: 20, background: color, boxShadow: `0 0 6px ${color}` }}
          />
          <motion.div
            className="w-2.5 h-2.5 rounded-full mb-0.5"
            style={{ background: color, boxShadow: `0 0 14px ${color}, 0 0 28px ${color}66` }}
            animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.1, 0.9] }}
            transition={{ repeat: Infinity, duration: 1.5 + delay, ease: "easeInOut" }}
          />
        </>
      )}

      {/* Building body */}
      <div
        className="relative w-full"
        style={{
          height,
          background: `linear-gradient(180deg, ${color}55 0%, ${color}1a 60%, ${color}0d 100%)`,
          border: `1px solid ${color}44`,
          borderBottom: "none",
          boxShadow: `0 0 30px ${color}22, inset 0 0 40px ${color}08`,
        }}
      >
        {/* Windows grid */}
        <div className="absolute inset-2 grid grid-cols-2 gap-1.5 content-start">
          {[...Array(Math.min(windowCount, rows * 2))].map((_, i) => (
            <motion.div
              key={i}
              className="rounded-sm"
              style={{
                aspectRatio: "1",
                background: color,
                boxShadow: `0 0 6px ${color}`,
              }}
              animate={{ opacity: [0.15, 0.9, 0.15] }}
              transition={{
                repeat: Infinity,
                duration: 1.5 + ((i * 7919) % 3),
                delay: ((i * 3571) % 5),
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Horizontal floor lines */}
        {[...Array(Math.min(4, Math.floor(height / 40)))].map((_, i) => (
          <div
            key={i}
            className="absolute left-0 right-0 h-px opacity-20"
            style={{
              top: `${(i + 1) * (100 / (Math.floor(height / 40) + 1))}%`,
              background: color,
            }}
          />
        ))}

        {/* Side glow streak */}
        <div
          className="absolute top-0 bottom-0 left-0 w-px opacity-30"
          style={{ background: `linear-gradient(180deg, ${color}, transparent)` }}
        />
      </div>
    </motion.div>
  );
}

// Mini fish silhouette swimming through city
function CityFish({ delay, y, direction }: { delay: number; y: string; direction: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ top: y, zIndex: 5 }}
      initial={{ x: direction > 0 ? "-5%" : "105%" }}
      animate={{ x: direction > 0 ? "105%" : "-5%" }}
      transition={{ delay, duration: 18 + delay * 2, repeat: Infinity, ease: "linear", repeatDelay: 8 + delay }}
    >
      <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
        <ellipse cx="11" cy="5" rx="7" ry="3.5"
          fill={`hsla(${180 + delay * 30},100%,70%,0.35)`}
          style={{ transform: direction < 0 ? "scaleX(-1)" : "none", transformOrigin: "center" }}
        />
        <polygon points="0,0 4,5 0,10"
          fill={`hsla(${180 + delay * 30},100%,70%,0.3)`}
          style={{ transform: direction < 0 ? "scaleX(-1) translateX(-20px)" : "none", transformOrigin: "center" }}
        />
      </svg>
    </motion.div>
  );
}

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.open(`mailto:${PERSONAL.email}?subject=${subject}&body=${body}`);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  // Dense city skyline — more buildings, varied styles
  const BUILDINGS = [
    { height: 155, width: 42, x: "0.5%",  color: "#00e5ff", windowCount: 10, delay: 0.05 },
    { height: 230, width: 52, x: "4.5%",  color: "#7c3aed", windowCount: 16, delay: 0.15 },
    { height: 130, width: 36, x: "9.5%",  color: "#00ff88", windowCount: 8,  delay: 0.08 },
    { height: 290, width: 62, x: "13.5%", color: "#00e5ff", windowCount: 22, delay: 0.28 },
    { height: 170, width: 44, x: "20.5%", color: "#ff6eb4", windowCount: 12, delay: 0.20 },
    { height: 110, width: 32, x: "26.5%", color: "#ffd700", windowCount: 6,  delay: 0.12 },
    { height: 250, width: 56, x: "30%",   color: "#7c3aed", windowCount: 18, delay: 0.35 },
    { height: 185, width: 46, x: "36.5%", color: "#00e5ff", windowCount: 14, delay: 0.22 },
    { height: 315, width: 66, x: "42%",   color: "#00ff88", windowCount: 26, delay: 0.42 },
    { height: 140, width: 38, x: "49%",   color: "#ff6eb4", windowCount: 8,  delay: 0.10 },
    { height: 260, width: 58, x: "53%",   color: "#ffd700", windowCount: 20, delay: 0.38 },
    { height: 190, width: 48, x: "59.5%", color: "#7c3aed", windowCount: 14, delay: 0.25 },
    { height: 120, width: 34, x: "65%",   color: "#00e5ff", windowCount: 6,  delay: 0.08 },
    { height: 275, width: 60, x: "68.5%", color: "#00ff88", windowCount: 22, delay: 0.45 },
    { height: 155, width: 42, x: "75.5%", color: "#ff6eb4", windowCount: 10, delay: 0.18 },
    { height: 210, width: 50, x: "80%",   color: "#00e5ff", windowCount: 16, delay: 0.30 },
    { height: 140, width: 38, x: "85.5%", color: "#7c3aed", windowCount: 10, delay: 0.14 },
    { height: 175, width: 44, x: "90%",   color: "#ffd700", windowCount: 12, delay: 0.22 },
    { height: 105, width: 30, x: "95%",   color: "#00ff88", windowCount: 6,  delay: 0.06 },
    { height: 230, width: 52, x: "97.5%", color: "#00e5ff", windowCount: 16, delay: 0.32 },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="section-contact relative py-28 px-6 overflow-hidden min-h-screen flex flex-col"
    >
      {/* Rising bubbles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-[var(--accent-cyan)]"
            style={{
              width: 3 + (i % 5) * 2,
              height: 3 + (i % 5) * 2,
              left: `${(i * 17 + 5) % 95}%`,
              bottom: "0%",
              opacity: 0,
            }}
            animate={{ y: [0, -900], opacity: [0, 0.25, 0] }}
            transition={{
              repeat: Infinity,
              duration: 6 + (i % 7) * 1.5,
              delay: (i % 9) * 1.8,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Depth pressure vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(2,6,16,0.4) 100%)",
        }}
      />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-16 relative z-10"
      >
        <p className="text-[var(--accent-aurora)] text-xs tracking-[0.4em] uppercase mb-3">
          The City Beneath The Sea
        </p>
        <h2 className="text-4xl md:text-5xl font-bold">
          <span className="shimmer-text">Get In Touch</span>
        </h2>
        <div
          className="mx-auto mt-4 w-24 h-0.5 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, var(--accent-cyan), transparent)",
            boxShadow: "0 0 10px var(--accent-cyan)",
          }}
        />
        <p className="text-[var(--text-muted)] text-sm mt-4 max-w-md mx-auto leading-relaxed">
          Dive into the depths — let&apos;s connect, collaborate, and create something extraordinary.
        </p>
      </motion.div>

      {/* Contact form + social links */}
      <div className="max-w-5xl mx-auto w-full relative z-10 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <div
              className="glass rounded-2xl p-8 border border-[var(--glass-border)] h-full"
              style={{ boxShadow: "0 0 40px rgba(0,229,255,0.06)" }}
            >
              <h3 className="text-[var(--text-primary)] font-bold text-xl mb-2">
                Send a Message
              </h3>
              <p className="text-[var(--text-muted)] text-xs mb-6">
                A message in a bottle, cast into the cosmic sea.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                {(["name", "email"] as const).map((field) => (
                  <div key={field}>
                    <label className="block text-[var(--text-muted)] text-xs uppercase tracking-widest mb-1.5 font-medium">
                      {field}
                    </label>
                    <input
                      type={field === "email" ? "email" : "text"}
                      required
                      value={form[field]}
                      onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-[var(--text-primary)] text-sm outline-none transition-all duration-200 focus:border-[var(--accent-cyan)]"
                      style={{
                        background: "rgba(0,0,60,0.4)",
                        border: "1px solid var(--glass-border)",
                      }}
                      placeholder={field === "email" ? "your@email.com" : "Your name"}
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-[var(--text-muted)] text-xs uppercase tracking-widest mb-1.5 font-medium">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-[var(--text-primary)] text-sm outline-none transition-all duration-200 focus:border-[var(--accent-cyan)] resize-none"
                    style={{
                      background: "rgba(0,0,60,0.4)",
                      border: "1px solid var(--glass-border)",
                    }}
                    placeholder="Tell me something interesting..."
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, boxShadow: "0 0 40px var(--glow-cyan)" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3.5 rounded-xl font-semibold text-sm text-[var(--bg-deep)] transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-aurora))",
                    boxShadow: "0 0 20px var(--glow-cyan)",
                  }}
                >
                  {sent ? "✓ Opening your email client..." : "Send Message ✦"}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-3"
          >
            <h3 className="text-[var(--text-primary)] font-bold text-xl mb-2">
              Find Me In The Depths
            </h3>
            <p className="text-[var(--text-muted)] text-xs mb-6">
              Signals broadcast from the luminous city below.
            </p>
            {SOCIAL.map((s, i) => (
              <motion.a
                key={s.key}
                href={s.href === "#" ? undefined : s.href}
                target={s.key !== "email" && s.href !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.35 + i * 0.07 }}
                whileHover={s.href !== "#" ? { x: 6, boxShadow: `0 0 30px ${s.color}33` } : {}}
                className="flex items-center gap-4 glass rounded-xl px-5 py-3.5 border border-[var(--glass-border)] transition-all duration-200 group"
                style={{
                  opacity: s.href === "#" ? 0.45 : 1,
                  cursor: s.href === "#" ? "not-allowed" : "pointer",
                  pointerEvents: s.href === "#" ? "none" : "auto",
                  textDecoration: "none",
                }}
              >
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{
                    background: `${s.color}18`,
                    border: `1px solid ${s.color}44`,
                    boxShadow: `0 0 12px ${s.color}22`,
                  }}
                >
                  {s.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[var(--text-primary)] font-semibold text-sm">{s.label}</p>
                  <p className="text-[var(--text-muted)] text-xs truncate">{s.detail}</p>
                </div>
                <motion.span
                  className="text-sm opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                  style={{ color: s.color }}
                >
                  →
                </motion.span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── UNDERWATER CITY SKYLINE ─────────────────────── */}
      <div className="relative mt-auto overflow-hidden flex-shrink-0" style={{ height: 340 }}>
        {/* Fish swimming through the city */}
        {inView && [
          { delay: 2,  y: "30%", direction:  1 },
          { delay: 8,  y: "55%", direction: -1 },
          { delay: 14, y: "20%", direction:  1 },
          { delay: 20, y: "70%", direction: -1 },
        ].map((f, i) => (
          <CityFish key={i} {...f} />
        ))}

        {/* Water shimmer layer */}
        <div
          className="absolute top-0 left-0 right-0 h-20 pointer-events-none z-10"
          style={{
            background: "linear-gradient(180deg, rgba(2,8,24,0.8) 0%, transparent 100%)",
          }}
        />

        {/* Buildings */}
        {inView && BUILDINGS.map((b, i) => (
          <CityBuilding key={i} {...b} />
        ))}

        {/* Ocean glow at ground */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{
            background: "linear-gradient(180deg, transparent, rgba(0,229,255,0.06))",
          }}
        />

        {/* Ground line — neon horizon */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px z-20"
          style={{
            background: "linear-gradient(90deg, transparent 0%, var(--accent-cyan) 20%, var(--accent-purple) 50%, var(--accent-cyan) 80%, transparent 100%)",
            boxShadow: "0 0 20px var(--accent-cyan), 0 0 60px rgba(0,229,255,0.3)",
          }}
        />

        {/* Depth fog overlay at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-8 z-20 pointer-events-none"
          style={{
            background: "linear-gradient(180deg, transparent, rgba(2,6,16,0.9))",
          }}
        />
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.2 }}
        className="text-center py-8 relative z-10"
      >
        <p className="text-[var(--text-muted)] text-xs">
          Built with ✦ by{" "}
          <span className="text-[var(--accent-cyan)]">Lê Đức Anh</span>
          {" "}— Starry Sea Theme
        </p>
      </motion.div>
    </section>
  );
}
