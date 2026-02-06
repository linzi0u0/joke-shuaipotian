"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface GlowOrbProps {
  className?: string;
  color?: string;
  size?: string;
  delay?: number;
}

export function GlowOrb({
  className,
  color = "bg-purple-500",
  size = "w-72 h-72",
  delay = 0,
}: GlowOrbProps) {
  return (
    <motion.div
      className={cn("absolute rounded-full glow pointer-events-none", color, size, className)}
      animate={{
        x: [0, 30, -20, 15, 0],
        y: [0, -25, 15, -10, 0],
        scale: [1, 1.1, 0.95, 1.05, 1],
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

