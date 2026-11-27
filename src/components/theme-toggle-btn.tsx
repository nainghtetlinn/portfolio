"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export const ThemeToggleBtn = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const clipPathId = React.useId();

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="hover:text-primary cursor-pointer"
      aria-label="Toggle theme"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        fill="currentColor"
        strokeLinecap="round"
        viewBox="0 0 32 32"
        className="size-5 transition-transform duration-300 active:scale-95"
      >
        <clipPath id={clipPathId}>
          <path
            d="M0-5h30a1 1 0 0 0 9 13v24H0Z"
            className="-translate-x-3 translate-y-2.5 transition-transform duration-350 ease-in-out dark:translate-x-0 dark:translate-y-0"
          />
        </clipPath>
        <g clipPath={`url(#${clipPathId})`}>
          <circle
            cx="16"
            cy="16"
            r="10"
            className="scale-100 transition-transform duration-350 ease-in-out dark:scale-80"
            style={{ transformOrigin: "16px 16px" }}
          />
          <g
            stroke="currentColor"
            strokeWidth="1.5"
            className="scale-50 -rotate-100 opacity-0 transition-all duration-350 ease-in-out dark:scale-100 dark:rotate-0 dark:opacity-100"
            style={{ transformOrigin: "16px 16px" }}
          >
            <path d="M16 5.5v-4" />
            <path d="M16 30.5v-4" />
            <path d="M1.5 16h4" />
            <path d="M26.5 16h4" />
            <path d="m23.4 8.6 2.8-2.8" />
            <path d="m5.7 26.3 2.9-2.9" />
            <path d="m5.8 5.8 2.8 2.8" />
            <path d="m23.4 23.4 2.9 2.9" />
          </g>
        </g>
      </svg>
    </Button>
  );
};
