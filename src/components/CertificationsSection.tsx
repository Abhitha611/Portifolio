"use client";

import React from "react";
import { Award, BadgeCheck } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified Credentials & Training"
          description="Industry-aligned certifications across Python programming, data science, AI/ML, cloud fundamentals, and data engineering."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.05}>
              <div className="glass-card rounded-2xl p-6 h-full flex flex-col justify-between hover:border-accent-blue/40 transition-all duration-300 hover:-translate-y-0.5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-accent-blue/10 border border-accent-blue/25 flex items-center justify-center text-accent-blue">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-surface text-muted border border-border">
                      {cert.category}
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-lg text-foreground leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-accent-purple flex items-center gap-1.5 mt-1.5">
                    <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                    Issued by {cert.issuer}
                  </p>
                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-border">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-surface/80 text-muted border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
