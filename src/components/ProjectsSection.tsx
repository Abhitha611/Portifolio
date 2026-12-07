"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  X,
} from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const CATEGORIES = [
  "All",
  "Machine Learning & Python",
  "Microsoft Power Platform",
  "Data Analytics & BI",
  "Web Development",
] as const;

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected Engineering & Data Work"
            description="Practical applications spanning machine learning prediction, BI analytics, workflow automation, and sustainable e-commerce."
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 mb-4 md:mb-12"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple ${
                    active
                      ? "bg-accent-gradient text-white shadow-sm"
                      : "glass-card text-muted hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06}>
              <article className="glass-card rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between hover:border-accent-purple/45 transition-all duration-300 hover:-translate-y-1 group">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border ${
                        project.accentColor === "purple"
                          ? "bg-accent-purple/10 text-accent-purple border-accent-purple/30"
                          : "bg-accent-blue/10 text-accent-blue border-accent-blue/30"
                      }`}
                    >
                      <FolderGit2 className="w-3.5 h-3.5" />
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-muted">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground group-hover:text-accent-purple transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-muted mt-1">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm text-muted leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-5 space-y-2">
                    <p className="text-xs font-mono uppercase tracking-wider text-foreground/80">
                      Key Highlights
                    </p>
                    <ul className="space-y-1.5">
                      {project.keyFeatures.slice(0, 3).map((feature) => (
                        <li
                          key={feature}
                          className="text-xs sm:text-sm text-muted flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent-purple mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-border space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-surface/80 text-muted border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-accent-gradient text-white hover:opacity-95 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      Case Study
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold glass-card text-foreground hover:border-accent-purple/40 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        GitHub Repo
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold glass-card text-foreground hover:border-accent-blue/40 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card bg-background rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-accent-purple/30"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-accent-purple uppercase tracking-wider">
                    {activeProject.category} • {activeProject.year}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl font-bold text-foreground mt-1"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="text-sm text-muted">{activeProject.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-muted hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm leading-relaxed">
                <div>
                  <h4 className="font-display font-semibold text-foreground mb-1">
                    Project Overview
                  </h4>
                  <p className="text-muted">{activeProject.overview}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-surface/70 p-4 border border-border">
                    <h4 className="font-display font-semibold text-foreground mb-1.5">
                      Problem Statement
                    </h4>
                    <p className="text-muted text-xs sm:text-sm">
                      {activeProject.problemStatement}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-surface/70 p-4 border border-border">
                    <h4 className="font-display font-semibold text-foreground mb-1.5">
                      Solution Architecture
                    </h4>
                    <p className="text-muted text-xs sm:text-sm">
                      {activeProject.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-display font-semibold text-foreground mb-2">
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.keyFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-muted"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent-purple mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display font-semibold text-foreground mb-2">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-mono bg-surface text-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-accent-gradient text-white"
                    >
                      <Github className="w-4 h-4" />
                      View Source on GitHub
                    </a>
                  )}
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold glass-card text-foreground"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Open Live Demo
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-muted hover:text-foreground"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
