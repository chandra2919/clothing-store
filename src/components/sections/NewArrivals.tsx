"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { newArrivals } from "@/data";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";
import ProductCard from "@/components/ui/ProductCard";

const CATEGORIES = ["All", "Tops", "Bottoms", "Outerwear", "Dresses", "Accessories"] as const;
type Category = (typeof CATEGORIES)[number];

interface NewArrivalsProps {
  limit?: number;
  showHeader?: boolean;
}

const STATS = [
  { value: "17+", label: "New Pieces" },
  { value: "SS25", label: "Season" },
  { value: "100%", label: "Ethical" },
  { value: "4.9★", label: "Rated" },
];

export default function NewArrivals({ limit, showHeader = true }: NewArrivalsProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY       = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const glowY     = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  const filtered = (activeCategory === "All"
    ? newArrivals
    : newArrivals.filter(p => p.category === activeCategory)
  ).slice(0, limit);

  return (
    <section
      ref={sectionRef}
      id="new-arrivals"
      className="relative bg-brand-surface py-28 md:py-40 overflow-hidden"
    >
      {/* ── Parallax Background ─────────────────────────────────── */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1400&q=60"
          alt=""
          fill
          className="object-cover object-top opacity-[0.04]"
          sizes="100vw"
          aria-hidden
        />
      </motion.div>

      {/* ── Gold Glow ───────────────────────────────────────────── */}
      <motion.div style={{ y: glowY }} className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-brand-gold/[0.03] rounded-full blur-[160px] translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-gold/[0.025] rounded-full blur-[120px] -translate-x-1/4 translate-y-1/4" />
      </motion.div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

        {showHeader && (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mb-14 md:mb-20"
          >
            <div className="flex items-center gap-3 mb-5">
              <motion.p variants={fadeInUp} className="section-label">Fresh in</motion.p>
              <motion.div
                variants={fadeInUp}
                className="flex items-center gap-1.5 px-3 py-1 border border-brand-gold/30 bg-brand-gold/5"
              >
                <Sparkles className="w-3 h-3 text-brand-gold" />
                <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-gold">SS 2025</span>
              </motion.div>
            </div>

            <div className="flex flex-col md:flex-row md:items-end gap-6 justify-between mb-10">
              <motion.h2
                variants={fadeInUp}
                className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]"
              >
                New
                <br />
                <em className="font-light text-brand-white/50">Arrivals</em>
              </motion.h2>
              <motion.div variants={fadeInUp} className="flex flex-col gap-2 text-right">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 text-[11px] font-sans tracking-[0.2em] uppercase text-brand-muted hover:text-brand-gold transition-colors duration-300 group"
                >
                  Shop All
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </motion.div>
            </div>

            {/* Inline Stats Strip */}
            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-2 md:grid-cols-4 gap-px border border-brand-border bg-brand-border mb-14"
            >
              {STATS.map(({ value, label }) => (
                <div key={label} className="bg-brand-surface px-4 py-4 text-center">
                  <p className="font-serif text-xl text-brand-white font-semibold">{value}</p>
                  <p className="text-[9px] font-sans tracking-[0.2em] uppercase text-brand-muted mt-1">{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6 }}
          className="flex gap-1 mb-14 overflow-x-auto pb-2"
          style={{ scrollbarWidth: "none" }}
        >
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-5 py-2.5 text-[11px] font-sans font-medium tracking-[0.18em] uppercase whitespace-nowrap transition-all duration-300 shrink-0 ${
                activeCategory === cat ? "text-brand-black" : "text-brand-muted hover:text-brand-white"
              }`}
            >
              {activeCategory === cat && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-brand-gold"
                  transition={{ duration: 0.45, ease: EASE_LUXURY }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-5 md:gap-y-14"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} showRating />
            ))}
          </motion.div>
        </AnimatePresence>

        {limit && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex justify-center mt-16 md:mt-20"
          >
            <Link href="/shop" className="btn-outline group">
              <span className="flex items-center gap-3">
                View All Products
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
