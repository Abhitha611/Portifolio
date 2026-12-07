import React from "react";

export default function Loading() {
  return (
    <div
      className="min-h-[70vh] flex flex-col items-center justify-center gap-4 px-4"
      role="status"
      aria-live="polite"
    >
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-accent-purple/20" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent-purple border-r-accent-blue animate-spin" />
      </div>
      <p className="text-xs font-mono uppercase tracking-widest text-muted">
        Loading portfolio...
      </p>
    </div>
  );
}
