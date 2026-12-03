"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { LuMove, LuShuffle, LuSkipForward } from "react-icons/lu";
import { Frame } from "@/components/frame";
import type { PortraitPuzzleCanvasHandle } from "@/components/portrait-puzzle-canvas";
import { Button } from "@/components/ui/button";

const HINT_STORAGE_KEY = "puzzle-hint-seen";

// Lazy-load the heavy WebGL puzzle canvas — keeps initial bundle lean.
const PortraitPuzzleCanvas = dynamic(
  () =>
    import("@/components/portrait-puzzle-canvas").then((m) => ({
      default: m.PortraitPuzzleCanvas,
    })),
  { ssr: false },
);

export const Bio = () => {
  const puzzleRef = useRef<PortraitPuzzleCanvasHandle>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [hasMounted, setHasMounted] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [alignment, setAlignment] = useState(0);
  const [isSolved, setIsSolved] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [showSolvedBanner, setShowSolvedBanner] = useState(false);

  // Mount the heavy Three.js canvas only when the frame actually enters the
  // viewport (no positive rootMargin so desktop initial load stays lean), and
  // pause its render loop whenever it scrolls back out of view.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const intersecting = entry.isIntersecting;
        setIsInView(intersecting);
        if (intersecting) {
          setHasMounted(true);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSolved = useCallback(async () => {
    setIsSolved(true);
    setShowSolvedBanner(true);

    // Fire confetti from the frame's center (lazy-loaded only on solve)
    const el = containerRef.current;
    if (el) {
      const { default: confetti } = await import("canvas-confetti");
      const rect = el.getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;

      const burst = (angle: number, spread: number) =>
        confetti({
          particleCount: 50,
          angle,
          spread,
          origin: { x, y },
          colors: ["#fbbf24", "#f97316", "#ef4444", "#8b5cf6", "#3b82f6"],
          gravity: 0.8,
          ticks: 120,
          disableForReducedMotion: true,
        });

      burst(60, 55);
      burst(120, 55);
    }

    // Auto-hide the banner after 2s
    setTimeout(() => setShowSolvedBanner(false), 2000);
  }, []);
  const handleAlignment = useCallback((pct: number) => setAlignment(pct), []);

  const handleFirstInteract = useCallback(() => {
    setShowHint(false);
    try {
      localStorage.setItem(HINT_STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  }, []);

  const handleSkip = useCallback(() => {
    puzzleRef.current?.solveNow();
  }, []);

  const handleShuffle = useCallback(() => {
    setIsSolved(false);
    setAlignment(0);
    puzzleRef.current?.scrambleAgain();
  }, []);

  return (
    <section className="relative lg:flex lg:items-center">
      <article className="px-4 md:px-8">
        <p className="text-foreground/80 text-justify">
          &gt; Hello! I&apos;m Naing Htet Linn, a full-stack web developer and
          React Native developer with a strong foundation in building
          responsive, scalable applications. My journey in software development
          began with a curiosity about how the apps on our everyday devices
          work. <br />
          &gt; I work across the full-stack using technologies like TypeScript,
          React, Next.js, Express, NestJS, React Native, MongoDB, PostgreSQL,
          and Spring Boot, and I enjoy designing applications from backend
          architecture to polished user interfaces. <br />
          &gt; Outside of development, I love experimenting with Arduino
          projects, playing volleyball, badminton, and chess, and enjoying a cup
          of black coffee while exploring new technologies.
        </p>
      </article>

      <div
        ref={containerRef}
        className="mt-4 flex items-center justify-center p-4 lg:mt-0"
      >
        <div className="relative">
          <Frame className="relative aspect-square w-72 sm:w-80 lg:w-90 xl:w-96">
            {hasMounted && (
              <PortraitPuzzleCanvas
                ref={puzzleRef}
                isActive={isInView}
                onSolved={handleSolved}
                onFirstInteract={handleFirstInteract}
                onAlignmentChange={handleAlignment}
                className="absolute inset-0"
              />
            )}
          </Frame>

          {/* First-visit drag hint overlay */}
          {showHint && (
            <div className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-black/40 backdrop-blur-[2px] transition-opacity duration-500">
              <LuMove className="h-8 w-8 animate-pulse text-white/90" />
              <span className="text-sm font-medium text-white/90 select-none">
                Drag to solve
              </span>
            </div>
          )}

          {/* Solved celebration banner */}
          <div
            className={`pointer-events-none absolute inset-0 z-40 flex items-center justify-center transition-opacity duration-500 ${showSolvedBanner ? "opacity-100" : "opacity-0"}`}
          >
            <span className="rounded-lg bg-black/50 px-4 py-2 text-lg font-bold text-white backdrop-blur-sm select-none">
              Solved!
            </span>
          </div>

          <div className="absolute right-4 bottom-4 z-30 flex items-center gap-1">
            {/* Alignment percentage */}
            <span className="bg-background/60 text-foreground/80 rounded px-1.5 py-0.5 font-mono text-xs tabular-nums backdrop-blur-sm lg:text-sm">
              {alignment}%
            </span>
            {/* Skip / Shuffle button */}
            {!isSolved ? (
              <Button
                onClick={handleSkip}
                aria-label="Skip puzzle"
                variant={"secondary"}
                size={"icon"}
              >
                <LuSkipForward />
              </Button>
            ) : (
              <Button
                onClick={handleShuffle}
                aria-label="Shuffle puzzle"
                variant={"secondary"}
                size={"icon"}
              >
                <LuShuffle />
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
