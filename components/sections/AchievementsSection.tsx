"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ACHIEVEMENTS, CONTENT_CREATION } from "@/lib/constants";

// Animated constellation lines connecting the stars
function ConstellationLines({ inView }: { inView: boolean }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="none"
      style={{ zIndex: 0 }}
    >
      <defs>
        <filter id="glow-line">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Constellation connection lines */}
      {[
        { x1: "10%", y1: "30%", x2: "35%", y2: "20%", color: "#00e5ff" },
        { x1: "35%", y1: "20%", x2: "60%", y2: "28%", color: "#10b981" },
        { x1: "60%", y1: "28%", x2: "82%", y2: "20%", color: "#f59e0b" },
        { x1: "10%", y1: "30%", x2: "35%", y2: "70%", color: "#00e5ff" },
        { x1: "35%", y1: "70%", x2: "60%", y2: "28%", color: "#a78bfa" },
        { x1: "60%", y1: "28%", x2: "35%", y2: "70%", color: "#a78bfa" },
      ].map((line, i) => (
        <motion.line
          key={i}
          x1={line.x1} y1={line.y1}
          x2={line.x2} y2={line.y2}
          stroke={line.color}
          strokeWidth="0.5"
          strokeOpacity={0.25}
          filter="url(#glow-line)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.5, delay: i * 0.2, ease: "easeOut" }}
        />
      ))}
      {/* Tiny star nodes at intersections */}
      {[
        { cx: "10%", cy: "30%", color: "#00e5ff" },
        { cx: "35%", cy: "20%", color: "#10b981" },
        { cx: "60%", cy: "28%", color: "#f59e0b" },
        { cx: "82%", cy: "20%", color: "#a78bfa" },
        { cx: "35%", cy: "70%", color: "#ff6eb4" },
      ].map((dot, i) => (
        <motion.circle
          key={i}
          cx={dot.cx} cy={dot.cy} r="2"
          fill={dot.color}
          initial={{ opacity: 0, r: 0 }}
          animate={inView ? { opacity: 0.6, r: 2 } : {}}
          transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
        />
      ))}
    </svg>
  );
}

function AchievementCard({
  achievement,
  index,
  inView,
}: {
  achievement: typeof ACHIEVEMENTS[number];
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.85 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6, type: "spring", stiffness: 100 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group"
    >
      <motion.div
        animate={{
          boxShadow: hovered
            ? `0 0 60px ${achievement.color}55, 0 0 120px ${achievement.color}22`
            : `0 0 20px ${achievement.color}22`,
          borderColor: hovered ? `${achievement.color}88` : `${achievement.color}33`,
          y: hovered ? -8 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="glass rounded-2xl p-6 border h-full cursor-default overflow-hidden relative"
      >
        {/* Corner ambient glow */}
        <div
          className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 -translate-y-12 translate-x-12 pointer-events-none"
          style={{ background: achievement.color }}
        />
        <div
          className="absolute bottom-0 left-0 w-20 h-20 rounded-full opacity-5 translate-y-8 -translate-x-8 pointer-events-none"
          style={{ background: achievement.color }}
        />

        {/* Category label */}
        <p
          className="text-xs font-bold tracking-[0.3em] uppercase mb-4"
          style={{ color: achievement.color }}
        >
          ✦ {achievement.category}
        </p>

        {/* Icon + Stat Row */}
        <div className="flex items-center gap-4 mb-5">
          {/* Pulsing orb */}
          <motion.div
            animate={{
              scale: hovered ? 1.15 : [1, 1.08, 1],
              boxShadow: hovered
                ? `0 0 30px ${achievement.color}, 0 0 60px ${achievement.color}66`
                : `0 0 15px ${achievement.color}88`,
            }}
            transition={
              hovered
                ? { duration: 0.25 }
                : { repeat: Infinity, duration: 3, delay: index * 0.4 }
            }
            className="w-16 h-16 rounded-full flex items-center justify-center text-3xl flex-shrink-0 glass"
            style={{ border: `2px solid ${achievement.color}66` }}
          >
            {achievement.icon}
          </motion.div>

          {/* Stat */}
          <div>
            <motion.p
              className="font-bold text-4xl leading-none"
              style={{ color: achievement.color }}
              animate={{ opacity: hovered ? 1 : 0.85 }}
            >
              {achievement.stat}
            </motion.p>
            <p className="text-[var(--text-muted)] text-xs mt-1 tracking-widest uppercase">
              {achievement.statLabel}
            </p>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-[var(--text-primary)] font-bold text-base leading-snug mb-2">
          {achievement.title}
        </h3>

        {/* Subtitle — appears more on hover */}
        <motion.p
          className="text-[var(--text-muted)] text-xs leading-relaxed"
          animate={{ opacity: hovered ? 1 : 0.6 }}
        >
          {achievement.subtitle}
        </motion.p>

        {/* Bottom glow line */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${achievement.color}, transparent)` }}
          animate={{ opacity: hovered ? 1 : 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function AchievementsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="achievements"
      ref={ref}
      className="section-achieve relative py-28 px-6 overflow-hidden"
    >
      {/* Deep sea ambient glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-5"
          style={{
            background: "radial-gradient(circle, #00e5ff, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-4"
          style={{
            background: "radial-gradient(circle, #7c3aed, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      {/* Constellation background lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <ConstellationLines inView={inView} />
      </div>

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 relative z-10"
      >
        <p className="text-[var(--accent-aurora)] text-xs tracking-[0.4em] uppercase mb-3">
          The Constellation Hall
        </p>
        <h2 className="text-4xl md:text-5xl font-bold">
          <span className="shimmer-text">Achievements</span>
        </h2>
        <div
          className="mx-auto mt-4 w-24 h-0.5 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, var(--accent-gold), transparent)",
            boxShadow: "0 0 12px var(--accent-gold)",
          }}
        />
        <p className="text-[var(--text-muted)] text-sm mt-4 max-w-lg mx-auto">
          Each star a milestone — a constellation forged from curiosity and determination.
        </p>
      </motion.div>

      {/* Achievement Cards — 5 in a responsive constellation grid */}
      <div className="max-w-5xl mx-auto relative z-10 mb-16">
        {/* Top row — 3 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {ACHIEVEMENTS.slice(0, 3).map((a, i) => (
            <AchievementCard key={a.id} achievement={a} index={i} inView={inView} />
          ))}
        </div>
        {/* Bottom row — 2 cards centered */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {ACHIEVEMENTS.slice(3).map((a, i) => (
            <AchievementCard key={a.id} achievement={a} index={i + 3} inView={inView} />
          ))}
        </div>
      </div>

      {/* Content Creation — Threads Centerpiece */}
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.7 }}
        >
          <div
            className="glass rounded-2xl p-8 border relative overflow-hidden text-center"
            style={{
              borderColor: "rgba(255,110,180,0.3)",
              boxShadow: "0 0 60px rgba(255,110,180,0.12), 0 0 120px rgba(255,110,180,0.05)",
            }}
          >
            {/* Ambient glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at 50% 0%, rgba(255,110,180,0.08) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10">
              <p className="text-[var(--accent-pink)] text-xs tracking-[0.4em] uppercase mb-3 font-bold">
                ✦ Content Creation
              </p>
              <div className="text-5xl mb-3">🧵</div>
              <h3 className="text-[var(--text-primary)] font-bold text-2xl mb-1">
                Threads Creator
              </h3>
              <p className="text-[var(--accent-pink)] text-sm font-medium mb-8">
                {CONTENT_CREATION.platform} — {CONTENT_CREATION.topics.join(", ")}
              </p>

              {/* Stats Row */}
              <div className="flex justify-center gap-12 mb-8 flex-wrap">
                {[
                  { value: CONTENT_CREATION.followers, label: "Followers" },
                  { value: CONTENT_CREATION.totalViews, label: "Total Views" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <motion.p
                      className="text-4xl font-bold shimmer-text"
                      animate={inView ? { opacity: 1 } : { opacity: 0 }}
                    >
                      {stat.value}
                    </motion.p>
                    <p className="text-[var(--text-muted)] text-xs mt-1 tracking-widest uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Best post */}
              <div
                className="rounded-xl p-4 mb-6 text-sm italic"
                style={{
                  background: "rgba(255,110,180,0.08)",
                  border: "1px solid rgba(255,110,180,0.2)",
                  color: "var(--text-secondary)",
                }}
              >
                🏆 Best performing: &ldquo;{CONTENT_CREATION.bestContent}&rdquo;
              </div>

              <motion.a
                href={CONTENT_CREATION.profileLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,110,180,0.4)" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, rgba(255,110,180,0.25), rgba(124,58,237,0.25))",
                  border: "1px solid rgba(255,110,180,0.5)",
                  color: "var(--accent-pink)",
                }}
              >
                Follow on Threads →
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
