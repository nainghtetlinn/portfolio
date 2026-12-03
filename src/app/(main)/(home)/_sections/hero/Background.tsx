"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Lazy-load the WebGL particle system — it's the heaviest piece of JS on
// this page. Deferring it until idle keeps Time-to-Interactive fast and avoids
// blocking the LCP paint. The CSS grid background below acts as a placeholder.
const Particles = dynamic(
  () => import("@/components/ui/particles").then((m) => ({ default: m.Particles })),
  { ssr: false, loading: () => null },
);

const PARTICLE_COLORS = [
  "#ff914d",
  "#d0c87a",
  "#88a6c9",
  "#8aa1ff",
  "#ff8a78",
  "#d56b96",
  "#2acfa4",
  "#60e09a",
  "#7e6bf2",
];

function getParticleCount(): number {
  const width = window.innerWidth;
  if (width <= 768) return 120;
  if (width <= 1024) return 200;
  return 250;
}

export const Background = () => {
  const [particleCount, setParticleCount] = useState<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const mountParticles = () => {
      setParticleCount(getParticleCount());
    };

    const scheduleIdleMount = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(mountParticles, { timeout: 3000 });
      } else {
        timerId = setTimeout(mountParticles, 1500);
      }
    };

    if (document.readyState === "complete") {
      scheduleIdleMount();
    } else {
      window.addEventListener("load", scheduleIdleMount, { once: true });
    }

    return () => {
      window.removeEventListener("load", scheduleIdleMount);
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
    };
  }, []);

  return (
    <div className="absolute inset-0 -z-10">
      {/* Dual Gradient Overlay Background */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          backgroundImage: `
        linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px)
      `,
          backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%",
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage: `
        linear-gradient(to right, rgba(75, 85, 99, 0.2) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(75, 85, 99, 0.2) 1px, transparent 1px)
      `,
          backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%",
        }}
      />

      {particleCount !== null && (
        <Particles
          particleColors={PARTICLE_COLORS}
          particleCount={particleCount}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={false}
          alphaParticles={true}
          disableRotation={true}
          className="absolute inset-0"
        />
      )}
    </div>
  );
};
