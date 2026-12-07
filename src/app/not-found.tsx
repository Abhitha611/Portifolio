import React from "react";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-24">
      <div className="glass-card rounded-3xl p-8 sm:p-12 max-w-lg w-full text-center space-y-6">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-accent-purple/10 text-accent-purple border border-accent-purple/30">
          404 • Page Not Found
        </span>

        <h1 className="font-display text-5xl sm:text-6xl font-bold gradient-text">
          404
        </h1>

        <div className="space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-foreground">
            This route does not exist
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            The page you requested may have been moved or does not exist. Head
            back to the portfolio overview to explore projects and skills.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-accent-gradient text-white shadow-glow hover:opacity-95 transition-opacity"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold glass-card text-foreground hover:border-accent-purple/40 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
