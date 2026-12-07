"use client";

import React from "react";
import { Briefcase, Calendar, Trophy } from "lucide-react";
import { ACHIEVEMENTS, EXPERIENCES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Internships"
          title="Hands-On Training & Internships"
          description="Structured internship cohorts, practical technical training, and team leadership across hackathons and collaborative initiatives."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Internships timeline */}
          <div className="lg:col-span-8">
            <div className="relative pl-6 sm:pl-8 border-l border-accent-purple/30 space-y-6">
              {EXPERIENCES.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.05}>
                  <div className="relative glass-card rounded-2xl p-6 hover:border-accent-purple/40 transition-colors">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] sm:-left-[39px] top-7 w-3.5 h-3.5 rounded-full ring-4 ring-background ${
                        item.status === "Current"
                          ? "bg-accent-purple"
                          : "bg-accent-blue"
                      }`}
                    />

                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-display font-semibold text-lg text-foreground flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-accent-purple shrink-0" />
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-accent-blue mt-0.5">
                          {item.organization}
                        </p>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border ${
                          item.status === "Current"
                            ? "bg-accent-purple/15 text-accent-purple border-accent-purple/30"
                            : "bg-surface text-muted border-border"
                        }`}
                      >
                        <Calendar className="w-3 h-3" />
                        {item.duration}
                      </span>
                    </div>

                    <ul className="space-y-2 mt-3">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="text-sm text-muted flex items-start gap-2.5 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-purple mt-2 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-border">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-surface/80 text-muted border border-border"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: Achievements & Leadership */}
          <div className="lg:col-span-4 space-y-4">
            <Reveal delay={0.1}>
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-accent-purple/10 border border-accent-purple/25 flex items-center justify-center text-accent-purple">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-foreground">
                      Achievements
                    </h3>
                    <p className="text-xs text-muted">
                      Hackathons & Leadership
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {ACHIEVEMENTS.map((ach) => (
                    <div
                      key={ach.id}
                      className="rounded-xl bg-surface/70 p-4 border border-border space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono text-accent-purple">
                          {ach.role}
                        </span>
                        <span className="text-xs font-mono text-muted">
                          {ach.year}
                        </span>
                      </div>
                      <h4 className="font-display font-semibold text-sm text-foreground">
                        {ach.title}
                      </h4>
                      <p className="text-xs text-muted leading-relaxed">
                        {ach.description}
                      </p>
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
