"use client";

import { cn } from "@/lib/utils";
import React from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  tag?: string;
  badgeIcon?: React.ReactNode;
}

export default function SectionTitle({
  title,
  subtitle,
  centered = false,
  className,
  tag,
  badgeIcon,
}: SectionTitleProps) {
  return (
    <div className={cn("space-y-2.5", centered ? "text-center mx-auto" : "", className)}>
      {tag && (
        <div className={cn("inline-flex items-center", centered ? "justify-center" : "")}>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase border border-cyan-500/20 bg-cyan-500/10 text-cyan-400">
            {badgeIcon}
            {tag}
          </span>
        </div>
      )}

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-snug">
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed",
            centered ? "mx-auto" : ""
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
