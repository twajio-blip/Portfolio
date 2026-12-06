"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { Reveal, GithubMark } from "./shared";
import type { SiteProfile } from "@/lib/portfolio-data";
import { defaultPortfolioData } from "@/lib/portfolio-data";

export default function Contact({
  profile = defaultPortfolioData.profile,
}: {
  profile?: SiteProfile;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Failed to send message.");
        return;
      }

      setStatus("success");
      setFeedback("Message sent! I'll get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] py-32"
    >
      <div className="glow top-0 left-1/2 -translate-x-1/2" />

      <div className="container relative z-10 text-center">
        <Reveal>
          <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10">
            <Sparkles className="text-emerald-300" />
          </div>

          <p className="section-label">06 / Get In Touch</p>

          <h2 className="mx-auto mt-7 max-w-3xl text-4xl leading-tight font-bold sm:text-6xl">
            Have an idea?
            <br />
            <span className="gradient-text">Let&apos;s build something.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-lg text-base leading-8 text-gray-400">
            I&apos;m always interested in connecting with developers, exploring
            opportunities and working on meaningful software projects.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${profile.contact_email}`}
              className="flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#060b10] transition hover:bg-emerald-100"
            >
              <Mail size={18} /> Email Me <ArrowUpRight size={17} />
            </a>

            <a
              href={profile.github_url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold transition hover:border-emerald-400"
            >
              <GithubMark size={18} /> GitHub
            </a>
          </div>

          {/* Direct Message Form (stored in Supabase) */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-12 max-w-xl space-y-4 rounded-2xl border border-white/10 bg-[#071215]/75 p-6 text-left backdrop-blur-xl sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/60">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-emerald-400/60 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/60">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-emerald-400/60 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/60">
                Message
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or opportunity..."
                className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-emerald-400/60 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-400/15 px-6 py-2.5 text-sm font-medium text-emerald-200 transition hover:bg-emerald-400/25 disabled:opacity-50"
              >
                <Send size={15} />
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
                  <CheckCircle2 size={14} /> {feedback}
                </span>
              )}

              {status === "error" && (
                <span className="text-xs text-rose-400">{feedback}</span>
              )}
            </div>
          </form>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-xs text-gray-500">
            <span className="flex items-center gap-2">
              <MapPin size={14} /> {profile.location}
            </span>
            <span className="flex items-center gap-2">
              <BriefcaseBusiness size={14} /> {profile.role}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
