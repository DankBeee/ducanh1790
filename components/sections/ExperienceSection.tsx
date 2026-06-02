"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { EXPERIENCE } from "@/lib/constants";

// Depth pressure label that appears on the timeline spine
function DepthMarker({ depth, label, inView, delay }: {
  depth: string;
  label: string;
  inView: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="absolute left-0 md:left-1/2 -translate-x-full md:-translate-x-[calc(100%+24px)] flex items-center gap-2 select-none pointer-events-none"
      style={{ top: depth }}
    >
      <span className="text-[var(--text-muted)] text-[10px] tracking-widest font-mono opacity-40">
        {label}
      </span>
      <span className="w-3 h-px bg-[var(--text-muted)] opacity-20" />
    </motion.div>
  );
}

export default function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [flipped, setFlipped] = useState<number | null>(null);

  return (
    <section
      id="experience"
      ref={ref}
      className="section-experience relative py-28 px-6 overflow-hidden"
    >
      {/* Animated ocean current lines — now multi-layered */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px"
            style={{
              top: `${15 + i * 15}%`,
              left: 0,
              right: 0,
              opacity: 0.06 + (i % 3) * 0.02,
              background: i % 2 === 0
                ? "linear-gradient(90deg, transparent, var(--accent-cyan), var(--accent-purple), transparent)"
                : "linear-gradient(90deg, transparent, var(--accent-aurora), transparent)",
            }}
            animate={{ x: i % 2 === 0 ? ["-100%", "100%"] : ["100%", "-100%"] }}
            transition={{
              repeat: Infinity,
              duration: 10 + i * 2.5,
              ease: "linear",
              delay: i * 1.2,
            }}
          />
        ))}

        {/* Rising bubble particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`bubble-${i}`}
            className="absolute rounded-full border border-[var(--accent-cyan)]"
            style={{
              width: 3 + (i % 4),
              height: 3 + (i % 4),
              left: `${(i * 23 + 11) % 90}%`,
              bottom: "10%",
              opacity: 0.15,
            }}
            animate={{ y: [0, -600], opacity: [0.15, 0] }}
            transition={{
              repeat: Infinity,
              duration: 8 + i * 1.5,
              delay: i * 2,
              ease: "easeOut",
            }}
          />
        ))}

        {/* Depth pressure ambient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(0,0,60,0.15) 50%, rgba(0,0,40,0.3) 100%)",
          }}
        />
      </div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-20 relative z-10"
      >
        <p className="text-[var(--accent-aurora)] text-xs tracking-[0.4em] uppercase mb-3">
          The Deep Current
        </p>
        <h2 className="text-4xl md:text-5xl font-bold">
          <span className="shimmer-text">Experience</span>
        </h2>
        <div
          className="mx-auto mt-4 w-24 h-0.5 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, var(--accent-cyan), transparent)",
          }}
        />
        <p className="text-[var(--text-muted)] text-sm mt-4">
          Diving deeper — each milestone a new depth reached.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="max-w-3xl mx-auto relative z-10">
        {/* Vertical spine — the deep current */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 flex flex-col items-center">
          {/* Main glowing line */}
          <motion.div
            initial={{ scaleY: 0, originY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            className="absolute top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(180deg, var(--accent-cyan) 0%, var(--accent-purple) 40%, var(--accent-pink) 70%, var(--accent-aurora) 100%)",
              boxShadow: "0 0 12px var(--accent-cyan)",
              transformOrigin: "top",
            }}
          />
          {/* Flowing light particle on the line */}
          <motion.div
            animate={{ y: ["0%", "100%"] }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="absolute top-0 w-1 h-8 rounded-full"
            style={{
              background: "linear-gradient(180deg, transparent, var(--accent-cyan), transparent)",
              boxShadow: "0 0 8px var(--accent-cyan)",
            }}
          />
        </div>

        {/* Depth markers */}
        <DepthMarker depth="5%" label="SURFACE" inView={inView} delay={0.3} />
        <DepthMarker depth="50%" label="MID DEPTH" inView={inView} delay={0.5} />
        <DepthMarker depth="90%" label="THE DEEP" inView={inView} delay={0.7} />

        {/* Experience entries */}
        {EXPERIENCE.map((exp, i) => {
          const isRight = i % 2 === 0;
          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: isRight ? 60 : -60, y: 20 }}
              animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ delay: i * 0.3, duration: 0.8, ease: "easeOut" }}
              className={`relative flex items-start mb-20 ${
                isRight ? "md:flex-row" : "md:flex-row-reverse"
              } flex-col pl-16 md:pl-0`}
            >
              {/* Timeline orb connector */}
              <motion.div
                className="absolute left-[18px] md:left-1/2 top-6 w-6 h-6 rounded-full -translate-x-1/2 flex items-center justify-center z-10"
                style={{
                  background: exp.color,
                  boxShadow: `0 0 20px ${exp.color}, 0 0 50px ${exp.color}55`,
                }}
                animate={{
                  boxShadow: [
                    `0 0 15px ${exp.color}, 0 0 30px ${exp.color}55`,
                    `0 0 25px ${exp.color}, 0 0 60px ${exp.color}66`,
                    `0 0 15px ${exp.color}, 0 0 30px ${exp.color}55`,
                  ],
                }}
                transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.4 }}
              >
                <span className="text-[9px]">{exp.icon}</span>
              </motion.div>

              {/* Depth line from orb */}
              {i < EXPERIENCE.length - 1 && (
                <div
                  className="absolute left-[23px] md:left-1/2 top-12 h-[calc(100%+44px)] w-px opacity-20"
                  style={{
                    background: `linear-gradient(180deg, ${exp.color}, transparent)`,
                    transform: "translateX(-50%)",
                  }}
                />
              )}

              {/* Card */}
              <div
                className={`w-full md:w-[calc(50%-36px)] ${
                  isRight ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  onClick={() => setFlipped(flipped === exp.id ? null : exp.id)}
                  className="glass rounded-2xl p-6 border border-[var(--glass-border)] cursor-pointer transition-all duration-300 relative overflow-hidden"
                  style={
                    flipped === exp.id
                      ? {
                          borderColor: exp.color,
                          boxShadow: `0 0 40px ${exp.color}33, 0 8px 32px rgba(0,0,0,0.3)`,
                        }
                      : {
                          boxShadow: `0 4px 24px rgba(0,0,0,0.2)`,
                        }
                  }
                >
                  {/* Glow corner */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-8 -translate-y-10 translate-x-10 pointer-events-none"
                    style={{ background: exp.color }}
                  />

                  {/* Depth badge */}
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{exp.icon}</span>
                    <div className="flex flex-col items-end gap-1">
                      <span
                        className="text-xs font-medium px-3 py-1 rounded-full"
                        style={{
                          background: `${exp.color}22`,
                          color: exp.color,
                          border: `1px solid ${exp.color}44`,
                        }}
                      >
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-[var(--text-primary)] font-bold text-lg mb-1 leading-tight">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-semibold mb-5" style={{ color: exp.color }}>
                    {exp.org}
                  </p>

                  {flipped === exp.id ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-3 font-semibold">
                        ▸ Responsibilities
                      </p>
                      <ul className="space-y-2 mb-5">
                        {exp.responsibilities.map((r) => (
                          <li
                            key={r}
                            className="text-[var(--text-secondary)] text-sm flex items-start gap-2"
                          >
                            <span style={{ color: exp.color }} className="mt-0.5 flex-shrink-0">▸</span>
                            {r}
                          </li>
                        ))}
                      </ul>
                      <motion.div
                        className="rounded-xl p-4 text-sm font-medium flex items-start gap-2"
                        style={{
                          background: `${exp.color}18`,
                          border: `1px solid ${exp.color}33`,
                          color: "var(--text-primary)",
                        }}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15 }}
                      >
                        <span>🏆</span>
                        <span>{exp.achievement}</span>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.p
                      className="text-[var(--text-muted)] text-xs flex items-center gap-1.5"
                      animate={{ opacity: [0.5, 0.8, 0.5] }}
                      transition={{ repeat: Infinity, duration: 2.5 }}
                    >
                      <span>🔍</span> Click to dive deeper
                    </motion.p>
                  )}

                  {/* Bottom glow accent */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-px"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${exp.color}66, transparent)`,
                    }}
                  />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
