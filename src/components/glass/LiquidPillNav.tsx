"use client"

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useRef, forwardRef } from "react";

export interface LiquidPillNavProps {
  className?: string;
  activeIndex: number;
  onSelect: (index: number) => void;
  items: { label: string; href?: string; disabled?: boolean }[];
}

export const LiquidPillNav = forwardRef<HTMLDivElement, LiquidPillNavProps>(({
  className,
  activeIndex,
  onSelect,
  items,
}, ref) => {
  const componentRef = useRef<HTMLDivElement>(null);

  return (
    <motion.nav
      ref={componentRef}
      className={cn(className)}
      aria-label="Main navigation"
    >
      <div style={{ display: "flex", gap: 1 }}>
        {items.map((item, index) => {
          const itemIndex = index;
          return (
            <motion.button
              key={index}
              type="button"
              onClick={() => !item.disabled && onSelect(itemIndex)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "nav-pill-inactive",
                {
                  "nav-pill-active": activeIndex === itemIndex,
                  "peer-disabled": item.disabled,
                },
              )}
              disabled={item.disabled}
              layoutId={`pill-${itemIndex}`}
            >
              {item.label}
              {activeIndex === itemIndex && (
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "full",
                    background: "rgba(16, 185, 129, 0.15)",
                    transform: "scaleX(1)",
                    transitionProperty: "transform",
                    transitionDuration: "0.2s",
                    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                  aria-hidden="true"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
});