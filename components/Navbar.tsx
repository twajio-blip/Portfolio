
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const offset = 160;

      // If scrolled near bottom, highlight Contact
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveSection("contact");
        return;
      }

      let current = "home";
      for (const [, href] of navLinks) {
        const id = href.slice(1);
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (scrollY + offset >= top) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-4 pt-5">
      <nav className="container flex h-[60px] items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="rounded-full border border-white/10 bg-[#060d10]/80 px-5 py-3 text-xl font-bold tracking-tight backdrop-blur-xl transition hover:border-emerald-400/40"
        >
          wajio<span className="gradient-text">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-lg rounded-full border border-white/10 bg-[#060d10]/75 px-7 py-3 backdrop-blur-xl md:flex">
          {navLinks.map(([label, href]) => {
            const isActive = activeSection === href.slice(1);

            return (
              <a
                key={label}
                href={href}
                onClick={() => setActiveSection(href.slice(1))}
                className={`nav-link relative py-1 text-sm transition-colors ${
                  isActive
                    ? "text-emerald-300"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {label}

                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute right-0 bottom-[-5px] left-0 h-0.5 rounded-full bg-emerald-400"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Let's Talk */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-white/10 bg-[#060d10]/80 px-5 py-3 text-sm backdrop-blur-xl transition hover:border-emerald-400/50 hover:bg-emerald-400/10 md:flex"
        >
          Let&apos;s Talk <ArrowUpRight size={15} />
        </a>

        {/* Mobile Menu Button */}
        <button
          className="rounded-full border border-white/10 bg-[#060d10]/80 p-3 text-white backdrop-blur-xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -10 }}
            animate={{ height: "auto", opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -10 }}
            className="mx-auto mt-3 max-w-[calc(100%-2rem)] overflow-hidden rounded-2xl border border-white/10 bg-[#060d10]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-md p-5">
              {navLinks.map(([label, href]) => {
                const isActive = activeSection === href.slice(1);

                return (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`nav-link text-base transition-colors ${
                      isActive
                        ? "text-emerald-300"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {label}
                    {isActive && (
                      <span className="ml-2 text-emerald-400">●</span>
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
