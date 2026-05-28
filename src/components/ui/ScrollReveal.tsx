"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Variants } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  once?: boolean;
  margin?: string;
  as?: "div" | "section" | "article" | "span" | "p" | "h1" | "h2" | "h3" | "ul" | "li";
}

export default function ScrollReveal({
  children,
  className,
  variants = fadeInUp,
  delay = 0,
  once = true,
  margin = "-80px",
  as = "div",
}: ScrollRevealProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: margin as `${number}px` });

  const Tag = motion[as as keyof typeof motion] as typeof motion.div;

  return (
    <Tag
      ref={ref}
      className={cn(className)}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}
