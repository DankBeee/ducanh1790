"use client";
import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import AchievementsSection from "@/components/sections/AchievementsSection";

import ContactSection from "@/components/sections/ContactSection";

// Dynamic imports — no SSR for canvas components
const StarryBackground = dynamic(() => import("@/components/canvas/StarryBackground"), {
  ssr: false,
});
const SpiritFish = dynamic(() => import("@/components/canvas/SpiritFish"), {
  ssr: false,
});
const NeonWhale = dynamic(() => import("@/components/canvas/NeonWhale"), {
  ssr: false,
});
const Jellyfish = dynamic(() => import("@/components/canvas/Jellyfish"), {
  ssr: false,
});
const CursorTrail = dynamic(() => import("@/components/ui/CursorTrail"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* ── LIVING WORLD CANVAS LAYERS ─────────────────────── */}
      {/* z-0: Stars, nebula, aurora */}
      <StarryBackground />
      {/* z-10: Spirit fish school */}
      <SpiritFish />
      {/* z-15: Jellyfish */}
      <Jellyfish />
      {/* z-20: Neon whales */}
      <NeonWhale />
      {/* z-9997-9999: Custom cursor */}
      <CursorTrail />

      {/* ── NAVIGATION ─────────────────────────────────────── */}
      {/* z-200 */}
      <Navbar />

      {/* ── CONTENT SECTIONS ───────────────────────────────── */}
      {/* All sections sit on z-30+ so they appear above canvas */}
      <div className="relative z-30">
        {/* 1. The Celestial Surface */}
        <HeroSection />

        {/* 2. Crossing the Surface */}
        <AboutSection />

        {/* 3. School of Spirit Fish */}
        <SkillsSection />

        {/* 4. The Deep Current */}
        <ExperienceSection />

        {/* 5. The Constellation Hall */}
        <AchievementsSection />


        {/* 7. The City Beneath The Sea */}
        <ContactSection />
      </div>
    </main>
  );
}
