"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { staggerContainer, fadeInUp, slideInLeft, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";

const MANIFESTO_LINES = [
  "We don't design clothes.",
  "We design the version of you",
  "that doesn't apologise for",
  "taking up space.",
];

const STATS = [
  { value: "2021", label: "Founded" },
  { value: "100%", label: "Ethical Supply" },
  { value: "40+",  label: "Countries" },
  { value: "0",    label: "Compromises" },
];

export default function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY    = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const glowY  = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section ref={sectionRef} id="brand-story" className="relative bg-brand-black overflow-hidden py-28 md:py-40">

      {/* ── Parallax Background ─────────────────────────────────── */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=60"
          alt=""
          fill
          className="object-cover object-center opacity-[0.05]"
          sizes="100vw"
          aria-hidden
        />
      </motion.div>

      {/* ── Gold & Stone Glows ──────────────────────────────────── */}
      <motion.div style={{ y: glowY }} className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-brand-gold/[0.035] rounded-full blur-[150px] -translate-x-1/3" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-stone-700/10 rounded-full blur-[120px] translate-x-1/4" />
      </motion.div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

        {/* ── Manifesto ───────────────────────────────────────────── */}
        <div ref={manifestoRef}>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} className="mb-20 md:mb-28">
            <motion.p variants={fadeInUp} className="section-label mb-10">Our Philosophy</motion.p>
            <div>
              {MANIFESTO_LINES.map((line, i) => (
                <div key={i} className="overflow-hidden">
                  <motion.p
                    initial={{ y: "110%", opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ delay: i * 0.1, duration: 0.85, ease: EASE_LUXURY }}
                    className={`font-serif leading-tight tracking-[-0.02em] ${
                      i % 2 === 0
                        ? "text-[clamp(2rem,5.5vw,5rem)] text-brand-white font-semibold"
                        : "text-[clamp(2rem,5.5vw,5rem)] text-brand-white/40 font-light italic"
                    }`}
                  >
                    {line}
                  </motion.p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Decorative Divider ───────────────────────────────── */}
        <motion.div
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE_LUXURY }}
          className="w-full h-px bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent mb-20 md:mb-28"
        />

        {/* ── Split Layout ────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image */}
          <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80"
                alt="Ethical Manufacturing — Kalaashe Studio"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 to-transparent" />

              {/* Glass caption */}
              <div className="absolute bottom-8 left-8 right-8 glass p-5 rounded-sm">
                <p className="text-[10px] font-sans tracking-[0.25em] uppercase text-brand-gold mb-1.5">Ethical Manufacturing</p>
                <p className="font-serif text-lg text-brand-white font-light leading-snug">
                  Every piece is crafted in fair-wage studios, with materials that last.
                </p>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>

            {/* Decorative corners */}
            <div className="absolute -top-5 -left-5 w-32 h-32 border border-brand-gold/20" />
            <div className="absolute -bottom-5 -right-5 w-20 h-20 border border-brand-border" />
            <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-1 h-24 bg-gradient-to-b from-transparent via-brand-gold/40 to-transparent" />
          </motion.div>

          {/* Text */}
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} className="order-1 lg:order-2">
            <motion.p variants={fadeInUp} className="section-label mb-6">Who We Are</motion.p>
            <motion.h2 variants={fadeInUp} className="font-serif text-display-md text-brand-white font-semibold leading-tight tracking-[-0.02em] mb-8">
              Built on restraint.
              <br />
              <em className="font-light text-brand-white/50">Worn with intention.</em>
            </motion.h2>
            <motion.div variants={staggerContainer} className="space-y-5 mb-10">
              {[
                "Kalaashe was born from a simple frustration: the gap between clothes that look expensive and clothes that feel it. We closed that gap.",
                "We source only what lasts — premium cottons, Japanese denim, Italian wools. Every silhouette is considered. Every finish is obsessed over.",
                "This isn't fast fashion dressed up. This is the antidote to it.",
              ].map((para, i) => (
                <motion.p key={i} variants={fadeInUp} className="font-sans text-[15px] text-brand-muted leading-[1.8]">
                  {para}
                </motion.p>
              ))}
            </motion.div>

            {/* Pull quote */}
            <motion.div
              variants={fadeInUp}
              className="border-l-2 border-brand-gold/40 pl-6 py-2 mb-10"
            >
              <p className="font-serif text-xl text-brand-white/80 italic leading-relaxed">
                &ldquo;Fashion at its best is invisible — you notice the person, not the clothes.&rdquo;
              </p>
              <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-gold mt-3">Founder, Kalaashe</p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 text-[11px] font-sans tracking-[0.2em] uppercase text-brand-white border-b border-brand-border pb-1 hover:border-brand-gold hover:text-brand-gold transition-all duration-400 group"
              >
                Read Full Story
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-4 gap-px border border-brand-border bg-brand-border mt-14">
              {STATS.map(({ value, label }) => (
                <div key={label} className="bg-brand-black px-4 py-5 text-center">
                  <p className="font-serif text-xl md:text-2xl text-brand-white font-semibold">{value}</p>
                  <p className="text-[9px] font-sans tracking-[0.2em] uppercase text-brand-muted mt-1.5 leading-snug">{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* ── Values Banner ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE_LUXURY, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-20 md:mt-28"
        >
          {[
            {
              label: "Sourced with care",
              body: "Only Grade-A materials, fully traceable from source to shelf.",
              num: "01",
            },
            {
              label: "Made to endure",
              body: "Construction built for decades, not just one season.",
              num: "02",
            },
            {
              label: "Priced with honesty",
              body: "No brand markup. You pay for quality alone.",
              num: "03",
            },
          ].map(({ label, body, num }) => (
            <div
              key={label}
              className="relative p-8 border border-brand-border hover:border-brand-gold/30 transition-colors duration-500 bg-brand-surface group overflow-hidden"
            >
              <span className="absolute top-5 right-6 font-serif text-5xl text-brand-border group-hover:text-brand-gold/10 transition-colors duration-500 leading-none select-none">
                {num}
              </span>
              <p className="font-serif text-lg text-brand-white font-semibold mb-3 leading-snug relative z-10">{label}</p>
              <p className="font-sans text-[13px] text-brand-muted leading-relaxed relative z-10">{body}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
