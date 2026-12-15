"use client"

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export interface BubblePopProps {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}

export const BubblePop = ({
  className,
  children,
  delay = 0,
}: BubblePopProps) => {
  return (
    <motion.div
      className={cn("bubble-pop-enter", className)}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </motion.div>
  );
};