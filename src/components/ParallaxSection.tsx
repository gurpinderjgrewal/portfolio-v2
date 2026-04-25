"use client";

import { useEffect, useMemo, useState } from "react";

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function ParallaxSection({
  id,
  eyebrow,
  title,
  description,
  videoSrc,
  speed = 0.18,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  videoSrc?: string;
  speed?: number;
}) {
  const [scrollY, setScrollY] = useState(0);

  const reduceMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(() => setScrollY(window.scrollY || 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduceMotion]);

  const bgShift = reduceMotion ? 0 : clamp(scrollY * speed, 0, 220);

  return (
    <section
      id={id}
      className="relative overflow-hidden min-h-screen flex items-center snap-start scroll-mt-14"
    >
      <div className="absolute inset-0 -z-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-45"
          style={{
            transform: `translate3d(0, ${bgShift}px, 0)`,
            willChange: reduceMotion ? undefined : "transform",
          }}
        >
          {videoSrc ? (
            <video
              className="absolute inset-0 h-full w-full object-cover object-[72%_50%] scale-[1.08]"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[color:var(--background)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(185,28,28,0.45),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_75%,rgba(217,119,6,0.25),transparent_60%)]" />
          <div className="absolute inset-0 opacity-[0.10] mix-blend-overlay bg-[linear-gradient(120deg,rgba(253,236,210,0.18)_0%,transparent_45%,rgba(253,236,210,0.12)_100%)]" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 w-full">
        <div className="max-w-2xl rounded-3xl border border-amber-600/20 bg-black/45 backdrop-blur supports-[backdrop-filter]:bg-[#120a06]/40 p-6 sm:p-10 shadow-[0_0_60px_rgba(185,28,28,0.1)]">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-600/30 bg-[#120a06]/60 px-4 py-2 text-sm text-amber-100/80 shadow-[0_0_15px_rgba(217,119,6,0.2)]">
            <span className="h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_20px_rgba(217,119,6,0.9)]" />
            {eyebrow}
          </div>

          <h2 className="mt-6 text-3xl sm:text-4xl font-semibold tracking-tight text-amber-50 drop-shadow-[0_2px_10px_rgba(185,28,28,0.3)]">
            {title}
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[color:var(--muted)] mix-blend-plus-lighter">
            {description}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 text-sm text-yellow-50/80">
            <div className="rounded-2xl border border-amber-800/30 bg-[#1f0f0a]/50 p-5 hover:bg-[#2a140d]/60 transition-colors shadow-inner shadow-amber-900/20">
              Placeholder card
            </div>
            <div className="rounded-2xl border border-amber-800/30 bg-[#1f0f0a]/50 p-5 hover:bg-[#2a140d]/60 transition-colors shadow-inner shadow-amber-900/20">
              Placeholder card
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

