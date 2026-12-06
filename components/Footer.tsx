
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <a href="#home" className="text-lg font-bold">
          wajio<span className="gradient-text">.</span>
        </a>

        <p className="text-center text-xs text-gray-500">
          © 2026 Wajio Tausif. Built with passion and code.
        </p>

        <a
          href="#home"
          className="flex items-center gap-2 text-xs text-gray-400 transition hover:text-white"
        >
          Back to top <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}
