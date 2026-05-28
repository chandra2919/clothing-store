import type { Variants, Transition } from "framer-motion";

// Shared easing curves — luxury, intentional
export const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number]  = [0.76, 0, 0.24, 1];
export const EASE_ELASTIC: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

export const luxuryTransition: Transition = {
  duration: 0.9,
  ease: EASE_LUXURY,
};

// ─── Variants ────────────────────────────────────────────────────────────────

export const fadeInUp: Variants = {
  hidden:  { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_LUXURY },
  },
};

export const fadeInDown: Variants = {
  hidden:  { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_LUXURY },
  },
};

export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export const slideInLeft: Variants = {
  hidden:  { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.0, ease: EASE_LUXURY },
  },
};

export const slideInRight: Variants = {
  hidden:  { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.0, ease: EASE_LUXURY },
  },
};

export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.90 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: EASE_LUXURY },
  },
};

export const scaleInSlightly: Variants = {
  hidden:  { scale: 1.08 },
  visible: {
    scale: 1,
    transition: { duration: 1.4, ease: EASE_IN_OUT },
  },
};

export const staggerContainer: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren:  0.12,
      delayChildren:    0.15,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren:   0.05,
    },
  },
};

export const lineReveal: Variants = {
  hidden:  { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, ease: EASE_LUXURY, delay: 0.3 },
  },
};

export const charReveal: Variants = {
  hidden:  { opacity: 0, y: "100%" },
  visible: {
    opacity: 1,
    y: "0%",
    transition: { duration: 0.65, ease: EASE_LUXURY },
  },
};

// Viewport settings for scroll triggers
export const VIEWPORT_ONCE = { once: true, margin: "-80px" } as const;
export const VIEWPORT_REPEAT = { once: false, margin: "-80px" } as const;
