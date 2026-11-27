"use client";

import { useMenuStore } from "@/lib/menu-store";
import { cn } from "@/lib/utils";
import { LuMenu, LuX } from "react-icons/lu";
import { Button } from "@/components/ui/button";

export const MenuToggleBtn = () => {
  const { isOpen, toggle } = useMenuStore();

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-expanded={isOpen}
      aria-label="Toggle menu"
      className="hover:text-primary cursor-pointer md:hidden"
    >
      <span className="relative inline-flex size-5 items-center justify-center">
        <LuX
          className={cn(
            "absolute size-5 transition-all duration-200",
            isOpen ? "scale-100 rotate-0 opacity-100" : "scale-75 rotate-90 opacity-0",
          )}
        />
        <LuMenu
          className={cn(
            "absolute size-5 transition-all duration-200",
            isOpen ? "scale-75 -rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100",
          )}
        />
      </span>
    </Button>
  );
};
