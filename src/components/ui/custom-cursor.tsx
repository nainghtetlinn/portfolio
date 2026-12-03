"use client";

import { useEffect, useRef } from "react";

interface CustomCursorProps {
  initialX?: number;
  initialY?: number;
}

export const CustomCursor = ({
  initialX = 0,
  initialY = 0,
}: CustomCursorProps) => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    document.documentElement.classList.add("hide-default-cursor");

    let curX = initialX;
    let curY = initialY;
    let targetX = initialX;
    let targetY = initialY;
    let curScale = 0.2;
    let targetScale = 0.5;
    let rafId = 0;
    let lastTime = performance.now();

    let hoveredEl: HTMLElement | null = null;
    let hoveredRect: DOMRect | null = null;

    const applyTransform = () => {
      el.style.transform = `translate3d(${curX - 32}px, ${curY - 32}px, 0) scale(${curScale})`;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const posFactor = 1 - Math.exp(-32 * dt);
      const scaleFactor = 1 - Math.exp(-18 * dt);

      curX += (targetX - curX) * posFactor;
      curY += (targetY - curY) * posFactor;
      curScale += (targetScale - curScale) * scaleFactor;

      applyTransform();

      if (
        Math.abs(targetX - curX) > 0.05 ||
        Math.abs(targetY - curY) > 0.05 ||
        Math.abs(targetScale - curScale) > 0.002
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        curX = targetX;
        curY = targetY;
        curScale = targetScale;
        applyTransform();
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (rafId !== 0) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    // Start initial fade-in & scale-up animation immediately
    el.style.opacity = "1";
    scheduleTick();

    const updateMousePosition = (e: MouseEvent) => {
      if (hoveredEl && hoveredRect) {
        const centerX = hoveredRect.left + hoveredRect.width / 2;
        const centerY = hoveredRect.top + hoveredRect.height / 2;
        targetX = centerX + (e.clientX - centerX) * 0.5;
        targetY = centerY + (e.clientY - centerY) * 0.5;
      } else {
        targetX = e.clientX;
        targetY = e.clientY;
      }
      scheduleTick();
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive =
        target?.closest("a") ||
        target?.closest("button") ||
        target?.closest(".cursor-hover");

      if (interactive) {
        if (interactive !== hoveredEl) {
          hoveredEl = interactive as HTMLElement;
          hoveredRect = interactive.getBoundingClientRect();
          targetScale = 1;
          scheduleTick();
        }
      } else if (hoveredEl !== null) {
        hoveredEl = null;
        hoveredRect = null;
        targetScale = 0.5;
        scheduleTick();
      }
    };

    const handleScroll = () => {
      if (hoveredEl) {
        hoveredRect = hoveredEl.getBoundingClientRect();
      }
    };

    window.addEventListener("mousemove", updateMousePosition, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.documentElement.classList.remove("hide-default-cursor");
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [initialX, initialY]);

  return (
    <div
      ref={cursorRef}
      style={{
        opacity: 0,
        transform: `translate3d(${initialX - 32}px, ${initialY - 32}px, 0) scale(0.2)`,
      }}
      className="pointer-events-none fixed top-0 left-0 z-22092002 h-16 w-16 rounded-full bg-white mix-blend-difference transition-opacity duration-200 will-change-transform"
    />
  );
};
