"use client";

import { useEffect, useRef } from "react";

type TiltCardProps = {
  children: React.ReactNode;
  innerClass: string;
  reveal?: string;
  category?: string;
  className?: string;
  hidden?: boolean;
};

export default function TiltCard({
  children,
  innerClass,
  reveal,
  category,
  className = "",
  hidden,
}: TiltCardProps) {
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = innerRef.current;
    if (!card) return;
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const maxTilt = 5;
    const maxStick = 10;
    const reset = () => {
      card.classList.remove("is-tilting");
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
      card.style.removeProperty("--stick-x");
      card.style.removeProperty("--stick-y");
    };
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      card.classList.add("is-tilting");
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = (card.parentElement || card).getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      const tiltX = (py - 0.5) * 2 * maxTilt;
      const tiltY = (0.5 - px) * 2 * maxTilt;
      const stickX = (px - 0.5) * 2 * maxStick;
      const stickY = (py - 0.5) * 2 * maxStick;
      card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
      card.style.setProperty("--stick-x", `${stickX.toFixed(2)}px`);
      card.style.setProperty("--stick-y", `${stickY.toFixed(2)}px`);
      if (!card.classList.contains("is-tilting")) card.classList.add("is-tilting");
    };
    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", reset);
    card.addEventListener("pointercancel", reset);
    return () => {
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", reset);
      card.removeEventListener("pointercancel", reset);
    };
  }, []);

  return (
    <div
      className={`tilt-card ${className}`.trim()}
      data-reveal={reveal || "up"}
      data-category={category}
      aria-hidden={hidden === undefined ? undefined : hidden ? "true" : "false"}
    >
      <div ref={innerRef} className={`tilt-card-inner ${innerClass}`}>
        {children}
      </div>
    </div>
  );
}
