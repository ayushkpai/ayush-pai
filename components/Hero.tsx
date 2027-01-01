"use client";

import { useEffect, useRef } from "react";

const WALLPAPERS = [
  "/images/wallpapers/wallpaper-1.png",
  "/images/wallpapers/wallpaper-2.png",
  "/images/wallpapers/wallpaper-3.png",
  "/images/wallpapers/wallpaper-4.png",
  "/images/wallpapers/wallpaper-5.png",
];

export default function Hero() {
  const heroGlowRef = useRef<HTMLDivElement>(null);
  const wallpaperRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const pick = WALLPAPERS[Math.floor(Math.random() * WALLPAPERS.length)];
    if (wallpaperRef.current) wallpaperRef.current.src = pick;
  }, []);

  const onHeroPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const glow = heroGlowRef.current;
    if (!glow) return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    glow.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
    glow.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
    glow.style.opacity = "1";
  };

  return (
    <section
      className="hero-section relative m-4 overflow-hidden rounded-3xl"
      aria-label="Hero"
      onPointerMove={onHeroPointerMove}
      onPointerLeave={() => {
        if (heroGlowRef.current) heroGlowRef.current.style.opacity = "0";
      }}
    >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={wallpaperRef}
          src={WALLPAPERS[0]}
          alt=""
          width="1671"
          height="941"
          fetchPriority="high"
          decoding="async"
          className="hero-wallpaper absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-white/10 dark:bg-[#0e0d1a]/15"></div>
        <div
          id="heroGlow"
          ref={heroGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
        ></div>
        <div className="relative z-10 flex h-full items-center justify-center px-4">
          <div className="liquid-glass relative flex items-center justify-center gap-4 rounded-3xl px-6 py-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.png"
              alt="Ayush Pai logo"
              width="1254"
              height="1254"
              decoding="async"
              className="h-12 w-12 flex-none rounded-full border border-[#5966cc]/40 object-cover dark:border-[#8c97ea]/40"
            />
            <div className="hero-name border-l-2 border-[#5966cc] pl-4 text-left dark:border-[#8c97ea]">
              <p className="text-2xl font-bold tracking-tight text-[#5966cc] sm:text-3xl dark:text-[#8c97ea]">
                Ayush
              </p>
              <p className="text-3xl font-bold tracking-tight text-[#eb58e3] sm:text-4xl dark:text-[#eb58e3]">
                Pai
              </p>
            </div>
          </div>
        </div>
        <div
          id="scrollHint"
          className="liquid-glass pointer-events-none absolute top-[66%] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 rounded-full px-4 py-2 text-zinc-900 transition-opacity duration-300 dark:text-[#2a1f7a]"
        >
          <span className="text-[0.65rem] font-bold uppercase tracking-[0.25em]">
            scroll
          </span>
          <svg
            className="h-5 w-5 animate-bounce"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
    </section>
  );
}
