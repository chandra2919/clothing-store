"use client";

import { useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "outline" | "ghost";
  type?: "button" | "submit";
}

export default function MagneticButton({
  children,
  className,
  strength = 0.3,
  onClick,
  href,
  variant = "primary",
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current || !innerRef.current) return;
      const rect = ref.current.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top  + rect.height / 2);
      ref.current.style.transform   = `translate(${dx * strength * 0.5}px, ${dy * strength * 0.5}px)`;
      innerRef.current.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
    },
    [strength]
  );

  const handleMouseLeave = useCallback(() => {
    if (!ref.current || !innerRef.current) return;
    ref.current.style.transform   = "translate(0, 0)";
    innerRef.current.style.transform = "translate(0, 0)";
    ref.current.style.transition  = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
    innerRef.current.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (!ref.current || !innerRef.current) return;
    ref.current.style.transition   = "transform 0.1s linear";
    innerRef.current.style.transition = "transform 0.1s linear";
  }, []);

  const variantClasses: Record<string, string> = {
    primary: "btn-primary",
    outline: "btn-outline",
    ghost:   "text-brand-white/70 hover:text-brand-white text-sm tracking-widest uppercase font-sans",
  };

  const Wrapper = href ? "a" : "button";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className="inline-block"
      whileTap={{ scale: 0.97 }}
    >
      <Wrapper
        href={href}
        type={!href ? type : undefined}
        onClick={onClick}
        className={cn(variantClasses[variant], "relative overflow-hidden group", className)}
      >
        <span ref={innerRef} className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </Wrapper>
    </motion.div>
  );
}
