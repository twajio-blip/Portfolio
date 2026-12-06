import { Reveal } from "./shared";
import type { SiteProfile } from "@/lib/portfolio-data";
import { defaultPortfolioData } from "@/lib/portfolio-data";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronsUpDown,
  Code2,
  Database,
} from "lucide-react";

const highlightIconMap: Record<string, React.ElementType> = {
  Code2,
  BriefcaseBusiness,
  Database,
};

function TechLogo({ name }: { name: string }) {
  switch (name) {
    case "React":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.2">
            <ellipse cx="12" cy="12" rx="10" ry="4.2" />
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="4.2"
              transform="rotate(60 12 12)"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="4.2"
              transform="rotate(120 12 12)"
            />
          </g>
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#FFFFFF" />
          <path
            d="M8.5 16.2V7.8h1.4l5.9 7.8V7.8h1.3v8.4h-1.4l-5.9-7.8v7.8H8.5z"
            fill="#0A0A0A"
          />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <path
            d="M13.2 12.2H11v6.2H9.3v-6.2H7.1v-1.4h6.1v1.4zm6.4 4.4c0 1.2-.9 2-2.5 2-.9 0-1.8-.3-2.4-.7v-1.5c.6.5 1.4.8 2.2.8.7 0 1-.3 1-.7s-.3-.6-1.2-1c-1.2-.4-1.9-1-1.9-2.1 0-1.1.9-1.9 2.3-1.9.8 0 1.5.2 2.1.5l-.5 1.3c-.5-.3-1.1-.4-1.6-.4-.6 0-.9.2-.9.6 0 .4.3.6 1.2.9 1.2.5 2.2 1 2.2 2.2z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "Laravel":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <path
            d="M21.8 6.4l-4-2.3a.6.6 0 00-.6 0l-4 2.3a.6.6 0 00-.3.5v4.3l-3.4 2V6.9a.6.6 0 00-.3-.5l-4-2.3a.6.6 0 00-.6 0l-4 2.3a.6.6 0 00-.3.5v9.4c0 .2.1.4.3.5l8 4.6a.6.6 0 00.6 0l4-2.3a.6.6 0 00.3-.5v-4.3l3.4-2v4.3c0 .2.1.4.3.5l4-2.3a.6.6 0 00.3-.5V6.9a.6.6 0 00-.3-.5z"
            fill="none"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M2.5 6.9l4 2.3 4-2.3M6.5 9.2v9.4M13.2 6.9l4 2.3 4-2.3M17.2 9.2v4.6"
            fill="none"
            stroke="#FF2D20"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "PHP":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="11" ry="6.2" fill="#777BB4" />
          <text
            x="12"
            y="14.2"
            textAnchor="middle"
            fontSize="7.2"
            fontWeight="bold"
            fontStyle="italic"
            fill="#FFFFFF"
            fontFamily="sans-serif"
          >
            php
          </text>
        </svg>
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <path
            d="M19.5 16.5c-1.8-1-3.2-2.6-3.8-4.7-.5-1.8-1.5-3.4-3-4.6C11.2 6 9.3 5.5 7.4 6c-1.2.3-2.3 1-3 2-.4.5-.2 1.2.4 1.3.9.2 1.8.5 2.6 1 .5.3.7 1 .4 1.5-.6 1.2-1 2.5-.9 3.9 0 .4.5.6.8.3.9-.8 1.9-1.4 3.1-1.7 1.4-.3 2.8-.1 4.1.6 1.2.6 2.5 1.4 3.9 1.9.6.2 1.1-.1.7-.3z"
            fill="none"
            stroke="#00A6D6"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.2" cy="8.4" r="0.9" fill="#F29111" />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <path
            d="M17.2 6.2c-1.4-1.3-3.4-1.7-5.2-1.2-1.8-.5-3.8-.1-5.2 1.2C5.2 7.7 4.8 10 5.3 12c.4 1.6 1.4 3 2.8 3.9v2.9c0 .7.6 1.2 1.3 1.2s1.2-.5 1.2-1.2v-2.1c.9.2 1.9.2 2.8 0v2.1c0 .7.5 1.2 1.2 1.2s1.3-.5 1.3-1.2v-2.9c1.4-.9 2.4-2.3 2.8-3.9.5-2 .1-4.3-1.5-5.8z"
            fill="#336791"
            stroke="#7CB5EC"
            strokeWidth="1.1"
          />
          <circle cx="9.6" cy="10.2" r="0.9" fill="#FFFFFF" />
          <circle cx="14.4" cy="10.2" r="0.9" fill="#FFFFFF" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <path
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2 4.3 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-1-2-2-4.3-2zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2 4.3 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-1-2-2-4.3-2z"
            fill="#38BDF8"
          />
        </svg>
      );
    default:
      return null;
  }
}

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Laravel",
  "PHP",
  "MySQL",
  "PostgreSQL",
  "Tailwind CSS",
];

export default function About({
  profile = defaultPortfolioData.profile,
}: {
  profile?: SiteProfile;
}) {
  const highlights =
    profile.about_highlights?.length > 0
      ? profile.about_highlights
      : defaultPortfolioData.profile.about_highlights;
  const paragraphs =
    profile.about_paragraphs?.length > 0
      ? profile.about_paragraphs
      : defaultPortfolioData.profile.about_paragraphs;

  return (
      <section id="about" className="relative py-24 sm:py-28">
        <div className="container relative z-10">
          <div className="grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
            {/* Left Column: Heading + Contained Bio Card */}
            <div>
              {/* Section heading */}
              <Reveal>
                <div className="mb-7">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="h-px w-8 bg-emerald-400/80" />
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-emerald-300/80 uppercase">
                      Get to know me
                    </p>
                  </div>

                  <h2 className="font-[family-name:var(--font-heading)] text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl">
                    I build software with{" "}
                    <span className="gradient-text block sm:inline">
                      purpose.
                    </span>
                  </h2>
                </div>
              </Reveal>

              {/* Contained Glass Bio Card */}
              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-white/10 bg-[#071215]/75 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8">
                  <div className="space-y-4 text-sm leading-[1.7] text-white/75">
                    {paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="mt-6">
                    <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-white/50 uppercase">
                      Tech stack I work with
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-[#0b1a1d]/85 px-3.5 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-emerald-400/45 hover:text-emerald-200"
                        >
                          <TechLogo name={tech} />
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pill CTA Button */}
                  <div className="mt-6">
                    <a
                      href="#projects"
                      className="group inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-400/[0.08] px-5 py-2.5 text-xs font-medium text-emerald-200 transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-400/15 hover:text-white"
                    >
                      Explore my projects
                      <ArrowUpRight
                        size={14}
                        className="text-emerald-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: 3 Highlight Cards + "What Drives Me" Card */}
            <div className="flex flex-col gap-4 lg:mt-6">
              {highlights.map((item, index) => {
                const Icon = highlightIconMap[item.icon] ?? Code2;

                return (
                  <Reveal key={item.title} delay={0.1 * (index + 1)}>
                    <div
                      className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-emerald-400/35 bg-[#071516]/75 p-5 shadow-[inset_0_0_24px_rgba(16,185,129,0.06)] backdrop-blur-xl transition-all duration-300 hover:border-emerald-300/60 hover:bg-[#091c1e]/85 sm:p-6"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(110, 231, 183, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(110, 231, 183, 0.04) 1px, transparent 1px)",
                        backgroundSize: "18px 18px",
                      }}
                    >
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300 transition-colors group-hover:border-emerald-300/45 group-hover:bg-emerald-400/15">
                        <Icon size={20} strokeWidth={1.7} />
                      </div>

                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {item.title}
                        </h3>

                        <p className="mt-1.5 text-xs leading-6 text-white/65 sm:text-[13px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}

              {/* 4th Card: What Drives Me */}
              <Reveal delay={0.4}>
                <div className="relative overflow-hidden rounded-2xl border border-emerald-400/40 bg-gradient-to-br from-emerald-500/[0.15] via-[#071516]/85 to-[#060f11]/90 p-5 shadow-[inset_0_0_28px_rgba(16,185,129,0.1)] backdrop-blur-xl sm:p-6">
                  <div className="pointer-events-none absolute -right-10 -bottom-12 size-36 rounded-full bg-emerald-400/15 blur-2xl" />

                  <p className="mb-3 text-[10px] font-semibold tracking-[0.22em] text-emerald-300/80 uppercase">
                    What drives me
                  </p>

                  <div className="space-y-1.5 text-base font-semibold sm:text-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-white">Build with intention.</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_#6ee7b7]" />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-white">Solve with logic.</span>
                      <ChevronsUpDown
                        size={13}
                        className="text-emerald-300/65"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="gradient-text">Keep getting better.</span>
                      <ArrowRight size={14} className="text-emerald-300" />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      );
}
