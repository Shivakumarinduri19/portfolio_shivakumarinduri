"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "cyan" | "emerald" | "purple" | "blue" | "orange";
  onClick?: () => void;
  delay?: number;
}

export default function GlowCard({
  children,
  className,
  onClick,
  delay = 0,
}: GlowCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay }}
      onClick={onClick}
      className={cn(
        "rounded-2xl bg-[#091122]/70 border border-white/[0.08] hover:border-cyan-500/30 transition-all duration-200 overflow-hidden",
        onClick && "cursor-pointer",
        className
      )}
    >
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
