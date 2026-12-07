"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; text: string }
  | { type: "error"; text: string; unconfigured?: boolean };

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || "Portfolio Inquiry"
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: "submitting" });

    const publicFormspree = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

    try {
      const targetUrl = publicFormspree || "/api/contact";
      const response = await fetch(targetUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
        unconfigured?: boolean;
      };

      if (!response.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            "Unable to deliver your message right now. Please email directly below.",
          unconfigured: Boolean(data.unconfigured),
        });
        return;
      }

      setStatus({
        type: "success",
        text:
          data.message ||
          "Thank you for reaching out! Your message has been sent.",
      });
      setForm(INITIAL_FORM);
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending message. Please try again or use direct email.",
      });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something Great Together."
          description="Looking for a motivated Software Developer or Data Analyst intern/fresher? Send a message or connect directly via email, LinkedIn, or GitHub."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct contact info */}
          <div className="lg:col-span-5 space-y-4">
            <Reveal>
              <div className="glass-card rounded-2xl p-6 space-y-5">
                <h3 className="font-display font-semibold text-lg text-foreground">
                  Direct Contact Details
                </h3>

                <div className="space-y-4">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="flex items-start gap-3.5 p-3 rounded-xl bg-surface/60 border border-border hover:border-accent-purple/40 transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-accent-purple/10 text-accent-purple flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-muted">Email</p>
                      <p className="text-sm font-medium text-foreground truncate group-hover:text-accent-purple transition-colors">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-start gap-3.5 p-3 rounded-xl bg-surface/60 border border-border hover:border-accent-blue/40 transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-accent-blue/10 text-accent-blue flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-muted">Phone</p>
                      <p className="text-sm font-medium text-foreground group-hover:text-accent-blue transition-colors">
                        {PERSONAL_INFO.phone}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 p-3 rounded-xl bg-surface/60 border border-border">
                    <div className="w-9 h-9 rounded-lg bg-accent-purple/10 text-accent-purple flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-muted">Location</p>
                      <p className="text-sm font-medium text-foreground">
                        {PERSONAL_INFO.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold glass-card text-foreground hover:border-accent-blue/50 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-accent-blue" />
                    LinkedIn
                  </a>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold glass-card text-foreground hover:border-accent-purple/50 transition-colors"
                  >
                    <Github className="w-4 h-4 text-accent-purple" />
                    GitHub
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
                noValidate={false}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-surface/80 border border-border text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-surface/80 border border-border text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    minLength={3}
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Role opportunity, project collaboration, or inquiry"
                    className="w-full px-4 py-3 rounded-xl bg-surface/80 border border-border text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    minLength={10}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about the opportunity or how I can contribute to your team..."
                    className="w-full px-4 py-3 rounded-xl bg-surface/80 border border-border text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple transition-colors resize-y"
                  />
                </div>

                {status.type === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{status.text}</span>
                  </div>
                )}

                {status.type === "error" && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm space-y-2"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{status.text}</span>
                    </div>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold underline hover:no-underline"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Open pre-filled message in your email client
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-accent-gradient text-white shadow-glow hover:opacity-95 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple"
                >
                  {status.type === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
