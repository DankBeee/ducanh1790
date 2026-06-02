"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { RESEARCH } from "@/lib/constants";

const STATUS_STYLES = {
  published: { color: "var(--accent-aurora)", label: "Published", icon: "📗" },
  "in-progress": { color: "var(--accent-gold)", label: "In Progress", icon: "🔬" },
  planned: { color: "var(--accent-purple)", label: "Planned", icon: "🌱" },
};

export default function ResearchSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section
      id="research"
      ref={ref}
      className="section-research relative py-28 px-6 overflow-hidden"
    >
      {/* Temple gate silhouette */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none select-none">
        <svg width="600" height="120" viewBox="0 0 600 120" fill="none" opacity="0.06">
          <rect x="80" y="20" width="20" height="100" fill="var(--accent-purple)" />
          <rect x="500" y="20" width="20" height="100" fill="var(--accent-purple)" />
          <rect x="50" y="15" width="500" height="18" rx="4" fill="var(--accent-purple)" />
          <rect x="70" y="40" width="460" height="10" rx="3" fill="var(--accent-purple)" />
          <rect x="90" y="50" width="10" height="40" fill="var(--accent-purple)" />
          <rect x="500" y="50" width="10" height="40" fill="var(--accent-purple)" />
          <path d="M300 0 L340 20 H260 Z" fill="var(--accent-purple)" />
          <circle cx="300" cy="10" r="6" fill="var(--accent-cyan)" />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-16"
      >
        <p className="text-[var(--accent-aurora)] text-xs tracking-[0.4em] uppercase mb-3">
          Temple of Knowledge
        </p>
        <h2 className="text-4xl md:text-5xl font-bold">
          <span className="shimmer-text">Research</span>
        </h2>
        <div
          className="mx-auto mt-4 w-24 h-0.5 rounded-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--accent-purple), transparent)",
          }}
        />
        <p className="text-[var(--text-muted)] text-sm mt-4 max-w-lg mx-auto">
          Exploring the frontiers of knowledge through rigorous methodology and intellectual curiosity.
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto space-y-6">
        {RESEARCH.map((item, i) => {
          const status = STATUS_STYLES[item.status];
          const isOpen = expanded === i;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <motion.div
                onClick={() => setExpanded(isOpen ? null : i)}
                whileHover={{ scale: 1.01 }}
                className="glass rounded-2xl border border-[var(--glass-border)] overflow-hidden cursor-pointer transition-all duration-300"
                style={isOpen ? { borderColor: status.color, boxShadow: `0 0 30px ${status.color}22` } : {}}
              >
                {/* Header */}
                <div className="p-6 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <span className="text-2xl mt-0.5">{status.icon}</span>
                    <div className="flex-1">
                      <h3 className="text-[var(--text-primary)] font-bold text-lg mb-2 leading-tight">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span
                          className="text-xs font-medium px-3 py-1 rounded-full"
                          style={{
                            background: `${status.color}22`,
                            color: status.color,
                            border: `1px solid ${status.color}44`,
                          }}
                        >
                          {status.label}
                        </span>
                        <span className="text-[var(--text-muted)] text-xs">
                          {item.methodology}
                        </span>
                      </div>
                    </div>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    className="text-[var(--text-muted)] text-lg mt-1 flex-shrink-0"
                  >
                    ↓
                  </motion.span>
                </div>

                {/* Expandable content */}
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="px-6 pb-6 space-y-4 border-t border-[var(--glass-border)] pt-4">
                    <div>
                      <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-1 font-semibold">
                        Findings
                      </p>
                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                        {item.findings}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-1 font-semibold">
                        Contributions
                      </p>
                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                        {item.contributions}
                      </p>
                    </div>
                    {item.publicationLink && item.publicationLink !== "#" && (
                      <a
                        href={item.publicationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-200"
                        style={{ color: status.color }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        View Publication →
                      </a>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          );
        })}

        {/* Add more CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="glass rounded-2xl border border-dashed border-[var(--glass-border)] p-8 text-center"
        >
          <div className="text-4xl mb-3">🌱</div>
          <p className="text-[var(--text-muted)] text-sm">
            More research coming soon — the temple grows with knowledge.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
