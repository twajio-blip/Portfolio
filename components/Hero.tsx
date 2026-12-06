
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { SiteProfile } from "@/lib/portfolio-data";
import { defaultPortfolioData } from "@/lib/portfolio-data";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Atom,
  CircleDot,
  Waves,
  Server,
  Layers,
  Sparkles,
  MapPin,
} from "lucide-react";

const techStack = [
  { name: "Laravel", icon: Server },
  { name: "React", icon: Atom },
  { name: "Next.js", icon: CircleDot },
  { name: "TypeScript", icon: Code2 },
  { name: "Tailwind CSS", icon: Waves },
  { name: "MySQL", icon: Database },
  { name: "PostgreSQL", icon: Layers },
  { name: "REST APIs", icon: Sparkles },
];

const smoothEase = [0.22, 1, 0.36, 1] as const;

function TypingText({ text, speed = 65 }: { text: string; speed?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!text) return;

    const timer = window.setInterval(() => {
      setCount((prev) => {
        if (prev >= text.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, speed);

    return () => window.clearInterval(timer);
  }, [text, speed]);

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
        className="ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] rounded-full bg-emerald-300 align-baseline shadow-[0_0_12px_rgba(110,231,183,0.8)]"
      />
    </span>
  );
}

export default function Hero({
  profile = defaultPortfolioData.profile,
}: {
  profile?: SiteProfile;
}) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-transparent pt-xl pb-sm text-white lg:h-screen lg:pt-xxl lg:pb-md"
    >
      {/* Ambient center lighting */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[155vh]"
        style={{
          background:
            "radial-gradient(ellipse 75% 50% at 50% 30%, rgba(6, 20, 25, 0.38), transparent 75%)",
        }}
      />

      {/* Technical grid */}
      <div
        className="pointer-events-none absolute top-0 right-0 z-0 h-[155vh] w-full opacity-30 lg:w-3/5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "68px 68px",
          maskImage:
            "radial-gradient(ellipse 80% 65% at 70% 35%, black 10%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 65% at 70% 35%, black 10%, transparent 80%)",
        }}
      />

      {/* Planet atmosphere */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute right-[-10%] bottom-[-24%] h-140 w-195 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.17),rgba(56,189,248,0.08)_45%,transparent_75%)] blur-[90px]" />

        <div
          className="absolute right-[-35%] -bottom-140 left-[15%] h-190 rounded-[100%] sm:left-[25%] lg:right-[-18%] lg:-bottom-165 lg:left-[34%] lg:h-225"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(5, 10, 15, 0.45) 82%, rgba(16, 185, 129, 0.18) 95%, rgba(110, 231, 183, 0.65) 98.5%, rgba(255, 255, 255, 0.85) 99.5%, transparent 100%)",
            boxShadow:
              "0 -12px 65px rgba(16, 185, 129, 0.32), 0 -3px 25px rgba(56, 189, 248, 0.35)",
          }}
        />
      </div>

      {/* Main content */}
      <div className="container relative z-10 flex flex-1 flex-col justify-center gap-lg lg:gap-xl">

        {/* Name and role */}
        <div className="select-none text-center">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: smoothEase }}
            className="min-h-[1em] font-(family-name:--font-heading) text-[clamp(2.1rem,5.2vw,4.4rem)] leading-[0.95] font-bold tracking-[0.035em] text-white uppercase drop-shadow-[0_0_30px_rgba(255,255,255,0.18)]"
          >
            <TypingText key={profile.name} text={profile.name} />
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: smoothEase }}
            className="mt-sm flex items-center justify-center gap-sm"
          >
            <span className="h-px w-7 bg-emerald-400/60 sm:w-12" />

            <p className="font-(family-name:--font-heading) not-autofill:text-[10px] font-medium tracking-[0.35em] text-white/65 uppercase sm:text-xs sm:tracking-[0.5em]">
              {profile.role}
            </p>

            <span className="h-px w-7 bg-emerald-400/60 sm:w-12" />
          </motion.div>
        </div>

        {/* Hero body */}
        <div className="grid items-center justify-items-center gap-xl py-md lg:grid-cols-[1.08fr_0.92fr] lg:gap-xxl lg:py-sm">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: smoothEase }}
            className="relative z-20 mx-auto w-full max-w-135 lg:mx-0 lg:justify-self-start"
          >
            {/* Availability */}
            <div className="mb-lg">
              <div className="flex flex-wrap items-center gap-sm">
                <span className="text-[10px] font-semibold tracking-[0.22em] text-white/40 uppercase">
                  CURRENT STATUS
                </span>

                <span className="h-px w-8 bg-linear-to-r from-emerald-400/70 to-transparent" />

                <span className="inline-flex items-center gap-sm text-xs font-semibold tracking-wide text-emerald-300">
                  <Sparkles size={13} />
                  {profile.availability_text}
                </span>
              </div>

              <p className="mt-sm text-xs tracking-wide text-white/50">
                {profile.availability_subtext}
              </p>
            </div>

            {/* Introduction */}
            <div>
              <p className="mb-sm text-xs font-semibold tracking-[0.2em] text-emerald-300/80 uppercase">
                {profile.hero_eyebrow}
              </p>

              <h2 className="max-w-130 text-2xl leading-[1.18] font-semibold tracking-tight text-white sm:text-3xl lg:text-[36px] xl:text-[40px]">
                {profile.hero_headline_prefix}{" "}
                <span className="bg-linear-to-r from-emerald-300 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                  {profile.hero_headline_highlight}
                </span>{" "}
                {profile.hero_headline_suffix}
              </h2>

              <p className="mt-md max-w-117.5 text-sm leading-[1.7] text-white/65 sm:text-[15px]">
                {profile.hero_bio}
              </p>
            </div>

            {/* Location */}
            <div className="mt-md flex items-center gap-sm text-xs tracking-wide text-white/45">
              <MapPin size={14} className="text-emerald-400/80" />
              {profile.location}
            </div>

            {/* Actions */}
            <div className="mt-lg flex flex-wrap items-center gap-md">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center gap-sm overflow-hidden rounded-full border border-emerald-300/70 bg-emerald-400/35 px-7 py-md text-sm font-semibold text-[#05120f] shadow-[0_0_26px_rgba(52,211,153,0.4),inset_0_0_14px_rgba(167,243,208,0.35)] backdrop-blur-md transition-shadow duration-300 hover:border-emerald-200 hover:shadow-[0_0_38px_rgba(110,231,183,0.65)]"
              >
                {/* Moving radial spotlight orb */}
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ["-45%", "45%", "-45%"], scale: [1, 1.12, 1] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute top-1/2 left-1/2 h-24 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(167,243,208,0.85)_42%,transparent_72%)] blur-[2px]"
                />

                <span className="relative z-10">Let&apos;s Talk</span>

                <ArrowUpRight
                  size={16}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </motion.a>

              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-sm rounded-full border border-emerald-400/25 bg-[#071512]/60 px-6 py-md text-sm font-medium text-white/85 backdrop-blur-md transition-all duration-300 hover:border-emerald-400/60 hover:bg-emerald-400/10 hover:text-white"
              >
                Explore My Work

                <ArrowRight
                  size={15}
                  className="text-emerald-300 transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.a>
            </div>
          </motion.div>

          {/* Right portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease: smoothEase }}
            className="relative mx-auto w-full max-w-90 lg:justify-self-end"
          >
            {/* Portrait aura */}
            <div className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(ellipse,rgba(16,185,129,0.20),rgba(56,189,248,0.09)_45%,transparent_72%)] blur-3xl" />

            {/* CLEAN CODE badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-5 -right-2 z-30 hidden rounded-full border border-emerald-300/35 bg-[#071512]/90 px-4 py-sm shadow-[0_0_24px_rgba(52,211,153,0.28)] backdrop-blur-xl sm:block"
            >
              <div className="flex items-center gap-sm">
                <Code2 size={13} className="text-emerald-300" />

                <span className="text-[9px] font-semibold tracking-[0.16em] text-white/85">
                  CLEAN CODE
                </span>
              </div>
            </motion.div>

            {/* Portrait frame */}
            <div className="relative z-10 mx-auto w-[min(78vw,310px)] xl:w-83.75">
              <div className="relative overflow-hidden rounded-[29px] border border-emerald-300/50 bg-[#071316]/75 p-sm">

                {/* Moving neon border light */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute -top-1/2 -left-1/2 h-[200%] w-[200%] opacity-100 brightness-125 blur-[2px]"
                  style={{
                    background:
                      "conic-gradient(from 0deg, rgba(16,185,129,0.12) 0deg, rgba(52,211,153,0.55) 20deg, #a7f3d0 48deg, #ffffff 72deg, #ffffff 86deg, #a7f3d0 105deg, rgba(52,211,153,0.45) 135deg, rgba(16,185,129,0.12) 180deg, rgba(56,189,248,0.55) 200deg, #a7f3d0 228deg, #ffffff 252deg, #ffffff 266deg, #a7f3d0 285deg, rgba(52,211,153,0.45) 315deg, rgba(16,185,129,0.12) 360deg)",
                  }}
                />

                <div className="pointer-events-none absolute inset-0 backdrop-blur-[1.5px]" />

                {/* Inner portrait */}
                <div className="relative z-10 h-75 overflow-hidden rounded-[20px] border border-emerald-300/30 bg-[#081214] shadow-[0_0_20px_rgba(0,0,0,0.65),inset_0_0_24px_rgba(16,185,129,0.12)] sm:h-82.5 lg:h-85 xl:h-92.5">
                  <Image
                    src={profile.portrait_url || "/pic.jpg"}
                    alt={`${profile.name} - ${profile.role}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 310px, 340px"
                    className="scale-105 object-cover object-[50%_20%] brightness-95 contrast-105"
                  />

                  {/* Portrait vignette */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 38%, transparent 48%, rgba(6, 15, 18, 0.82) 100%)",
                    }}
                  />

                  <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-transparent via-55% to-[#06110f]/95" />

                  {/* Corner accents */}
                  <div className="pointer-events-none absolute top-4 left-4 h-6 w-6 border-t border-l border-emerald-300/70" />
                  <div className="pointer-events-none absolute top-4 right-4 h-6 w-6 border-t border-r border-emerald-300/70" />
                  <div className="pointer-events-none absolute bottom-4 left-4 h-6 w-6 border-b border-l border-emerald-300/70" />
                  <div className="pointer-events-none absolute right-4 bottom-4 h-6 w-6 border-r border-b border-emerald-300/70" />

                  {/* Caption */}
                  <div className="absolute right-5 bottom-6 left-5 z-10">
                    <p className="text-[9px] font-semibold tracking-[0.25em] text-emerald-300 uppercase">
                      Developer / Creator
                    </p>

                    <p className="mt-sm text-lg font-bold tracking-wide text-white drop-shadow-lg sm:text-xl">
                      Wajio Tausif
                    </p>

                    <div className="mt-sm h-px w-12 bg-linear-to-r from-emerald-300 to-transparent" />
                  </div>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="pointer-events-none absolute -bottom-1 left-1/2 h-0.5 w-1/2 -translate-x-1/2 rounded-full bg-linear-to-r from-transparent via-emerald-300 to-transparent shadow-[0_0_20px_rgba(110,231,183,0.8)]" />
            </div>
          </motion.div>
        </div>

        {/* Technology marquee */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: smoothEase }}
          className="relative pt-sm"
        >
          <div className="mb-sm flex items-center justify-center gap-sm sm:justify-start">
            <span className="h-px w-6 bg-emerald-400/60" />

            <p className="text-[9px] font-semibold tracking-[0.3em] text-white/55 uppercase">
              Technologies I Work With
            </p>
          </div>

          {/* Marquee */}
          <div
            className="relative overflow-hidden rounded-xl bg-[#060b10]/40 py-md backdrop-blur-xs"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
          >
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 32,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex w-max items-center"
            >
              {[...techStack, ...techStack].map((item, idx) => {
                const Icon = item.icon;

                return (
                  <div
                    key={`${item.name}-${idx}`}
                    className="group flex shrink-0 items-center gap-sm px-lg text-sm text-white/75 transition-colors duration-300 hover:text-white sm:px-xl"
                  >
                    <Icon
                      size={16}
                      strokeWidth={1.7}
                      className="text-emerald-300/80 transition-colors duration-300 group-hover:text-emerald-300"
                    />

                    <span className="font-(family-name:--font-heading) tracking-wide whitespace-nowrap">
                      {item.name}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
