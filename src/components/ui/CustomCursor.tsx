"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorState = "default" | "hover" | "click" | "drag";

export default function CustomCursor() {
  const cursorRef   = useRef<HTMLDivElement>(null);
  const ringRef     = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 500, damping: 40 });
  const springY = useSpring(mouseY, { stiffness: 500, damping: 40 });
  const ringX   = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const ringY   = useSpring(mouseY, { stiffness: 120, damping: 22 });

  useEffect(() => {
    // Don't show on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onEnterInteractive = () => setState("hover");
    const onLeaveInteractive = () => setState("default");
    const onMouseDown        = () => setState("click");
    const onMouseUp          = () => setState(prev => prev === "click" ? "default" : prev);
    const onLeaveWindow      = () => setVisible(false);
    const onEnterWindow      = () => setVisible(true);

    window.addEventListener("mousemove",  onMove,   { passive: true });
    window.addEventListener("mousedown",  onMouseDown);
    window.addEventListener("mouseup",    onMouseUp);
    document.addEventListener("mouseleave", onLeaveWindow);
    document.addEventListener("mouseenter", onEnterWindow);

    const interactives = document.querySelectorAll(
      "a, button, [role='button'], input, select, textarea, [data-cursor='hover']"
    );
    interactives.forEach(el => {
      el.addEventListener("mouseenter", onEnterInteractive);
      el.addEventListener("mouseleave", onLeaveInteractive);
    });

    return () => {
      window.removeEventListener("mousemove",  onMove);
      window.removeEventListener("mousedown",  onMouseDown);
      window.removeEventListener("mouseup",    onMouseUp);
      document.removeEventListener("mouseleave", onLeaveWindow);
      document.removeEventListener("mouseenter", onEnterWindow);
      interactives.forEach(el => {
        el.removeEventListener("mouseenter", onEnterInteractive);
        el.removeEventListener("mouseleave", onLeaveInteractive);
      });
    };
  }, [mouseX, mouseY, visible]);

  const dotSize   = state === "hover" ? 8 : state === "click" ? 4 : 6;
  const ringSize  = state === "hover" ? 48 : state === "click" ? 20 : 32;
  const ringOpacity = state === "hover" ? 0.6 : 0.3;

  if (!visible) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        ref={cursorRef}
        className="cursor-dot pointer-events-none"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width:  dotSize,
          height: dotSize,
          backgroundColor: state === "hover" ? "#C4A35A" : "#F2EDE6",
        }}
        transition={{ duration: 0.2 }}
        initial={false}
      >
        <div
          style={{
            width:  "100%",
            height: "100%",
            borderRadius: "50%",
            backgroundColor: "inherit",
          }}
        />
      </motion.div>

      {/* Ring */}
      <motion.div
        ref={ringRef}
        className="cursor-ring pointer-events-none"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          borderRadius: "50%",
          border: `1px solid ${state === "hover" ? "#C4A35A" : "#F2EDE6"}`,
        }}
        animate={{
          width:   ringSize,
          height:  ringSize,
          opacity: ringOpacity,
        }}
        transition={{ duration: 0.25 }}
        initial={false}
      />
    </>
  );
}
