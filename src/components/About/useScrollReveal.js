"use client";
import { useEffect, useRef, useState } from "react";

export function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const [state, setState] = useState("hidden");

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
        threshold: options.threshold ?? 0.12,
        rootMargin: options.rootMargin ?? "0px 0px -60px 0px",
      }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, state];
}

export function scrollStyle(state, delay = "0ms", direction = "up") {
  const base = {
    transitionProperty: "opacity, transform",
    transitionTimingFunction: "ease",
  };
  const map = {
    hidden:  { ...base, opacity: 0, transform: direction === "up" ? "translateY(32px)"  : "translateY(-32px)", transitionDuration: "0.7s",   transitionDelay: delay },
    visible: { ...base, opacity: 1, transform: "translateY(0)",                                                 transitionDuration: "0.7s",   transitionDelay: delay },
    exited:  { ...base, opacity: 0, transform: direction === "up" ? "translateY(-20px)" : "translateY(20px)",  transitionDuration: "0.45s",  transitionDelay: "0ms" },
  };
  return map[state] ?? map.hidden;
}