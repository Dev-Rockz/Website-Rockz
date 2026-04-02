"use client";
import { useState } from "react";

const navItems = ["Home", "About", "Projects"];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/50">
      <div className="max-w-6xl mx-auto px-6 h-[60px] flex items-center justify-between">

        {/* Brand */}
        <a href="#home" className="flex items-center gap-2.5 no-underline">
          <span className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-medium font-mono">
            R
          </span>
          <span className="text-white font-semibold text-[15px] tracking-tight">
            rockz<span className="text-indigo-400">.</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-0.5">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[13px] text-zinc-400 hover:text-white hover:bg-white/5 px-3.5 py-1.5 rounded-md transition-all duration-150"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2.5">
          <div className="hidden md:block w-px h-4 bg-zinc-700" />
          <a
            href="mailto:you@email.com"
            className="hidden md:block text-[13px] font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 px-4 py-1.5 rounded-[7px] transition-all duration-150"
          >
            Hire me
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1 p-2 border border-zinc-700 hover:border-indigo-500/50 rounded-md text-zinc-400 hover:text-white transition-colors"
            aria-label="Menu"
          >
            <span className={`block h-[1.5px] w-4 bg-current rounded transition-all duration-200 ${open ? "translate-y-[5.5px] rotate-45" : ""}`} />
            <span className={`block h-[1.5px] w-4 bg-current rounded transition-all duration-200 ${open ? "opacity-0" : ""}`} />
            <span className={`block h-[1.5px] w-4 bg-current rounded transition-all duration-200 ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-250 ${open ? "max-h-48 border-t border-zinc-800/40" : "max-h-0"}`}>
        <div className="px-6 py-2 pb-4 flex flex-col gap-0.5">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-sm text-zinc-400 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded-md transition-all"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
