"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden"
    >
      {/* Subtle animated ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-accent-purple/15 blur-[120px] animate-pulse-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 right-1/5 w-80 h-80 rounded-full bg-accent-blue/15 blur-[120px] animate-pulse-slow"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium glass-card text-foreground border border-accent-purple/30">
                <Sparkles className="w-3.5 h-3.5 text-accent-purple" />
                {PERSONAL_INFO.availability}
              </span>
            </motion.div>

            <motion.div {...fadeUp(0.08)} className="space-y-3">
              <p className="text-base sm:text-lg font-mono text-accent-purple">
                {PERSONAL_INFO.greeting}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
                {PERSONAL_INFO.name.split(" ")[0]}{" "}
                <span className="gradient-text">
                  {PERSONAL_INFO.name.split(" ")[1]}
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-foreground/90">
                {PERSONAL_INFO.headline}
              </p>
            </motion.div>

            <motion.p
              {...fadeUp(0.16)}
              className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl"
            >
              {PERSONAL_INFO.heroIntro}
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-accent-gradient text-white shadow-glow hover:opacity-95 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple"
              >
                View My Projects
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.resumePath}
                download="Abhitha_Polupe_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold glass-card text-foreground hover:border-accent-purple/50 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple"
              >
                <Download className="w-4 h-4 text-accent-purple" />
                Download Resume
              </a>
            </motion.div>

            <motion.div
              {...fadeUp(0.32)}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg glass-card text-sm text-muted hover:text-foreground hover:border-accent-purple/40 transition-colors"
              >
                <Github className="w-4 h-4 text-accent-purple" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg glass-card text-sm text-muted hover:text-foreground hover:border-accent-blue/40 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-accent-blue" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg glass-card text-sm text-muted hover:text-foreground hover:border-accent-purple/40 transition-colors"
              >
                <Mail className="w-4 h-4 text-accent-purple" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right column: Developer profile card */}
          <motion.div
            {...fadeUp(0.2)}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-accent-gradient opacity-20 blur-xl"
              />
              <div className="relative glass-card rounded-3xl p-6 space-y-5 shadow-glow">
                <div className="relative aspect-square w-full max-w-[260px] mx-auto rounded-2xl overflow-hidden border border-white/10">
                  <Image
                    src="/images/profile-placeholder.svg"
                    alt="Abhitha Polupe profile placeholder"
                    width={400}
                    height={400}
                    priority
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display font-semibold text-foreground">
                        {PERSONAL_INFO.name}
                      </p>
                      <p className="text-xs text-muted flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-accent-purple shrink-0" />
                        West Godavari, AP
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-accent-purple/15 text-accent-purple border border-accent-purple/30">
                      B.Tech CSE
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-border">
                    <div className="rounded-xl bg-surface/60 p-3 border border-border">
                      <p className="text-[11px] uppercase tracking-wider text-muted font-mono">
                        Academic Score
                      </p>
                      <p className="font-display font-bold text-base text-foreground mt-0.5">
                        8.67 CGPA (82%)
                      </p>
                    </div>
                    <div className="rounded-xl bg-surface/60 p-3 border border-border">
                      <p className="text-[11px] uppercase tracking-wider text-muted font-mono">
                        Core Focus
                      </p>
                      <p className="font-display font-bold text-base text-foreground mt-0.5">
                        Dev & Analytics
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {["Python", "SQL", "Power BI", "React.js", "AWS"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-surface/80 text-muted border border-border"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
