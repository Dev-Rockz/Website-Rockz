"use client";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="text-white font-bold text-xl tracking-tight">rockz<span className="text-indigo-500">.</span></span>

        <nav className="hidden md:flex gap-8 text-sm text-zinc-400">
          {["Home", "Projects", "About"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}
              className="hover:text-white transition-colors duration-200">
              {item}
            </a>
          ))}
        </nav>

        <button onClick={() => setOpen(!open)}
          className="md:hidden text-zinc-400 hover:text-white transition-colors">
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-zinc-900 px-6 pb-4 flex flex-col gap-4 text-sm text-zinc-400">
          {["Home", "Projects", "About"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}