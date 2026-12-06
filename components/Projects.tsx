"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FolderGit2 } from "lucide-react";
import { Reveal } from "./shared";
import type { ProjectItem } from "@/lib/portfolio-data";
import { defaultPortfolioData } from "@/lib/portfolio-data";

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-500/15 via-[#091518] to-cyan-500/10">
        <FolderGit2 size={36} className="text-emerald-300/70" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export default function Projects({
  projects = defaultPortfolioData.projects,
}: {
  projects?: ProjectItem[];
}) {
  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-28"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute top-1/4 right-[-8%] size-[460px] rounded-full bg-emerald-400/[0.05] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-[-8%] size-[400px] rounded-full bg-cyan-400/[0.04] blur-[120px]" />

      <div className="container relative z-10">
        {/* Section Header */}
        <Reveal>
          <div className="mb-14">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-emerald-400" />
              <p className="section-label">04 / Selected Work</p>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Projects I&apos;ve <span className="gradient-text">built.</span>
              </h2>

              <p className="max-w-md text-sm leading-7 text-gray-400 sm:text-base">
                A selection of business applications, websites, and
                collaborative platforms I&apos;ve designed and engineered.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Equal-Size Independent Project Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={(index % 3) * 0.1}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#081214]/85 backdrop-blur-md transition-colors duration-300 hover:border-emerald-400/35 hover:bg-[#0b181b]/95 hover:shadow-[0_0_35px_-12px_rgba(16,185,129,0.25)]"
              >
                {/* Browser-Style Image Preview Header (Fixed Height for Uniform Cards) */}
                <div className="relative h-48 w-full shrink-0 overflow-hidden border-b border-white/[0.08] bg-[#050d0f]">
                  {/* Top subtle window bar */}
                  <div className="absolute top-0 right-0 left-0 z-10 flex items-center justify-between bg-gradient-to-b from-black/75 via-black/40 to-transparent px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-white/30" />
                      <span className="size-2 rounded-full bg-white/20" />
                      <span className="size-2 rounded-full bg-emerald-400/70" />
                    </div>

                    <span className="rounded-md border border-white/10 bg-black/50 px-2 py-0.5 font-mono text-[10px] tracking-widest text-white/75 backdrop-blur-md">
                      /{project.number}
                    </span>
                  </div>

                  {/* Demo / Screenshot Image */}
                  <ProjectImage src={project.image} alt={project.name} />

                  {/* Bottom gradient fade into card body */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#081214] to-transparent" />

                  {/* Quick External Link Button */}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${project.name}`}
                      className="absolute right-3.5 bottom-3 z-10 flex size-9 items-center justify-center rounded-full border border-emerald-400/30 bg-[#081214]/90 text-emerald-300 backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-emerald-400 hover:bg-emerald-400 hover:text-black"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>

                {/* Card Body (Equal Flex Height) */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                      {project.category}
                    </p>

                    <h3 className="mt-2 line-clamp-1 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-emerald-200">
                      {project.name}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-400">
                      {project.description}
                    </p>
                  </div>

                  {/* Footer: Tech Stack + View Link (Always Aligned at Bottom) */}
                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-gray-300 transition-colors group-hover:border-emerald-400/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
                        >
                          <span>View Live Project</span>
                          <ExternalLink size={13} />
                        </a>
                      ) : (
                        <span className="text-xs font-medium text-gray-500">
                          Internal / Private Build
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}