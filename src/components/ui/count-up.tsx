"use client";

import { useCallback, useEffect, useRef } from "react";

interface CountUpProps {
  to: number;
  from?: number;
  direction?: "up" | "down";
  delay?: number;
  duration?: number;
  className?: string;
  startWhen?: boolean;
  separator?: string;
  onStart?: () => void;
  onEnd?: () => void;
}

export const CountUp = ({
  to,
  from = 0,
  direction = "up",
  delay = 0,
  duration = 2,
  className = "",
  startWhen = true,
  separator = "",
  onStart,
  onEnd,
}: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  const getDecimalPlaces = (num: number): number => {
    const str = num.toString();
    if (str.includes(".")) {
      const decimals = str.split(".")[1];
      if (parseInt(decimals) !== 0) {
        return decimals.length;
      }
    }
    return 0;
  };

  const maxDecimals = Math.max(getDecimalPlaces(from), getDecimalPlaces(to));

  const formatValue = useCallback(
    (latest: number) => {
      const hasDecimals = maxDecimals > 0;

      const options: Intl.NumberFormatOptions = {
        useGrouping: !!separator,
        minimumFractionDigits: hasDecimals ? maxDecimals : 0,
        maximumFractionDigits: hasDecimals ? maxDecimals : 0,
      };

      const formattedNumber = Intl.NumberFormat("en-US", options).format(
        latest,
      );

      return separator
        ? formattedNumber.replace(/,/g, separator)
        : formattedNumber;
    },
    [maxDecimals, separator],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || !startWhen || hasAnimated.current) return;

    const startVal = direction === "down" ? to : from;
    const endVal = direction === "down" ? from : to;
    const durationMs = Math.max(duration * 1000, 1);

    let rafId = 0;
    let delayId: ReturnType<typeof setTimeout> | undefined;

    const startAnimation = () => {
      hasAnimated.current = true;
      onStart?.();
      el.textContent = formatValue(startVal);

      delayId = setTimeout(() => {
        const startTime = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - startTime) / durationMs, 1);
          // Ease-out cubic for smooth deceleration similar to spring settle
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = startVal + (endVal - startVal) * eased;
          el.textContent = formatValue(progress >= 1 ? endVal : current);

          if (progress < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            onEnd?.();
          }
        };
        rafId = requestAnimationFrame(step);
      }, delay * 1000);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          startAnimation();
        }
      },
      { rootMargin: "0px" },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (delayId) clearTimeout(delayId);
      cancelAnimationFrame(rafId);
    };
  }, [startWhen, direction, from, to, delay, duration, formatValue, onStart, onEnd]);

  return (
    <span className={className} ref={ref} suppressHydrationWarning>
      {direction === "down" ? from : to}
    </span>
  );
};
