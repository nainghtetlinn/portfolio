"use client";

import { Logo } from "@/components/ui/logo";
import { useMenuStore } from "@/lib/menu-store";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { FiGithub } from "react-icons/fi";
import { MenuToggleBtn } from "./menu-toggle-btn";
import { MobileNavMenu } from "./mobile-nav-menu";
import { NavbarBackdrop } from "./navbar-backdrop";
import { ThemeToggleBtn } from "./theme-toggle-btn";
import Link from "next/link";
import { Button } from "./ui/button";

const HIDE_SCROLL_OFFSET = 200;
const SCROLL_DELTA_THRESHOLD = 8;

export const Navbar = ({ githubUrl }: { githubUrl: string }) => {
  const isMenuOpen = useMenuStore((state) => state.isOpen);
  const [hidden, setHidden] = useState(false);
  const hiddenRef = useRef(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    let rafId: number | null = null;

    const updateVisibility = () => {
      rafId = null;
      const latest = window.scrollY;
      const diff = latest - lastScrollY.current;

      let nextHidden = hiddenRef.current;

      if (latest <= HIDE_SCROLL_OFFSET) {
        nextHidden = false;
        lastScrollY.current = latest;
      } else if (diff > SCROLL_DELTA_THRESHOLD) {
        nextHidden = true;
        lastScrollY.current = latest;
      } else if (diff < -SCROLL_DELTA_THRESHOLD) {
        nextHidden = false;
        lastScrollY.current = latest;
      }

      if (nextHidden !== hiddenRef.current) {
        hiddenRef.current = nextHidden;
        setHidden(nextHidden);
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateVisibility);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const isHidden = hidden && !isMenuOpen;

  return (
    <>
      <header
        onFocus={() => {
          if (hiddenRef.current) {
            hiddenRef.current = false;
            setHidden(false);
          }
        }}
        className={cn(
          "fixed top-0 z-50 w-full transition-[translate,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isHidden
            ? "pointer-events-none -translate-y-full opacity-0"
            : "translate-y-0 opacity-100",
        )}
      >
        <NavbarBackdrop />

        <nav className="text-foreground relative z-10 container mx-auto px-4 md:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <a href={"/"}>
              <Logo />
            </a>

            {/* Nav links */}
            <ul className="hidden items-center gap-4 md:flex lg:gap-6">
              <li>
                <Button
                  asChild
                  variant={"ghost"}
                  size={"lg"}
                  className="font-sans font-normal"
                >
                  <a href={"/"}>Home</a>
                </Button>
              </li>
              <li>
                <Button
                  asChild
                  variant={"ghost"}
                  size={"lg"}
                  className="font-sans font-normal"
                >
                  <a href={"/#about"}>About</a>
                </Button>
              </li>
              <li>
                <Button
                  asChild
                  variant={"ghost"}
                  size={"lg"}
                  className="font-sans font-normal"
                >
                  <Link href={"/projects"}>Projects</Link>
                </Button>
              </li>
              <li>
                <Button
                  asChild
                  variant={"ghost"}
                  size={"lg"}
                  className="font-sans font-normal"
                >
                  <a href={"/#contact"}>Contact</a>
                </Button>
              </li>
            </ul>

            <div className="flex items-center gap-3">
              {/* Github */}
              <Button asChild variant={"ghost"} size={"icon"}>
                <a
                  href={githubUrl}
                  target="_blank"
                  aria-label="Github account url"
                >
                  <FiGithub />
                </a>
              </Button>

              {/* Theme Toggle */}
              <ThemeToggleBtn />

              {/* Menu Toggle */}
              <MenuToggleBtn />
            </div>
          </div>

          <MobileNavMenu />
        </nav>
      </header>
    </>
  );
};
