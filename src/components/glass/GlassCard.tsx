"use client"

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export interface GlassCardProps {
  className?: string;
  children: React.ReactNode;
  variant?: "default" | "dark" | "elevated";
  delay?: number;
}

export const GlassCard = ({
  className,
  children,
  variant = "default",
  delay = 0,
}: GlassCardProps) => {
  const classNames = cn(
    "liquid-glass",
    variant === "dark" && "liquid-glass-dark",
    variant === "elevated" && "shadow-xl",
    className,
  );

  return (
    <motion.div
      className={classNames}
      style={{ transitionDelay: `${delay}s` }}
      variants={
        variant === "default"
          ? {}
          : {
              whileHover: {
                scale: variant === "elevated" ? 1.02 : 1,
              },
            }
      }
    >
      {children}
    </motion.div>
  );
};