import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { NAV_LINKS, PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-accent-gradient flex items-center justify-center text-white font-display font-bold text-xs">
              {PERSONAL_INFO.initials}
            </span>
            <div>
              <p className="font-display font-semibold text-sm text-foreground">
                {PERSONAL_INFO.name}
              </p>
              <p className="text-xs text-muted">
                Software Developer & Data Analyst
              </p>
            </div>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-medium text-muted hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-muted hover:text-foreground hover:border-accent-purple/40 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-muted hover:text-foreground hover:border-accent-blue/40 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-muted hover:text-foreground hover:border-accent-purple/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
          <p>
            © {currentYear} {PERSONAL_INFO.name}. Built with Next.js, TypeScript
            & Tailwind CSS.
          </p>
          <p>{PERSONAL_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
