"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ABOUT } from "@/lib/constants";
import PhotoCarousel from "@/components/ui/PhotoCarousel";

const ROLE_ICONS: Record<string, string> = {
  "IELTS Teaching Assistant": "📚",
  "HSA English Teacher": "✏️",
  "Online English Presenter for a Discord Community": "🎙️",
};

const PASSION_COLORS = [
  "var(--accent-cyan)",
  "var(--accent-purple)",
  "var(--accent-aurora)",
  "var(--accent-pink)",
  "var(--accent-gold)",
  "#60a5fa",
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="section-about relative py-28 px-6 overflow-hidden"
    >
      {/* "Crossing the Surface" — water caustic light ripples */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Caustic shimmer rings — like light refracting through water surface */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 200 + i * 150,
              height: 200 + i * 150,
              left: `${15 + i * 18}%`,
              top: `${10 + i * 10}%`,
              border: `1px solid rgba(0,229,255,${0.04 - i * 0.005})`,
              boxShadow: `inset 0 0 40px rgba(0,229,255,${0.02 - i * 0.003})`,
            }}
            animate={{
              scale: [1, 1.04, 1],
              opacity: [0.4, 0.8, 0.4],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Infinity,
              delay: i * 1.2,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Descending light shafts */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`shaft-${i}`}
            className="absolute top-0"
            style={{
              left: `${25 + i * 25}%`,
              width: 60 + i * 20,
              height: "60%",
              background: `linear-gradient(180deg, rgba(0,229,255,0.04) 0%, transparent 100%)`,
              transform: `skewX(${(i - 1) * 6}deg)`,
            }}
            animate={{ opacity: [0.3, 0.7, 0.3], scaleX: [0.9, 1.1, 0.9] }}
            transition={{
              duration: 5 + i * 1.5,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Ambient depth glow at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(0,14,46,0.4))",
          }}
        />
      </div>

      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 relative z-10"
      >
        <p className="text-[var(--accent-aurora)] text-xs tracking-[0.4em] uppercase mb-3">
          Crossing the Surface
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)]">
          About{" "}
          <span className="shimmer-text">Me</span>
        </h2>
        <div
          className="mx-auto mt-4 w-24 h-0.5 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, var(--accent-cyan), transparent)",
            boxShadow: "0 0 10px var(--accent-cyan)",
          }}
        />
        <p className="text-[var(--text-muted)] text-sm mt-4 max-w-md mx-auto">
          A glimpse beneath the surface — who I am, what drives me, and where I&apos;m heading.
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Photo Carousel */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Floating depth rings behind carousel */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              className="w-[110%] h-[110%] rounded-2xl border border-[var(--accent-cyan)] opacity-8"
              animate={{ scale: [1, 1.03, 1], opacity: [0.05, 0.12, 0.05] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <PhotoCarousel />
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="space-y-6"
        >
          {/* Intro */}
          <motion.div
            className="glass rounded-2xl p-6 border border-[var(--glass-border)] relative overflow-hidden"
            whileHover={{ borderColor: "rgba(0,229,255,0.3)", boxShadow: "0 0 30px var(--glow-cyan)" }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-5 -translate-y-8 translate-x-8"
              style={{ background: "var(--accent-cyan)" }}
            />
            <p className="text-[var(--text-secondary)] leading-relaxed text-base relative z-10">
              {ABOUT.intro}
            </p>
          </motion.div>

          {/* Current Roles */}
          <div>
            <h3 className="text-[var(--accent-cyan)] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-2">
              <span className="w-6 h-px bg-[var(--accent-cyan)] opacity-60" />
              Current Roles
            </h3>
            <div className="space-y-2.5">
              {ABOUT.roles.map((role) => (
                <motion.div
                  key={role}
                  whileHover={{ x: 6, borderColor: "rgba(0,229,255,0.3)" }}
                  className="flex items-start gap-3 glass rounded-xl px-4 py-3 border border-[var(--glass-border)] transition-all duration-300"
                >
                  <span className="text-lg mt-0.5 flex-shrink-0">{ROLE_ICONS[role] || "✦"}</span>
                  <span className="text-[var(--text-secondary)] text-sm leading-relaxed">{role}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Future Goal */}
          <div>
            <h3 className="text-[var(--accent-purple)] text-xs font-bold tracking-[0.3em] uppercase mb-3 flex items-center gap-2">
              <span className="w-6 h-px bg-[var(--accent-purple)] opacity-60" />
              Future Vision
            </h3>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed glass rounded-xl px-4 py-3 border border-[var(--glass-border)]">
              {ABOUT.futureGoal}
            </p>
          </div>

          {/* What Makes Me Different */}
          <div>
            <h3 className="text-[var(--accent-aurora)] text-xs font-bold tracking-[0.3em] uppercase mb-3 flex items-center gap-2">
              <span className="w-6 h-px bg-[var(--accent-aurora)] opacity-60" />
              What Sets Me Apart
            </h3>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed glass rounded-xl px-4 py-3 border border-[var(--glass-border)]">
              {ABOUT.differentiator}
            </p>
          </div>

          {/* Passions */}
          <div>
            <h3 className="text-[var(--accent-gold)] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-2">
              <span className="w-6 h-px bg-[var(--accent-gold)] opacity-60" />
              Passions
            </h3>
            <div className="flex flex-wrap gap-2">
              {ABOUT.passions.map((p, i) => (
                <motion.span
                  key={p}
                  whileHover={{ scale: 1.1, y: -3 }}
                  animate={{ y: [0, -2, 0] }}
                  transition={{
                    y: { repeat: Infinity, duration: 3 + i * 0.4, delay: i * 0.5, ease: "easeInOut" },
                  }}
                  className="px-3 py-1.5 rounded-full text-xs font-medium glass cursor-default"
                  style={{
                    border: `1px solid ${PASSION_COLORS[i % PASSION_COLORS.length]}33`,
                    color: PASSION_COLORS[i % PASSION_COLORS.length],
                    boxShadow: `0 0 10px ${PASSION_COLORS[i % PASSION_COLORS.length]}22`,
                  }}
                >
                  {p}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
