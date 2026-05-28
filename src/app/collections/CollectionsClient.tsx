"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Grid3X3, List, Layers } from "lucide-react";
import { collections, newArrivals } from "@/data";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";
import { formatPrice } from "@/lib/utils";
import TiltCard from "@/components/ui/TiltCard";

const COL_META = [
  "The Foundation",
  "The Statement",
  "The Season",
  "The Edit",
  "The Night",
  "The Vault",
];

// Floating 3D product images for hero
const HERO_FLOATS = [
  {
    src: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=400&q=80",
    alt: "Ivory Blazer",
    cls: "absolute top-[15%] left-[6%] w-[130px] md:w-[165px] shadow-2xl",
    delay: 0.5,
    floatDur: 5,
  },
  {
    src: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=400&q=80",
    alt: "Dress",
    cls: "absolute top-[10%] right-[7%] w-[120px] md:w-[155px] shadow-2xl",
    delay: 0.75,
    floatDur: 6.5,
  },
  {
    src: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=400&q=80",
    alt: "Top",
    cls: "absolute bottom-[18%] left-[4%] w-[110px] md:w-[140px] shadow-2xl",
    delay: 1.0,
    floatDur: 4.8,
  },
  {
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&q=80",
    alt: "Model",
    cls: "absolute bottom-[12%] right-[5%] w-[115px] md:w-[150px] shadow-2xl",
    delay: 0.9,
    floatDur: 5.8,
  },
];

export default function CollectionsClient() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const heroRef = useRef<HTMLElement>(null);
  const featured = newArrivals.slice(0, 8);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY       = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentY  = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [0.45, 0.9]);
  const floatsY   = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  return (
    <>
      {/* ══════════════════════════════════════════════════════════
          CINEMATIC HERO — parallax + 3D floating PNGs
      ══════════════════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-[92vh] flex flex-col overflow-hidden bg-brand-black">

        {/* Parallax background */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1600&q=80"
            alt="Collections backdrop"
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
        </motion.div>

        {/* Darkening overlay — deepens on scroll */}
        <motion.div
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 z-[1] bg-gradient-to-b from-brand-black/75 via-brand-black/55 to-brand-black"
        />

        {/* Atmospheric glows */}
        <div className="absolute inset-0 z-[2] pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-gold/[0.06] rounded-full blur-[160px]" />
          <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-stone-700/[0.08] rounded-full blur-[120px]" />
        </div>

        {/* 3D Floating Product PNGs — hidden on mobile to avoid text overlap */}
        <motion.div style={{ y: floatsY }} className="hidden md:block absolute inset-0 z-[3] pointer-events-none">
          {HERO_FLOATS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, rotate: i % 2 === 0 ? -6 : 6 }}
              animate={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -4 : 4 }}
              transition={{ delay: item.delay, duration: 1.2, ease: EASE_LUXURY }}
              className={item.cls}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: item.floatDur, repeat: Infinity, ease: "easeInOut" }}
                style={{ perspective: "800px", rotateY: i % 2 === 0 ? "8deg" : "-8deg" }}
              >
                <div className="relative overflow-hidden rounded-sm border border-white/10"
                  style={{ aspectRatio: "3/4", boxShadow: "0 25px 60px rgba(0,0,0,0.7), 0 8px 20px rgba(196,163,90,0.15)" }}
                >
                  <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="165px" />
                  {/* Shine sweep */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative grid lines */}
        <div className="absolute inset-0 z-[2] pointer-events-none">
          <div className="absolute top-0 bottom-0 left-[6%] w-px bg-gradient-to-b from-transparent via-brand-gold/15 to-transparent" />
          <div className="absolute top-0 bottom-0 right-[6%] w-px bg-gradient-to-b from-transparent via-brand-gold/15 to-transparent" />
        </div>

        {/* Main content */}
        <motion.div
          style={{ y: contentY }}
          className="relative z-10 flex-1 flex items-center justify-center"
        >
          <div className="max-w-[1400px] w-full mx-auto px-6 md:px-10 lg:px-16 pt-32 pb-20 text-center">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: EASE_LUXURY }}
              className="inline-flex items-center gap-3 mb-8"
            >
              <span className="w-8 h-px bg-brand-gold" />
              <span className="section-label">SS 2025 — 6 Collections</span>
              <span className="w-8 h-px bg-brand-gold" />
            </motion.div>

            <div className="overflow-hidden mb-4">
              <motion.h1
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.95, ease: EASE_LUXURY }}
                className="font-serif text-[clamp(3.5rem,10vw,9rem)] text-brand-white font-semibold leading-[0.85] tracking-[-0.03em]"
              >
                The
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-10">
              <motion.h1
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.95, ease: EASE_LUXURY }}
                className="font-serif text-[clamp(3.5rem,10vw,9rem)] italic font-light text-brand-gold/80 leading-[0.85] tracking-[-0.03em]"
              >
                Collections
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.8, ease: EASE_LUXURY }}
              className="font-sans text-[15px] text-brand-white/55 leading-relaxed max-w-lg mx-auto mb-12"
            >
              Six distinct expressions of the same idea: that what you wear should cost you nothing in compromise.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7, ease: EASE_LUXURY }}
              className="flex items-center justify-center gap-4"
            >
              <Link href="#collections" className="btn-primary group">
                <span className="flex items-center gap-2.5">
                  Explore All 6
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Link>
              <Link href="/shop" className="btn-outline">
                <span className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5" />
                  Shop All
                </span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats strip at hero bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8, ease: EASE_LUXURY }}
          className="relative z-10"
        >
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-brand-border/40 border-t border-brand-border/40 bg-brand-black/70 backdrop-blur-sm">
              {[
                { v: "6",      l: "Collections" },
                { v: "17+",   l: "Pieces" },
                { v: "SS25",  l: "Season" },
                { v: "100%",  l: "Ethical" },
              ].map(({ v, l }) => (
                <div key={l} className="py-4 px-6 text-center">
                  <p className="font-serif text-xl text-brand-white font-semibold">{v}</p>
                  <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          COLLECTION CARDS — 3D tilt grid
      ══════════════════════════════════════════════════════════ */}
      <section id="collections" className="relative bg-brand-black py-20 md:py-32 overflow-hidden">

        {/* Background texture */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-brand-gold/[0.025] rounded-full blur-[150px]" />
          <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] bg-stone-700/[0.05] rounded-full blur-[130px]" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Section header */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          >
            <div>
              <motion.p variants={fadeInUp} className="section-label mb-4">All Collections</motion.p>
              <motion.h2 variants={fadeInUp} className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]">
                Six
                <br />
                <em className="font-light text-brand-white/50">Expressions</em>
              </motion.h2>
            </div>

            {/* View toggle */}
            <motion.div variants={fadeInUp} className="flex gap-1 border border-brand-border">
              <button
                onClick={() => setView("grid")}
                className={`px-4 py-2.5 flex items-center gap-2 text-[11px] font-sans tracking-[0.12em] uppercase transition-all duration-300 ${view === "grid" ? "bg-brand-gold text-brand-black" : "text-brand-muted hover:text-brand-white"}`}
              >
                <Grid3X3 className="w-3.5 h-3.5" />
                Grid
              </button>
              <button
                onClick={() => setView("list")}
                className={`px-4 py-2.5 flex items-center gap-2 text-[11px] font-sans tracking-[0.12em] uppercase transition-all duration-300 ${view === "list" ? "bg-brand-gold text-brand-black" : "text-brand-muted hover:text-brand-white"}`}
              >
                <List className="w-3.5 h-3.5" />
                List
              </button>
            </motion.div>
          </motion.div>

          {/* ── GRID VIEW — 3D tilt cards */}
          <AnimatePresence mode="wait">
            {view === "grid" ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {collections.map((col, i) => (
                  <motion.div
                    key={col.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.75, ease: EASE_LUXURY, delay: i * 0.08 }}
                  >
                    <TiltCard intensity={8} className="block">
                      <Link href={`/collections/${col.slug}`} className="group block">
                        <div
                          className="relative overflow-hidden"
                          style={{
                            aspectRatio: "4/5",
                            boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.3)",
                          }}
                        >
                          {col.image ? (
                            <Image
                              src={col.image}
                              alt={col.name}
                              fill
                              className="object-cover group-hover:scale-[1.08] transition-transform duration-700"
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          ) : (
                            <div className={`absolute inset-0 bg-gradient-to-br ${col.gradient}`} />
                          )}

                          {/* Gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10 group-hover:from-black/70 transition-all duration-500" />

                          {/* Shine on 3D tilt */}
                          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                          {/* Decorative corner */}
                          <div className="absolute top-0 right-0 w-16 h-16 border-r border-t border-brand-gold/25 pointer-events-none" />

                          {/* Badge */}
                          <div className="absolute top-4 left-4">
                            <span className="glass text-[9px] font-sans tracking-[0.3em] uppercase text-white/70 px-3 py-1.5">
                              {col.itemCount} pieces
                            </span>
                          </div>

                          {/* Bottom content */}
                          <div className="absolute bottom-0 left-0 right-0 p-7">
                            <motion.p
                              className="text-[10px] font-sans tracking-[0.28em] uppercase text-brand-gold mb-2"
                            >
                              {COL_META[i]}
                            </motion.p>
                            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-brand-white leading-tight mb-3">
                              {col.name}
                            </h3>
                            <p className="text-sm font-sans text-brand-white/60 leading-relaxed mb-4 line-clamp-2 translate-y-0 opacity-100 md:translate-y-2 md:opacity-0 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-400">
                              {col.description}
                            </p>
                            <span className="inline-flex items-center gap-2 text-[11px] font-sans tracking-[0.2em] uppercase text-brand-gold border-b border-brand-gold/40 pb-0.5">
                              Explore <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </TiltCard>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              /* ── LIST VIEW */
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-4"
              >
                {collections.map((col, i) => (
                  <motion.div
                    key={col.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, ease: EASE_LUXURY, delay: i * 0.06 }}
                  >
                    <Link
                      href={`/collections/${col.slug}`}
                      className="group flex items-stretch border border-brand-border hover:border-brand-gold/40 transition-all duration-500 overflow-hidden h-56 md:h-64"
                    >
                      {/* Image */}
                      <div className="relative w-48 md:w-72 shrink-0 overflow-hidden">
                        {col.image ? (
                          <Image
                            src={col.image}
                            alt={col.name}
                            fill
                            className="object-cover group-hover:scale-[1.06] transition-transform duration-700"
                            sizes="288px"
                          />
                        ) : (
                          <div className={`absolute inset-0 bg-gradient-to-br ${col.gradient}`} />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-black/30" />
                        <div className="absolute bottom-4 left-4">
                          <span className="glass text-[9px] font-sans tracking-widest uppercase text-white/70 px-2.5 py-1">
                            {col.itemCount} pcs
                          </span>
                        </div>
                      </div>

                      {/* Text */}
                      <div className="flex-1 flex flex-col justify-between px-8 md:px-12 py-8 bg-brand-surface group-hover:bg-brand-card transition-colors duration-300">
                        <div>
                          <p className="section-label mb-2">{COL_META[i]}</p>
                          <h2 className="font-serif text-[clamp(1.5rem,3vw,2.5rem)] text-brand-white font-semibold leading-tight tracking-[-0.02em] mb-4">
                            {col.name}
                          </h2>
                          <p className="font-sans text-[14px] text-brand-muted leading-relaxed max-w-sm line-clamp-2">
                            {col.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 text-[11px] font-sans tracking-[0.2em] uppercase text-brand-gold group-hover:gap-3 transition-all duration-300">
                            Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-brand-border"
                            style={{ backgroundColor: col.accentColor }}
                          />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          FULL-BLEED EDITORIAL BAND
      ══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden h-[55vh] min-h-[380px]">
        <Image
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80"
          alt="SS25 Editorial"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 to-transparent" />

        {/* Decorative lines */}
        <div className="absolute inset-y-0 left-[8%] w-px bg-gradient-to-b from-transparent via-brand-gold/30 to-transparent" />

        <div className="relative z-10 h-full flex items-center max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE_LUXURY }}
            className="max-w-lg"
          >
            <p className="section-label mb-5">SS 2025 Editorial</p>
            <h2 className="font-serif text-[clamp(2rem,5vw,4.5rem)] text-brand-white font-semibold leading-[0.9] tracking-[-0.02em] mb-6">
              Clothes for the
              <br />
              <em className="font-light text-brand-gold/80">long memory.</em>
            </h2>
            <Link href="/lookbook" className="btn-outline group">
              <span className="flex items-center gap-2.5">
                View Lookbook
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          BESTSELLING PIECES
      ══════════════════════════════════════════════════════════ */}
      <section className="relative bg-brand-surface py-20 md:py-28 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-gold/[0.025] rounded-full blur-[160px] pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <motion.p variants={fadeInUp} className="section-label mb-3">Across All Collections</motion.p>
              <motion.h3 variants={fadeInUp} className="font-serif text-display-md text-brand-white font-semibold leading-tight tracking-[-0.02em]">
                Bestselling
                <br />
                <em className="font-light text-brand-white/50">Pieces</em>
              </motion.h3>
            </div>
            <motion.div variants={fadeInUp}>
              <Link
                href="/shop"
                className="hidden md:inline-flex items-center gap-2 text-[11px] font-sans tracking-[0.2em] uppercase text-brand-muted hover:text-brand-gold transition-colors duration-300 group"
              >
                Shop All <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-5 md:gap-y-14">
            {featured.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: EASE_LUXURY, delay: (i % 4) * 0.08 }}
              >
                <TiltCard intensity={6} className="block">
                  <Link href={`/shop/${product.slug}`} className="group block">
                    <div
                      className="relative aspect-[3/4] overflow-hidden mb-4 bg-brand-card"
                      style={{ boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}
                    >
                      {product.image ? (
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-[1.07] transition-transform duration-700"
                          sizes="(max-width: 640px) 50vw, 25vw"
                        />
                      ) : (
                        <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient}`} />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      {product.badge && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 bg-brand-gold text-brand-black text-[9px] font-sans font-medium tracking-widest uppercase">
                          {product.badge}
                        </span>
                      )}
                      {/* Hover shine */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-1">{product.category}</p>
                    <p className="font-serif text-base text-brand-white group-hover:text-brand-gold transition-colors duration-300 leading-snug">{product.name}</p>
                    <p className="font-sans text-sm text-brand-white/60 mt-1.5">{formatPrice(product.price)}</p>
                  </Link>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/shop" className="btn-primary group inline-flex">
              <span className="flex items-center gap-2.5">
                View All Products
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          PROMISE STRIP
      ══════════════════════════════════════════════════════════ */}
      <section className="relative bg-brand-black py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { stat: "48hrs", label: "Ships within", desc: "Every order dispatched within 48 hours. Fully tracked and insured." },
              { stat: "100%", label: "Ethical supply", desc: "From raw fibre to finished garment — fully traceable." },
              { stat: "30 days", label: "Return window", desc: "No questions. Full refund or free exchange within 30 days." },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE_LUXURY, delay: i * 0.1 }}
                className="p-8 border border-brand-border hover:border-brand-gold/30 transition-all duration-400 group text-center"
              >
                <p className="font-serif text-4xl text-brand-gold font-semibold mb-2">{item.stat}</p>
                <p className="text-[10px] font-sans tracking-[0.25em] uppercase text-brand-muted mb-4">{item.label}</p>
                <p className="font-sans text-[14px] text-brand-muted leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
