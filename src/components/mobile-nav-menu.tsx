"use client";

import { useMenuStore } from "@/lib/menu-store";
import { cn } from "@/lib/utils";
import Link from "next/link";

export const MobileNavMenu = () => {
  const isOpen = useMenuStore((state) => state.isOpen);
  return (
    <div
      aria-hidden={!isOpen}
      inert={!isOpen || undefined}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-300 ease-in-out md:hidden",
        isOpen
          ? "grid-rows-[1fr] opacity-100"
          : "pointer-events-none grid-rows-[0fr] opacity-0",
      )}
    >
      <div className="overflow-hidden">
        {/* Nav links */}
        <ul className="space-y-2 pb-4">
          <li>
            <a
              href={"/"}
              className="hover:text-primary hover:bg-accent inline-block w-full cursor-pointer p-2 text-center transition-all duration-300"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href={"/#about"}
              className="hover:text-primary hover:bg-accent inline-block w-full cursor-pointer p-2 text-center transition-all duration-300"
            >
              About
            </a>
          </li>
          <li>
            <Link
              href={"/projects"}
              className="hover:text-primary hover:bg-accent inline-block w-full cursor-pointer p-2 text-center transition-all duration-300"
            >
              Projects
            </Link>
          </li>
          <li>
            <a
              href={"/#contact"}
              className="hover:text-primary hover:bg-accent inline-block w-full cursor-pointer p-2 text-center transition-all duration-300"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};
