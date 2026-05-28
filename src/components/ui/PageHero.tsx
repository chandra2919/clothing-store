"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";

interface PageHeroProps {
  label?: string;
  title: string;
  titleItalic?: string;
  description?: string;
  align?: "left" | "center";
  children?: React.ReactNode;
}

export default function PageHero({
  label,
  title,
  titleItalic,
  description,
  align = "left",
  children,
}: PageHeroProps) {
  const isCenter = align === "center";

  return (
    <section className="bg-brand-black pt-36 pb-16 md:pt-44 md:pb-20 border-b border-brand-border overflow-hidden relative">
      {/* Subtle gold glow */}
      <div
        className={`absolute top-0 ${isCenter ? "left-1/2 -translate-x-1/2" : "left-0"} w-[600px] h-[300px] bg-brand-gold/3 blur-[100px] pointer-events-none`}
      />

      <div
        className={`relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 ${isCenter ? "text-center" : ""}`}
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {label && (
            <motion.p
              variants={fadeInUp}
              className="section-label mb-5"
            >
              {label}
            </motion.p>
          )}

          <motion.h1
            variants={fadeInUp}
            className="font-serif text-display-xl text-brand-white font-semibold leading-[0.88] tracking-[-0.02em]"
          >
            {title}
            {titleItalic && (
              <>
                <br />
                <em className="font-light text-brand-white/45">{titleItalic}</em>
              </>
            )}
          </motion.h1>

          {description && (
            <motion.p
              variants={fadeInUp}
              className={`font-sans text-[15px] text-brand-muted leading-relaxed mt-6 ${isCenter ? "max-w-xl mx-auto" : "max-w-md"}`}
            >
              {description}
            </motion.p>
          )}

          {children && (
            <motion.div variants={fadeInUp} className="mt-8">
              {children}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
