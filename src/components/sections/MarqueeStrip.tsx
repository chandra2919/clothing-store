"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { marqueeItems } from "@/data";

interface MarqueeStripProps {
  variant?: "gold" | "dark" | "border";
  reverse?: boolean;
  speed?: "normal" | "slow";
}

export default function MarqueeStrip({
  variant = "dark",
  reverse = false,
  speed = "normal",
}: MarqueeStripProps) {
  const doubled = [...marqueeItems, ...marqueeItems];

  const wrapperClasses: Record<string, string> = {
    gold:   "bg-brand-gold py-4",
    dark:   "bg-brand-surface border-y border-brand-border py-4",
    border: "border-y border-brand-border py-3",
  };

  const textClasses: Record<string, string> = {
    gold:   "text-brand-black",
    dark:   "text-brand-white/50",
    border: "text-brand-white/30",
  };

  const dotClasses: Record<string, string> = {
    gold:   "bg-brand-black/40",
    dark:   "bg-brand-gold",
    border: "bg-brand-subtle",
  };

  const animDuration = speed === "slow" ? 70 : 40;

  return (
    <div className={cn("overflow-hidden select-none", wrapperClasses[variant])}>
      <div
        className={cn(
          "marquee-track animate-marquee",
          reverse && "[animation-direction:reverse]"
        )}
        style={{ animationDuration: `${animDuration}s` }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className={cn(
              "inline-flex items-center gap-5 pr-5 font-sans text-[11px] font-medium tracking-[0.3em] uppercase whitespace-nowrap",
              textClasses[variant]
            )}
          >
            {item}
            <span className={cn("w-1 h-1 rounded-full shrink-0", dotClasses[variant])} />
          </span>
        ))}
      </div>
    </div>
  );
}
