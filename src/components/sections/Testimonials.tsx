"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY   = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  // Auto-advance
  useEffect(() => {
    const t = setInterval(() => {
      setActive(i => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const current = testimonials[active];

  return (
    <section ref={sectionRef} className="relative bg-brand-surface py-28 md:py-40 overflow-hidden">

      {/* ── Parallax Background ─────────────────────────────────── */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="https://images.unsplash.com/photo-1551232864-3f0890e1776d?auto=format&fit=crop&w=1400&q=60"
          alt=""
          fill
          className="object-cover object-center opacity-[0.04]"
          sizes="100vw"
          aria-hidden
        />
      </motion.div>

      {/* ── Atmospheric Glows ───────────────────────────────────── */}
      <motion.div style={{ y: glowY }} className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-brand-gold/[0.025] rounded-full blur-[180px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-stone-700/[0.06] rounded-full blur-[120px]" />
      </motion.div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

        {/* ── Header ──────────────────────────────────────────────── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <motion.p variants={fadeInUp} className="section-label mb-4">
              Customer Stories
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]"
            >
              What They
              <br />
              <em className="font-light text-brand-white/50">Say About Us</em>
            </motion.h2>
          </div>

          <motion.div variants={fadeInUp} className="flex items-center gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
            ))}
            <span className="ml-2 text-[11px] font-sans tracking-[0.15em] text-brand-muted uppercase">2,400+ Reviews</span>
          </motion.div>
        </motion.div>

        {/* ── Main Testimonial ────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 lg:gap-24 items-center mb-16">

          {/* Featured Quote */}
          <div className="relative">
            <div className="absolute -top-6 -left-4 w-16 h-16 border border-brand-gold/10" />
            <Quote className="w-10 h-10 text-brand-gold/20 mb-8" strokeWidth={1} />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: EASE_LUXURY }}
              >
                <p className="font-serif text-[clamp(1.25rem,3vw,2.25rem)] text-brand-white font-light leading-[1.4] tracking-[-0.01em] mb-8 max-w-2xl">
                  &ldquo;{current.text}&rdquo;
                </p>

                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${current.gradient} border border-brand-border shrink-0`} />
                  <div>
                    <p className="font-sans text-sm font-medium text-brand-white">
                      {current.name}
                    </p>
                    <p className="text-[11px] font-sans text-brand-gold">
                      {current.handle}
                    </p>
                    {current.location && (
                      <p className="text-[10px] font-sans text-brand-muted mt-0.5">
                        {current.location}
                      </p>
                    )}
                  </div>
                  <div className="ml-auto flex items-center gap-0.5">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress Dots */}
            <div className="flex items-center gap-2 mt-10">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="relative h-0.5 overflow-hidden transition-all duration-500"
                  style={{ width: i === active ? 32 : 16 }}
                  aria-label={`Testimonial ${i + 1}`}
                >
                  <span className="absolute inset-0 bg-brand-border" />
                  {i === active && (
                    <motion.span
                      className="absolute inset-0 bg-brand-gold"
                      initial={{ scaleX: 0, originX: 0 }}
                      animate={{ scaleX: 1 }}
                      key={i}
                      transition={{ duration: 6, ease: "linear" }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Card Stack */}
          <div className="relative hidden lg:block">
            <div className="relative h-[420px]">
              {testimonials.map((t, i) => {
                const offset = (i - active + testimonials.length) % testimonials.length;
                const isActive = offset === 0;
                return (
                  <motion.div
                    key={t.id}
                    animate={{
                      y: offset * 16,
                      scale: 1 - offset * 0.04,
                      zIndex: testimonials.length - offset,
                      opacity: offset > 2 ? 0 : 1,
                    }}
                    transition={{ duration: 0.6, ease: EASE_LUXURY }}
                    onClick={() => setActive(i)}
                    className={`absolute inset-0 bg-brand-card border p-7 cursor-pointer transition-colors duration-300 ${
                      isActive ? "border-brand-gold/20" : "border-brand-border/30"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute top-0 right-0 w-10 h-10 border-r border-t border-brand-gold/30 pointer-events-none" />
                    )}
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="w-3 h-3 fill-brand-gold text-brand-gold" />
                      ))}
                    </div>
                    <p className="font-serif text-base text-brand-white/80 leading-relaxed mb-6 line-clamp-4">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${t.gradient} shrink-0`} />
                      <div>
                        <p className="text-xs font-sans font-medium text-brand-white">{t.name}</p>
                        <p className="text-[10px] font-sans text-brand-gold">{t.handle}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Rating Summary Bar ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-px border border-brand-border bg-brand-border overflow-hidden"
        >
          {[
            { value: "4.9 / 5",  label: "Average Rating",    sub: "from 2,400+ reviews" },
            { value: "97%",       label: "Would Recommend",   sub: "to a friend" },
            { value: "50K+",      label: "Happy Customers",   sub: "worldwide" },
          ].map(({ value, label, sub }) => (
            <div key={label} className="bg-brand-surface px-8 py-8 text-center group hover:bg-brand-card transition-colors duration-300">
              <p className="font-serif text-3xl md:text-4xl text-brand-white font-semibold mb-1 group-hover:text-brand-gold transition-colors duration-500">{value}</p>
              <p className="text-[11px] font-sans tracking-[0.18em] uppercase text-brand-white/60 mb-0.5">{label}</p>
              <p className="text-[10px] font-sans text-brand-muted">{sub}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
