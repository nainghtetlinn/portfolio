"use client";

import { useMenuStore } from "@/lib/menu-store";
import { useEffect, useRef } from "react";

export const NavbarBackdrop = () => {
  const isOpen = useMenuStore((state) => state.isOpen);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = backdropRef.current;
    if (!el) return;

    const updateOpacity = () => {
      if (isOpen) {
        el.style.opacity = "1";
      } else {
        const scrollOpacity = Math.min(1, Math.max(0, window.scrollY / 80));
        el.style.opacity = String(scrollOpacity);
      }
    };

    updateOpacity();
    window.addEventListener("scroll", updateOpacity, { passive: true });
    return () => window.removeEventListener("scroll", updateOpacity);
  }, [isOpen]);

  return (
    <div
      ref={backdropRef}
      style={{ opacity: isOpen ? 1 : 0 }}
      className="bg-background/70 absolute inset-0 border-b backdrop-blur-xs transition-opacity duration-300 ease-in-out"
    />
  );
};
