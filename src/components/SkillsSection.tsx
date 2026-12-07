"use client";

import React from "react";
import {
  Cloud,
  Cpu,
  Globe,
  Layers,
  LineChart,
  Terminal,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const SKILL_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Terminal,
  LineChart,
  Globe,
  Layers,
  Cloud,
  Cpu,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Technologies I Work With"
          description="A practical stack bridging Python and SQL analytics, BI visualization, modern web interfaces, and Microsoft Power Platform."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = SKILL_ICON_MAP[category.icon] ?? Terminal;
            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <div className="glass-card rounded-2xl p-6 h-full flex flex-col justify-between hover:border-accent-purple/40 transition-all duration-300 hover:-translate-y-0.5 group">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-accent-gradient/15 border border-accent-purple/25 flex items-center justify-center text-accent-purple group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-semibold text-lg text-foreground">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted mb-5 leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-surface/80 text-foreground/90 border border-border hover:border-accent-purple/40 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
