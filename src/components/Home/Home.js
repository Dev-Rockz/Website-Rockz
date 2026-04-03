"use client";
import { useEffect, useRef, useState } from "react";

const CYCLING_WORDS = ["clean,", "fast,", "modern,", "scalable,", "beautiful,"];

// ─── Reusable scroll-reveal hook ─────────────────────────────────────────────
function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const [state, setState] = useState("hidden"); // "hidden" | "visible" | "exited"

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("visible");
        } else {
          setState((prev) => (prev === "visible" ? "exited" : prev));
        }
      },
      {
        threshold: options.threshold ?? 0.15,
        rootMargin: options.rootMargin ?? "0px 0px -60px 0px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, state];
}

// ─── Scroll-aware style helper (no shorthand/longhand conflicts) ──────────────
function scrollStyle(state, delay = "0ms", direction = "up") {
  const translateIn = "translateY(0)";
  const translateHidden =
    direction === "up" ? "translateY(28px)" : "translateY(-28px)";
  const translateExited =
    direction === "up" ? "translateY(-20px)" : "translateY(20px)";

  const base = {
    transitionProperty: "opacity, transform",
    transitionTimingFunction: "ease",
  };

  const styles = {
    hidden: {
      ...base,
      opacity: 0,
      transform: translateHidden,
      transitionDuration: "0.65s",
      transitionDelay: delay,
    },
    visible: {
      ...base,
      opacity: 1,
      transform: translateIn,
      transitionDuration: "0.65s",
      transitionDelay: delay,
    },
    exited: {
      ...base,
      opacity: 0,
      transform: translateExited,
      transitionDuration: "0.5s",
      transitionDelay: "0ms",
    },
  };

  return styles[state] ?? styles.hidden;
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [wordVisible, setWordVisible] = useState(true);

  const [badgeRef, badgeState] = useScrollReveal();
  const [headingRef, headingState] = useScrollReveal();
  const [dividerRef, dividerState] = useScrollReveal();
  const [subtitleRef, subtitleState] = useScrollReveal();
  const [ctaRef, ctaState] = useScrollReveal();
  const [scrollIndicatorRef, scrollIndicatorState] = useScrollReveal({
    threshold: 0.5,
  });

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const cycle = setInterval(() => {
      setWordVisible(false);
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % CYCLING_WORDS.length);
        setWordVisible(true);
      }, 350);
    }, 2200);
    return () => clearInterval(cycle);
  }, []);

  // ─── Divider helpers ─────────────────────────────────────────────────────────
  const dividerVisible =
    dividerState === "visible" || (dividerState === "hidden" && mounted);
  const dividerDelay = dividerState === "visible" ? "160ms" : "0ms";

  // ─── CTA helpers ─────────────────────────────────────────────────────────────
  const ctaVisible =
    ctaState === "visible" || (ctaState === "hidden" && mounted);
  const ctaDelay = ctaState === "visible" ? "280ms" : "0ms";

  // ─── Scroll indicator helpers ────────────────────────────────────────────────
  const indicatorVisible = scrollIndicatorState !== "exited" && mounted;
  const indicatorDelay =
    mounted && scrollIndicatorState !== "exited" ? "500ms" : "0ms";

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center text-center bg-zinc-950 px-6 pt-20 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-indigo-600/5 blur-[140px]" />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Badge */}
        <span
          ref={badgeRef}
          className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4"
          style={
            mounted
              ? scrollStyle(badgeState, "0ms")
              : { opacity: 0, transform: "translateY(16px)" }
          }
        >
          Welcome
        </span>

        {/* Heading */}
        <h1
          ref={headingRef}
          className="text-5xl md:text-7xl font-bold text-white leading-tight"
          style={
            mounted
              ? scrollStyle(headingState, "80ms")
              : { opacity: 0, transform: "translateY(16px)" }
          }
        >
          Building things <br />
          <span
            style={{
              backgroundImage:
                "linear-gradient(135deg, #818cf8, #6366f1, #4f46e5)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            that matter.
          </span>
        </h1>

        {/* Divider */}
        <div
          ref={dividerRef}
          className="mt-8 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent"
          style={{
            width: dividerVisible ? "280px" : "0px",
            opacity: dividerVisible ? 1 : 0,
            transitionProperty: "width, opacity",
            transitionDuration: "0.8s, 0.7s",
            transitionTimingFunction: "ease, ease",
            transitionDelay: dividerDelay,
          }}
        />

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="mt-6 text-zinc-400 max-w-xl text-lg"
          style={
            mounted
              ? scrollStyle(subtitleState, "200ms")
              : { opacity: 0, transform: "translateY(16px)" }
          }
        >
          A developer crafting{" "}
          <span
            className="inline-block text-indigo-400 font-semibold"
            style={{
              minWidth: "100px",
              textAlign: "left",
              opacity: wordVisible ? 1 : 0,
              transform: wordVisible ? "translateY(0)" : "translateY(-8px)",
              transitionProperty: "opacity, transform",
              transitionDuration: "0.32s",
              transitionTimingFunction: "ease",
            }}
          >
            {CYCLING_WORDS[wordIndex]}
          </span>{" "}
          modern web experiences.
        </p>

        {/* CTA button */}
        <a
          ref={ctaRef}
          href="#projects"
          className="group relative mt-10 px-8 py-3 text-white rounded-full text-sm font-medium overflow-hidden"
          style={
            mounted
              ? {
                  opacity: ctaVisible ? 1 : 0,
                  transform: ctaVisible
                    ? "translateY(0) scale(1)"
                    : "translateY(-16px) scale(0.95)",
                  transitionProperty: "opacity, transform",
                  transitionDuration: "0.6s",
                  transitionTimingFunction: "ease",
                  transitionDelay: ctaDelay,
                }
              : { opacity: 0, transform: "translateY(16px) scale(0.95)" }
          }
        >
          <span className="absolute inset-0 rounded-full bg-indigo-600 transition-all duration-300 group-hover:bg-indigo-500" />
          <span className="absolute inset-0 rounded-full ring-1 ring-indigo-500/0 group-hover:ring-indigo-500/50 transition-all duration-300 group-hover:shadow-[0_0_20px_4px_rgba(99,102,241,0.25)]" />
          <span className="relative flex items-center gap-2">
            View Projects
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        </a>

        {/* Scroll indicator */}
        <div
          ref={scrollIndicatorRef}
          className="mt-16 flex flex-col items-center gap-2"
          style={{
            opacity: indicatorVisible ? 1 : 0,
            transform: indicatorVisible ? "translateY(0)" : "translateY(-12px)",
            transitionProperty: "opacity, transform",
            transitionDuration: "0.5s",
            transitionTimingFunction: "ease",
            transitionDelay: indicatorDelay,
          }}
        >
          <span className="text-zinc-600 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-zinc-600 to-transparent relative overflow-hidden">
            <div
              className="absolute top-0 left-0 w-full bg-indigo-500/60"
              style={{
                height: "40%",
                animation: "scrollDrop 1.8s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scrollDrop {
          0%   { transform: translateY(-100%); opacity: 1; }
          80%  { opacity: 1; }
          100% { transform: translateY(260%); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
