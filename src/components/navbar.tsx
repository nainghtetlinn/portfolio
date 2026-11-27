"use client";

import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { FiGithub } from "react-icons/fi";
import { MenuToggleBtn } from "./menu-toggle-btn";
import { MobileNavMenu } from "./mobile-nav-menu";
import { NavbarBackdrop } from "./navbar-backdrop";
import { ThemeToggleBtn } from "./theme-toggle-btn";
import Link from "next/link";
import { Button } from "./ui/button";

export const Navbar = ({ githubUrl }: { githubUrl: string }) => {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const latest = window.scrollY;
      const previous = lastScrollY.current;
      lastScrollY.current = latest;

      if (latest > previous && latest > 200) {
        setHidden(true);
      } else {
        setHidden(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-50 w-full transition-[transform,opacity] duration-350 ease-in-out",
          hidden ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100",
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
