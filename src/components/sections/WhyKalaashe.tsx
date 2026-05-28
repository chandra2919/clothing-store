"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Truck, RotateCcw, Leaf, Star } from "lucide-react";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";

const REASONS = [
  {
    icon: Star,
    title: "Premium Without the Premium Tax",
    body: "Grade-A materials, fair-wage studios, honest pricing. We don't mark up for the logo — only for the quality.",
  },
  {
    icon: Leaf,
    title: "Ethical from Thread to Threshold",
    body: "B-Corp certified. Carbon neutral since 2023. Every material traceable to its source. Fashion shouldn't cost the planet.",
  },
  {
    icon: Truck,
    title: "Shipped in 48 Hours, Tracked Always",
    body: "Every order dispatched within 48 hours. Fully tracked, insured, and packaged to protect every fibre.",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns, No Drama",
    body: "Changed your mind? No problem. Return anything in 30 days for a full refund or free size exchange.",
  },
];

export default function WhyKalaashe() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY   = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section ref={sectionRef} className="relative bg-brand-black py-24 md:py-36 overflow-hidden">

      {/* Parallax background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="https://images.unsplash.com/photo-1519058082700-08a9a22f1b93?auto=format&fit=crop&w=1400&q=60"
          alt=""
          fill
          className="object-cover object-center opacity-[0.04]"
          sizes="100vw"
          aria-hidden
        />
      </motion.div>

      {/* Atmospheric glow */}
      <motion.div style={{ y: glowY }} className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-brand-gold/[0.025] rounded-full blur-[200px]" />
      </motion.div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div>
            <motion.p variants={fadeInUp} className="section-label mb-4">The Difference</motion.p>
            <motion.h2 variants={fadeInUp} className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]">
              Why
              <br />
              <em className="font-light text-brand-white/50">Kalaashe</em>
            </motion.h2>
          </div>
          <motion.div variants={fadeInUp}>
            <Link href="/about" className="btn-outline group">
              <span className="flex items-center gap-2.5">
                Our Story
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {REASONS.map(({ icon: Icon, title, body }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: EASE_LUXURY, delay: i * 0.1 }}
              className="p-7 border border-brand-border hover:border-brand-gold/40 transition-all duration-400 group bg-brand-surface hover:bg-brand-card"
            >
              <div className="w-10 h-10 border border-brand-border group-hover:border-brand-gold flex items-center justify-center mb-6 text-brand-gold transition-all duration-300">
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg text-brand-white font-semibold mb-3 leading-snug">{title}</h3>
              <p className="font-sans text-[13px] text-brand-muted leading-relaxed">{body}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE_LUXURY, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px border border-brand-border bg-brand-border mt-8"
        >
          {[
            { value: "40+",   label: "Countries Shipped" },
            { value: "12k+",  label: "Happy Customers" },
            { value: "4.9★",  label: "Average Rating" },
            { value: "B-Corp",label: "Certified" },
          ].map(({ value, label }) => (
            <div key={label} className="bg-brand-black px-6 py-6 text-center">
              <p className="font-serif text-2xl md:text-3xl text-brand-white font-semibold">{value}</p>
              <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mt-1.5">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
