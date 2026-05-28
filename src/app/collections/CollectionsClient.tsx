"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Grid3X3, List } from "lucide-react";
import { collections, newArrivals } from "@/data";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";
import { formatPrice } from "@/lib/utils";
import Breadcrumb from "@/components/ui/Breadcrumb";

const COLLECTION_TAGS = ["All", "Essentials", "Outerwear", "Seasonal", "Evening", "Archive"];

const COL_META = [
  "The Foundation",
  "The Statement",
  "The Season",
  "The Edit",
  "The Night",
  "The Vault",
];

export default function CollectionsClient() {
  const [view, setView] = useState<"grid" | "list">("list");
  const featured = newArrivals.slice(0, 8);

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="bg-brand-black pt-28 md:pt-36 border-b border-brand-border overflow-hidden relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-[600px] h-[400px] bg-brand-gold/3 blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 pb-16 md:pb-20">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.p variants={fadeInUp} className="section-label mb-5">All Collections</motion.p>
            <motion.h1 variants={fadeInUp} className="font-serif text-display-xl text-brand-white font-semibold leading-[0.88] tracking-[-0.02em] mb-6">
              Curated
              <br />
              <em className="font-light text-brand-white/45">Collections</em>
            </motion.h1>
            <motion.p variants={fadeInUp} className="font-sans text-[15px] text-brand-muted leading-relaxed max-w-lg mb-10">
              Six distinct expressions of the same idea: that what you wear should cost you nothing in compromise.
              Each collection begins with a premise and ends with clothes worth keeping.
            </motion.p>
            <motion.div variants={fadeInUp} className="grid grid-cols-3 md:grid-cols-6 gap-px border border-brand-border bg-brand-border max-w-2xl">
              {collections.map(col => (
                <Link
                  key={col.id}
                  href={`/collections/${col.slug}`}
                  className="bg-brand-surface hover:bg-brand-card transition-colors duration-300 p-4 text-center group"
                >
                  <p className="text-[9px] font-sans tracking-[0.2em] uppercase text-brand-muted group-hover:text-brand-gold transition-colors">{col.name}</p>
                  <p className="text-[10px] font-sans text-brand-white/40 mt-1">{col.itemCount} pcs</p>
                </Link>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Breadcrumb + view toggle */}
      <div className="bg-brand-black border-b border-brand-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-4 flex items-center justify-between">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Collections" }]} />
          <div className="flex gap-1">
            <button
              onClick={() => setView("list")}
              className={`p-2 border transition-colors duration-300 ${view === "list" ? "border-brand-gold text-brand-gold" : "border-brand-border text-brand-muted hover:text-brand-white"}`}
              aria-label="List view"
            >
              <List className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setView("grid")}
              className={`p-2 border transition-colors duration-300 ${view === "grid" ? "border-brand-gold text-brand-gold" : "border-brand-border text-brand-muted hover:text-brand-white"}`}
              aria-label="Grid view"
            >
              <Grid3X3 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ── COLLECTION CARDS ──────────────────────────────────── */}
      <section className="bg-brand-black py-12 md:py-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <AnimatePresence mode="wait">
            {view === "list" ? (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                {collections.map((col, i) => (
                  <motion.div
                    key={col.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE_LUXURY, delay: i * 0.06 }}
                  >
                    <Link
                      href={`/collections/${col.slug}`}
                      className="group relative overflow-hidden flex flex-col md:flex-row items-stretch h-auto md:h-72 border border-brand-border hover:border-brand-gold/40 transition-all duration-500 block"
                    >
                      {/* Image */}
                      <div className="relative w-full md:w-80 shrink-0 aspect-[4/3] md:aspect-auto overflow-hidden">
                        {col.image ? (
                          <Image
                            src={col.image}
                            alt={col.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                            sizes="(max-width: 768px) 100vw, 320px"
                          />
                        ) : (
                          <div className={`absolute inset-0 bg-gradient-to-br ${col.gradient}`} />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-surface/20" />
                        <div className="absolute bottom-4 left-4 flex items-center gap-3">
                          <span className="glass text-[9px] font-sans tracking-[0.3em] uppercase text-white/70 px-3 py-1.5">
                            {col.itemCount} pieces
                          </span>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="flex-1 flex flex-col justify-between p-8 md:p-12 bg-brand-surface group-hover:bg-brand-card transition-colors duration-300">
                        <div>
                          <p className="section-label mb-3">{COL_META[i]}</p>
                          <h2 className="font-serif text-[clamp(1.75rem,4vw,3rem)] text-brand-white font-semibold leading-tight tracking-[-0.02em] mb-4">
                            {col.name}
                          </h2>
                          <p className="font-sans text-[14px] text-brand-muted leading-relaxed max-w-md">
                            {col.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-6">
                          <span className="inline-flex items-center gap-2 text-[11px] font-sans tracking-[0.2em] uppercase text-brand-gold group-hover:gap-3 transition-all duration-300">
                            Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                          <span
                            className="w-4 h-4 rounded-full border-2 border-brand-border"
                            style={{ backgroundColor: col.accentColor }}
                          />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {collections.map((col, i) => (
                  <motion.div
                    key={col.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE_LUXURY, delay: i * 0.06 }}
                  >
                    <Link href={`/collections/${col.slug}`} className="group block border border-brand-border hover:border-brand-gold/40 transition-all duration-500 overflow-hidden">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        {col.image ? (
                          <Image
                            src={col.image}
                            alt={col.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        ) : (
                          <div className={`absolute inset-0 bg-gradient-to-br ${col.gradient}`} />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-5 left-5 right-5">
                          <p className="text-[10px] font-sans tracking-[0.25em] uppercase text-brand-gold mb-1">{COL_META[i]}</p>
                          <p className="font-serif text-xl text-brand-white font-semibold">{col.name}</p>
                        </div>
                        <div className="absolute top-4 right-4">
                          <span className="glass text-[9px] font-sans tracking-widest uppercase text-white/70 px-2.5 py-1">
                            {col.itemCount} pcs
                          </span>
                        </div>
                      </div>
                      <div className="p-6 bg-brand-surface group-hover:bg-brand-card transition-colors duration-300">
                        <p className="font-sans text-[13px] text-brand-muted leading-relaxed mb-4 line-clamp-2">{col.description}</p>
                        <span className="inline-flex items-center gap-2 text-[11px] font-sans tracking-widest uppercase text-brand-gold group-hover:gap-3 transition-all duration-300">
                          Explore <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ──────────────────────────────────── */}
      <section className="bg-brand-surface py-20 md:py-28 border-t border-brand-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} className="flex items-end justify-between mb-12">
            <div>
              <motion.p variants={fadeInUp} className="section-label mb-3">Across All Collections</motion.p>
              <motion.h3 variants={fadeInUp} className="font-serif text-display-md text-brand-white font-semibold leading-tight">
                Bestselling
                <br />
                <em className="font-light text-brand-white/50">Pieces</em>
              </motion.h3>
            </div>
            <Link
              href="/shop"
              className="hidden md:inline-flex items-center gap-2 text-[11px] font-sans tracking-[0.2em] uppercase text-brand-muted hover:text-brand-gold transition-colors duration-300 group"
            >
              Shop All <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-5 md:gap-y-14">
            {featured.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: EASE_LUXURY, delay: i * 0.07 }}
              >
                <Link href={`/shop/${product.slug}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-brand-card">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 640px) 50vw, 25vw"
                      />
                    ) : (
                      <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient}`} />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    {product.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-brand-gold text-brand-black text-[9px] font-sans font-medium tracking-widest uppercase">
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-1">{product.category}</p>
                  <p className="font-serif text-base text-brand-white group-hover:text-brand-gold transition-colors duration-300 leading-snug">{product.name}</p>
                  <p className="font-sans text-sm text-brand-white/60 mt-1.5">{formatPrice(product.price)}</p>
                </Link>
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

      {/* ── WHY KALAASHE ──────────────────────────────────────── */}
      <section className="bg-brand-black py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} className="text-center mb-14">
            <motion.p variants={fadeInUp} className="section-label mb-4">The Kalaashe Difference</motion.p>
            <motion.h2 variants={fadeInUp} className="font-serif text-display-md text-brand-white font-semibold">
              Why Every Piece
              <br />
              <em className="font-light text-brand-white/50">Earns Its Place</em>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                stat: "48hrs",
                label: "Ships within",
                desc: "Every order dispatched within 48 hours of placement. Tracked, insured, and packaged to protect.",
              },
              {
                stat: "100%",
                label: "Ethical supply",
                desc: "From raw fibre to finished garment, we know who made it, where, and what they were paid.",
              },
              {
                stat: "30 days",
                label: "Return window",
                desc: "No questions, no drama. Return anything within 30 days for a full refund or free exchange.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE_LUXURY, delay: i * 0.1 }}
                className="p-8 md:p-10 border border-brand-border hover:border-brand-gold/30 transition-all duration-300 group text-center"
              >
                <p className="font-serif text-4xl md:text-5xl text-brand-gold font-semibold mb-2">{item.stat}</p>
                <p className="text-[10px] font-sans tracking-[0.25em] uppercase text-brand-muted mb-5">{item.label}</p>
                <p className="font-sans text-[14px] text-brand-muted leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
