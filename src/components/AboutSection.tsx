"use client";

import React from "react";
import {
  Award,
  BarChart3,
  Code2,
  GraduationCap,
  Lightbulb,
  MapPin,
  Users,
} from "lucide-react";
import {
  ABOUT_HIGHLIGHTS,
  EDUCATION,
  PERSONAL_INFO,
} from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const ICON_MAP = {
  Code2,
  BarChart3,
  Lightbulb,
  Users,
} as const;

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About & Education"
          title="Engineering Mindset. Analytical Clarity."
          description={PERSONAL_INFO.aboutSummary}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Core strengths */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="glass-card rounded-2xl p-6 h-full hover:border-accent-purple/40 transition-all duration-300 hover:-translate-y-0.5">
                    <div className="w-10 h-10 rounded-xl bg-accent-purple/10 border border-accent-purple/25 flex items-center justify-center text-accent-purple mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Right: Education Timeline */}
          <div id="education" className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="glass-card rounded-2xl p-6 sm:p-7 relative overflow-hidden">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent-blue/10 border border-accent-blue/25 flex items-center justify-center text-accent-blue">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-foreground">
                      Education Timeline
                    </h3>
                    <p className="text-xs text-muted">Academic Foundation</p>
                  </div>
                </div>

                <div className="relative pl-6 border-l border-accent-purple/30 space-y-6">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-accent-gradient ring-4 ring-background"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-accent-purple/15 text-accent-purple border border-accent-purple/30">
                          {edu.year}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-accent-blue bg-accent-blue/10 border border-accent-blue/25 px-2.5 py-0.5 rounded-full">
                          <Award className="w-3.5 h-3.5" />
                          {edu.score}
                        </span>
                      </div>

                      <h4 className="font-display font-semibold text-base text-foreground">
                        {edu.degree} — {edu.field}
                      </h4>
                      <p className="text-sm font-medium text-foreground/85 mt-1">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-muted flex items-center gap-1 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-accent-purple shrink-0" />
                        {edu.location}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {edu.highlights.map((point) => (
                          <li
                            key={point}
                            className="text-xs sm:text-sm text-muted flex items-start gap-2 leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent-purple mt-2 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
