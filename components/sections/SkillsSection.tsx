"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { SKILLS } from "@/lib/constants";

const CATEGORIES = [
  {
    key: "technical" as const,
    label: "Technical",
    icon: "⚡",
    color: "var(--accent-cyan)",
    glow: "var(--glow-cyan)",
    hue: 190,
  },
  {
    key: "research" as const,
    label: "Research",
    icon: "🔬",
    color: "var(--accent-purple)",
    glow: "var(--glow-purple)",
    hue: 270,
  },
  {
    key: "teaching" as const,
    label: "Teaching",
    icon: "📖",
    color: "var(--accent-aurora)",
    glow: "var(--glow-aurora)",
    hue: 150,
  },
  {
    key: "design" as const,
    label: "Design",
    icon: "🎨",
    color: "var(--accent-pink)",
    glow: "rgba(255,110,180,0.2)",
    hue: 330,
  },
];

function SkillOrb({
  name,
  level,
  label,
  color,
  glow,
  index,
  inView,
}: {
  name: string;
  level: number;
  label: string;
  color: string;
  glow: string;
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  // Circumference for the ring progress arc
  const R = 28;
  const circ = 2 * Math.PI * R;
  const progress = circ - (level / 100) * circ;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: 30 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5, type: "spring", stiffness: 120 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col items-center gap-3 group cursor-default"
    >
      {/* Orb with SVG progress ring */}
      <div className="relative">
        {/* Outer ambient glow */}
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{
            boxShadow: hovered
              ? `0 0 40px ${color}, 0 0 80px ${glow}`
              : `0 0 12px ${glow}`,
            scale: hovered ? 1.15 : 1,
          }}
          transition={{ duration: 0.25 }}
          style={{ borderRadius: "50%" }}
        />

        {/* SVG ring */}
        <svg width="72" height="72" className="relative">
          {/* Background ring */}
          <circle
            cx="36" cy="36" r={R}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="3"
          />
          {/* Progress ring */}
          <motion.circle
            cx="36" cy="36" r={R}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={inView ? { strokeDashoffset: progress } : { strokeDashoffset: circ }}
            transition={{ delay: index * 0.08 + 0.3, duration: 1, ease: "easeOut" }}
            style={{ transform: "rotate(-90deg)", transformOrigin: "36px 36px" }}
          />
          {/* Glass center */}
          <circle
            cx="36" cy="36" r="24"
            fill="rgba(4,14,46,0.7)"
          />
          {/* Level text */}
          <text
            x="36" y="41"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={color}
          >
            {level}%
          </text>
        </svg>
      </div>

      {/* Skill name */}
      <div className="text-center">
        <p
          className="text-[var(--text-primary)] text-xs font-semibold leading-tight mb-0.5"
          style={{ maxWidth: 90 }}
        >
          {name}
        </p>
        <p className="text-xs font-medium" style={{ color, opacity: 0.8 }}>
          {label}
        </p>
      </div>

      {/* Hover tooltip */}
      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 5, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute -top-12 left-1/2 -translate-x-1/2 glass-strong rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap z-50 pointer-events-none"
          style={{ border: `1px solid ${color}44`, color }}
        >
          {name} — {level}%
        </motion.div>
      )}
    </motion.div>
  );
}

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<typeof CATEGORIES[number]["key"]>("technical");

  const activeCategory = CATEGORIES.find((c) => c.key === activeTab)!;
  const activeSkills = SKILLS[activeTab] as { name: string; level: number; label: string }[];

  return (
    <section
      id="skills"
      ref={ref}
      className="section-skills relative py-28 px-6 overflow-hidden"
    >
      {/* Ambient constellation particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-px rounded-full"
            style={{
              left: `${(i * 37 + 13) % 100}%`,
              top: `${(i * 53 + 7) % 100}%`,
              background: i % 3 === 0
                ? "var(--accent-cyan)"
                : i % 3 === 1
                ? "var(--accent-purple)"
                : "var(--accent-aurora)",
              width: i % 4 === 0 ? 2 : 1,
              height: i % 4 === 0 ? 2 : 1,
            }}
            animate={{ opacity: [0.1, 0.6, 0.1], scale: [1, 1.8, 1] }}
            transition={{
              repeat: Infinity,
              duration: 3 + (i % 4),
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-14 relative z-10"
      >
        <p className="text-[var(--accent-aurora)] text-xs tracking-[0.4em] uppercase mb-3">
          School of Spirit Fish
        </p>
        <h2 className="text-4xl md:text-5xl font-bold">
          My <span className="shimmer-text">Skills</span>
        </h2>
        <div
          className="mx-auto mt-4 w-24 h-0.5 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, var(--accent-cyan), transparent)",
          }}
        />
      </motion.div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat.key}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(cat.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                activeTab === cat.key
                  ? "text-[var(--bg-deep)]"
                  : "glass text-[var(--text-secondary)] border-[var(--glass-border)] hover:border-opacity-80"
              }`}
              style={
                activeTab === cat.key
                  ? {
                      background: `linear-gradient(135deg, ${cat.color}, ${cat.color}bb)`,
                      borderColor: cat.color,
                      boxShadow: `0 0 20px ${cat.glow}`,
                    }
                  : {}
              }
            >
              <span>{cat.icon}</span>
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Constellation Orbs */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-14"
        >
          {/* Connecting lines between orbs */}
          <div className="relative">
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-15"
              preserveAspectRatio="none"
            >
              {activeSkills.map((_, i) => {
                if (i >= activeSkills.length - 1) return null;
                const cols = 4;
                const x1 = ((i % cols) + 0.5) / cols * 100;
                const y1 = (Math.floor(i / cols) + 0.5) / Math.ceil(activeSkills.length / cols) * 100;
                const x2 = (((i + 1) % cols) + 0.5) / cols * 100;
                const y2 = (Math.floor((i + 1) / cols) + 0.5) / Math.ceil(activeSkills.length / cols) * 100;
                return (
                  <line
                    key={i}
                    x1={`${x1}%`} y1={`${y1}%`}
                    x2={`${x2}%`} y2={`${y2}%`}
                    stroke={activeCategory.color}
                    strokeWidth="0.5"
                  />
                );
              })}
            </svg>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-8 justify-items-center relative">
              {activeSkills.map((skill, i) => (
                <div key={skill.name} className="relative">
                  <SkillOrb
                    {...skill}
                    color={activeCategory.color}
                    glow={activeCategory.glow}
                    index={i}
                    inView={inView}
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tools — Floating spirit fish clusters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <p className="text-[var(--text-muted)] text-xs tracking-[0.3em] uppercase mb-5">
            ✦ Daily Tools
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {SKILLS.tools.map((tool, i) => (
              <motion.span
                key={tool}
                whileHover={{ scale: 1.12, y: -4, boxShadow: "0 0 20px var(--glow-cyan)" }}
                animate={{
                  y: [0, -4, 0],
                }}
                transition={{
                  y: {
                    repeat: Infinity,
                    duration: 3 + i * 0.4,
                    delay: i * 0.6,
                    ease: "easeInOut",
                  },
                }}
                className="glass px-5 py-2.5 rounded-full text-sm text-[var(--accent-cyan)] border border-[var(--glass-border)] font-medium cursor-default"
                style={{ boxShadow: "0 0 10px var(--glow-cyan)" }}
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
