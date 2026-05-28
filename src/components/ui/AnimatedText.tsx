"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_LUXURY } from "@/lib/animations";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  splitBy?: "words" | "chars" | "lines";
}

export default function AnimatedText({
  text,
  className,
  delay = 0,
  stagger = 0.04,
  once = true,
  as: Tag = "h2",
  splitBy = "words",
}: AnimatedTextProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-60px" });

  const units = splitBy === "words"
    ? text.split(" ")
    : splitBy === "chars"
    ? text.split("")
    : [text];

  const container = {
    hidden:  {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  const unitVariant = {
    hidden:  { opacity: 0, y: splitBy === "lines" ? 40 : "110%", skewY: splitBy === "words" ? 2 : 0 },
    visible: {
      opacity: 1,
      y: 0,
      skewY: 0,
      transition: { duration: 0.75, ease: EASE_LUXURY },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={container}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={cn("overflow-hidden", className)}
      aria-label={text}
    >
      <Tag className="flex flex-wrap gap-x-[0.25em]">
        {units.map((unit, i) => (
          <span key={i} className="overflow-hidden inline-block">
            <motion.span
              variants={unitVariant}
              className="inline-block"
              aria-hidden="true"
            >
              {unit}{splitBy === "words" && i < units.length - 1 ? "" : ""}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}
