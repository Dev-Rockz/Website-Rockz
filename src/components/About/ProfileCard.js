"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const QUOTE =
  "Code is craft. Every line is a decision, every function a philosophy.";

// ── macOS traffic light dots ──────────────────────────────────────────────────
function TrafficLights() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3 border-b border-zinc-700/50">
      <span
        className="w-3 h-3 rounded-full bg-red-500/80"
        style={{ boxShadow: "0 0 6px rgba(239,68,68,0.5)" }}
      />
      <span
        className="w-3 h-3 rounded-full bg-yellow-400/80"
        style={{ boxShadow: "0 0 6px rgba(250,204,21,0.5)" }}
      />
      <span
        className="w-3 h-3 rounded-full bg-green-500/80"
        style={{ boxShadow: "0 0 6px rgba(34,197,94,0.5)" }}
      />
      <span className="flex-1 text-center text-[10px] text-zinc-500 tracking-widest pr-10 select-none">
        rocky.dev
      </span>
    </div>
  );
}

// ── Animated floating card ────────────────────────────────────────────────────
export function ProfileCard({
  scrollStyle,
  imgState,
  imgRef,
  quoteState,
  quoteRef,
}) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  // Idle float animation via CSS — injected once
  useEffect(() => {
    const id = "mac-card-keyframes";
    if (document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.textContent = `
      @keyframes macFloat {
        0%, 100% { transform: translateY(0px);   }
        50%       { transform: translateY(-8px);  }
      }
      @keyframes glowPulse {
        0%, 100% { opacity: 0.4; }
        50%       { opacity: 0.8; }
      }
    `;
    document.head.appendChild(style);
  }, []);

  function onMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2); // -1 → 1
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: dy * -8, y: dx * 8 });
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }

  function onMouseLeave() {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  }

  const cardTransform = hovered
    ? `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.03)`
    : "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";

  return (
    <div className="flex flex-col items-center lg:items-start gap-10 lg:w-[38%] shrink-0">
      {/* ── Mac window card ── */}
      <div
        ref={imgRef}
        style={scrollStyle(imgState, "0ms")}
        className="relative w-full lg:w-75"
      >
        {/* Idle float wrapper */}
        <div
          style={{
            animationName: hovered ? "none" : "macFloat",
            animationDuration: "4s",
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
          }}
        >
          {/* Glow behind card */}
          <div
            className="absolute -inset-3 rounded-2xl"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(99,102,241,0.25) 0%, transparent 70%)",
              animationName: hovered ? "none" : "glowPulse",
              animationDuration: "4s",
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
              filter: "blur(12px)",
            }}
          />

          {/* Card shell */}
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            style={{
              transform: cardTransform,
              transitionProperty: "transform",
              transitionDuration: "0.35s",
              transitionTimingFunction: "ease",
              willChange: "transform",
              background: "rgba(24,24,27,0.85)",
              backdropFilter: "blur(16px)",
              borderRadius: "16px",
              border: "1px solid rgba(99,102,241,0.2)",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {/* Mouse-follow glow inside card */}
            {hovered && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, rgba(99,102,241,0.12) 0%, transparent 60%)`,
                  pointerEvents: "none",
                  zIndex: 10,
                }}
              />
            )}

            {/* macOS title bar */}
            <TrafficLights />

            {/* Photo */}
            <div className="relative w-full h-72 lg:h-80">
              <Image
                src="/images/rockz.jpg"
                alt="Rocky M. Pabalate"
                fill
                className="object-cover object-top"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
            </div>

            {/* Name bar at bottom of card */}
            <div className="px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-white text-sm font-semibold">
                  Rocky M. Pabalate
                </p>
                <p className="text-indigo-400 text-xs tracking-wide">
                  Full-Stack · Mobile Dev
                </p>
              </div>
              {/* Status dot */}
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full bg-green-400"
                  style={{ boxShadow: "0 0 6px rgba(74,222,128,0.8)" }}
                />
                <span className="text-zinc-500 text-[10px]">Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Quote ── */}
      <div
        ref={quoteRef}
        style={scrollStyle(quoteState, "120ms")}
        className="relative max-w-xs"
      >
        <span
          className="absolute -top-6 -left-2 text-7xl font-serif leading-none text-indigo-500/20 select-none"
          aria-hidden="true"
        >
          "
        </span>
        <blockquote className="relative pl-4 border-l-2 border-indigo-500/40">
          <p className="text-zinc-400 text-sm leading-relaxed italic">
            {QUOTE}
          </p>
          <footer className="mt-3 text-xs text-indigo-400 font-medium tracking-wider uppercase">
            — Rocky
          </footer>
        </blockquote>
      </div>
    </div>
  );
}
