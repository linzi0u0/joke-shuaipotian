"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  glowColor?: string;
}

export function GlassCard({
  children,
  className,
  hover = true,
  glow = false,
  glowColor = "from-purple-500/20 via-blue-500/20 to-cyan-500/20",
}: GlassCardProps) {
  return (
    <motion.div
      className={cn("relative group", className)}
      whileHover={hover ? { y: -5, scale: 1.02 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {glow && (
        <div
          className={cn(
            "absolute -inset-1 rounded-2xl bg-gradient-to-r opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500",
            glowColor
          )}
        />
      )}
      <div className="glass-card relative p-6 h-full">{children}</div>
    </motion.div>
  );
}

