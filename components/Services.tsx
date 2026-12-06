
"use client";

import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Database,
  Server,
} from "lucide-react";
import { Reveal } from "./shared";
import type { ServiceItem } from "@/lib/portfolio-data";
import { defaultPortfolioData } from "@/lib/portfolio-data";

const serviceIconMap: Record<string, React.ElementType> = {
  Code2,
  Server,
  Database,
  Briefcase,
};

function CornerStar() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="pointer-events-none absolute top-4 right-4 size-4 text-emerald-200/50 transition-all duration-500 group-hover:rotate-90 group-hover:scale-125 group-hover:text-emerald-200"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2L13.6 10.4L22 12L13.6 13.6L12 22L10.4 13.6L2 12L10.4 10.4L12 2Z" />
    </svg>
  );
}

function ServiceDiagram({
  type,
}: {
  type: ServiceItem["visual_type"];
}) {
  if (type === "fullstack") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#081214]/90 p-2.5 shadow-inner">
        <div className="mb-2 flex items-center justify-between border-b border-white/[0.06] pb-1.5">
          <div className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-emerald-400/80" />
            <span className="size-1.5 rounded-full bg-white/25" />
            <span className="size-1.5 rounded-full bg-white/25" />
          </div>
          <div className="h-1.5 w-10 rounded-full bg-white/10" />
        </div>

        <div className="grid h-[calc(100%-20px)] grid-cols-3 gap-1.5">
          <div className="space-y-1.5 rounded-lg border border-white/[0.06] bg-white/[0.025] p-1.5">
            <div className="h-1.5 w-3/4 rounded bg-emerald-400/50" />
            <div className="h-1 w-full rounded bg-white/15" />
            <div className="h-1 w-2/3 rounded bg-white/10" />
            <div className="h-1 w-4/5 rounded bg-white/10" />
          </div>

          <div className="col-span-2 flex flex-col justify-between gap-1.5">
            <div className="h-1/2 rounded-lg border border-emerald-400/25 bg-emerald-400/[0.08] p-1.5">
              <div className="h-1.5 w-1/2 rounded bg-emerald-300/70" />
              <div className="mt-1.5 h-1 w-4/5 rounded bg-white/15" />
            </div>

            <div className="grid h-1/2 grid-cols-2 gap-1.5">
              <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-1.5">
                <div className="h-1.5 w-2/3 rounded bg-cyan-300/45" />
              </div>
              <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-1.5">
                <div className="h-1.5 w-2/3 rounded bg-emerald-300/45" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "backend") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#081214]/90 p-2.5">
        <div className="flex w-full items-center justify-between gap-1">
          <div className="space-y-2.5">
            <div className="rounded border border-white/15 bg-white/[0.04] px-2 py-1 font-mono text-[8px] text-white/65">
              AUTH
            </div>
            <div className="rounded border border-white/15 bg-white/[0.04] px-2 py-1 font-mono text-[8px] text-white/65">
              RBAC
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-5 px-1">
            <div className="h-px w-full bg-gradient-to-r from-white/20 to-emerald-400/60" />
            <div className="h-px w-full bg-gradient-to-r from-white/20 to-emerald-400/60" />
          </div>

          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/45 bg-emerald-400/[0.15] font-mono text-[10px] font-bold text-emerald-200 shadow-[0_0_22px_rgba(52,211,153,0.3)]">
            API
          </div>

          <div className="flex flex-1 flex-col gap-5 px-1">
            <div className="h-px w-full bg-gradient-to-r from-emerald-400/60 to-white/20" />
            <div className="h-px w-full bg-gradient-to-r from-emerald-400/60 to-white/20" />
          </div>

          <div className="space-y-2.5">
            <div className="rounded border border-white/15 bg-white/[0.04] px-2 py-1 font-mono text-[8px] text-white/65">
              JSON
            </div>
            <div className="rounded border border-white/15 bg-white/[0.04] px-2 py-1 font-mono text-[8px] text-white/65">
              REST
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "database") {
    return (
      <div className="relative flex h-full w-full flex-col justify-center gap-1.5 overflow-hidden rounded-xl border border-white/10 bg-[#081214]/90 p-2.5">
        <div className="grid grid-cols-2 gap-1.5">
          <div className="rounded-md border border-emerald-400/30 bg-emerald-400/[0.07] p-1.5">
            <div className="border-b border-emerald-400/20 pb-0.5 font-mono text-[8px] font-semibold text-emerald-300">
              users
            </div>
            <div className="mt-1 space-y-0.5 font-mono text-[7px] text-white/55">
              <div>id · PK</div>
              <div>role_id · FK</div>
            </div>
          </div>

          <div className="rounded-md border border-white/15 bg-white/[0.03] p-1.5">
            <div className="border-b border-white/10 pb-0.5 font-mono text-[8px] font-semibold text-cyan-300">
              orders
            </div>
            <div className="mt-1 space-y-0.5 font-mono text-[7px] text-white/55">
              <div>id · PK</div>
              <div>user_id · FK</div>
            </div>
          </div>
        </div>

        <div className="rounded-md border border-white/15 bg-white/[0.03] px-2 py-1">
          <div className="flex items-center justify-between font-mono text-[7px] text-white/55">
            <span className="text-emerald-300">products</span>
            <span>INDEXED · SQL</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#081214]/90 p-2.5">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5">
        <span className="font-mono text-[8px] font-semibold text-emerald-300">
          ERP / POS
        </span>
        <span className="rounded bg-emerald-400/20 px-1.5 py-0.5 font-mono text-[7px] text-emerald-200">
          LIVE
        </span>
      </div>

      <div className="my-1.5 grid grid-cols-3 gap-1">
        <div className="h-5 rounded bg-white/[0.04] p-1">
          <div className="h-1 w-2/3 rounded bg-emerald-300/60" />
        </div>
        <div className="h-5 rounded bg-white/[0.04] p-1">
          <div className="h-1 w-3/4 rounded bg-cyan-300/50" />
        </div>
        <div className="h-5 rounded bg-white/[0.04] p-1">
          <div className="h-1 w-1/2 rounded bg-white/30" />
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between rounded bg-white/[0.03] px-1.5 py-1">
          <span className="h-1 w-10 rounded bg-white/25" />
          <span className="h-1 w-5 rounded bg-emerald-300/60" />
        </div>
        <div className="flex items-center justify-between rounded bg-white/[0.03] px-1.5 py-1">
          <span className="h-1 w-12 rounded bg-white/20" />
          <span className="h-1 w-6 rounded bg-emerald-300/50" />
        </div>
      </div>
    </div>
  );
}

export default function Services({
  services = defaultPortfolioData.services,
}: {
  services?: ServiceItem[];
}) {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden py-24 sm:py-28"
    >
      {/* Background orbital glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute top-[-40px] left-[28%] h-[520px] w-[1050px] rounded-[100%] opacity-70 sm:left-[32%] lg:left-[34%] lg:h-[600px] lg:w-[1300px]"
          style={{
            transform: "rotate(-6deg)",
            background:
              "radial-gradient(50% 50% at 50% 50%, transparent 76%, rgba(16, 185, 129, 0.14) 92%, rgba(110, 231, 183, 0.55) 98%, rgba(255, 255, 255, 0.7) 99.4%, transparent 100%)",
            boxShadow: "0 0 65px rgba(16, 185, 129, 0.25)",
          }}
        />
      </div>

      <div className="container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-4">
            <Reveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-7 bg-white/45" />
                <p className="text-[11px] font-semibold tracking-[0.2em] text-white/55 uppercase">
                  Services &amp; Capabilities
                </p>
              </div>

              <h2 className="font-(family-name:--font-heading) text-5xl leading-[1.05] font-bold tracking-tight text-white sm:text-6xl">
                What I{" "}
                <span className="text-[#6ee7b7] drop-shadow-[0_0_28px_rgba(52,211,153,0.65)]">
                  do.
                </span>
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/60 sm:text-[15px]">
                Creating impact by delivering end-to-end applications,
                developing reliable systems, and building practical business
                solutions.
              </p>

              <div className="mt-8">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-[#071815]/75 px-6 py-2.5 text-sm font-medium text-emerald-200 shadow-[0_0_24px_rgba(16,185,129,0.28)] backdrop-blur-md transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-400/20 hover:text-white hover:shadow-[0_0_32px_rgba(52,211,153,0.45)] motion-reduce:transition-none"
                >
                  <span>Hire me</span>
                  <ArrowUpRight
                    size={15}
                    className="text-emerald-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                  />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right column: Services grid */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {services.map((service, index) => {
              const Icon = serviceIconMap[service.icon_name] ?? Code2;

              return (
                <Reveal key={service.number} delay={index * 0.1}>
                  {/* 
                    IMPORTANT:
                    The outer wrapper moves as a whole.
                    This keeps the tab attached to the card.
                  */}
                  <article className="group relative z-0 flex h-full flex-col pt-3 transition-[z-index] duration-300 hover:z-20 focus-within:z-20">
                    {/* Entire card moves together */}
                    <div className="relative flex h-full flex-col transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none">
                      {/* Folder tab */}
                      <div className="relative z-20 -mb-px inline-flex w-fit items-center gap-2 rounded-t-xl border border-b-0 border-emerald-300/60 bg-gradient-to-r from-[#2dd4bf]/80 via-[#10b981]/45 to-[#071c1b]/95 px-3.5 py-1.5 shadow-[0_-4px_20px_rgba(52,211,153,0.25)] backdrop-blur-md transition-all duration-300 group-hover:border-emerald-200 group-hover:shadow-[0_-4px_25px_rgba(52,211,153,0.4)]">
                        <span className="font-mono text-xs font-bold text-white">
                          {service.number}
                        </span>
                        <span className="text-xs text-white/50">/</span>
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-white/95">
                          {service.tag}
                        </span>
                        <span className="ml-1 flex size-5 items-center justify-center rounded border border-white/25 bg-black/25 text-emerald-100">
                          <Icon size={11} />
                        </span>
                      </div>

                      {/* Card body */}
                      <div className="relative flex flex-1 flex-col overflow-hidden rounded-2xl rounded-tl-none border border-emerald-300/40 bg-[#071416]/90 p-5 shadow-[0_0_28px_rgba(16,185,129,0.15),inset_0_0_24px_rgba(16,185,129,0.06)] backdrop-blur-xl transition-all duration-300 group-hover:border-emerald-300/75 group-hover:bg-[#091b1c] group-hover:shadow-[0_0_38px_rgba(52,211,153,0.3),inset_0_0_28px_rgba(16,185,129,0.1)]">
                        <CornerStar />

                        {/* Title, description and diagram */}
                        <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-[minmax(0,1fr)_minmax(112px,0.8fr)] min-[420px]:items-center">
                          <div className="min-w-0">
                            <h3 className="text-lg leading-snug font-bold tracking-tight text-white">
                              {service.title}
                            </h3>

                            <p className="mt-2 text-xs leading-5 text-white/65">
                              {service.description}
                            </p>
                          </div>

                          {/* Diagram */}
                          <div className="h-28 min-w-0">
                            <ServiceDiagram type={service.visual_type} />
                          </div>
                        </div>

                        {/* Technology stack */}
                        <div className="mt-auto pt-5">
                          <div className="flex flex-wrap gap-1.5">
                            {service.stack.map((technology) => (
                              <span
                                key={technology}
                                className="rounded-md border border-emerald-400/25 bg-emerald-400/[0.06] px-2.5 py-1 text-[10px] font-medium text-emerald-200/90 transition-colors duration-300 group-hover:border-emerald-400/40 group-hover:bg-emerald-400/[0.1]"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
