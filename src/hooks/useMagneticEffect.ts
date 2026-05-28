"use client";

import { useRef, useCallback } from "react";

interface MagneticConfig {
  strength?: number;
  radius?:   number;
}

export function useMagneticEffect({ strength = 0.35, radius = 80 }: MagneticConfig = {}) {
  const ref = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < radius) {
        const factor = (1 - dist / radius) * strength;
        ref.current.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
      } else {
        ref.current.style.transform = "translate(0, 0)";
      }
    },
    [strength, radius]
  );

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0, 0)";
    ref.current.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transition = "transform 0.1s linear";
  }, []);

  return { ref, handleMouseMove, handleMouseLeave, handleMouseEnter };
}
