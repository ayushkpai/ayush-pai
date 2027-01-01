"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const hide = () => {
      setHidden(true);
      setTimeout(() => setMounted(false), 550);
    };
    if (document.readyState === "complete") {
      hide();
    } else {
      window.addEventListener("load", hide, { once: true });
    }
    return () => window.removeEventListener("load", hide);
  }, []);

  if (!mounted) return null;
  return (
    <div
      id="pageLoader"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#f5f4fb] backdrop-blur-sm transition-opacity duration-500 dark:bg-[#0e0d1a] ${
        hidden ? "pointer-events-none opacity-0" : ""
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-2 rounded-full bg-[#5966cc]/20 blur-xl dark:bg-[#8c97ea]/20"></div>
          <div className="loader-ring h-12 w-12 animate-spin rounded-full"></div>
        </div>
        <p className="text-sm font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
          Loading…
        </p>
      </div>
    </div>
  );
}
