"use client";

import { useState, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown, ArrowRight } from "lucide-react";
import { newArrivals } from "@/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductCard from "@/components/ui/ProductCard";
import { EASE_LUXURY } from "@/lib/animations";

const CATEGORIES = ["All", "Tops", "Bottoms", "Outerwear", "Dresses", "Accessories"];
const SORT_OPTIONS = [
  { label: "Newest",       value: "newest" },
  { label: "Price: Low",   value: "price-asc" },
  { label: "Price: High",  value: "price-desc" },
  { label: "Top Rated",    value: "rating" },
];

export default function ShopPageClient() {
  const [category,    setCategory]    = useState("All");
  const [sort,        setSort]        = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortOpen,    setSortOpen]    = useState(false);
  const [priceMax,    setPriceMax]    = useState(500);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY       = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [0.12, 0.04]);
  const contentY  = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const filtered = useMemo(() => {
    let items = category === "All" ? newArrivals : newArrivals.filter(p => p.category === category);
    items = items.filter(p => p.price <= priceMax);
    if (sort === "price-asc")  return [...items].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...items].sort((a, b) => b.price - a.price);
    if (sort === "rating")     return [...items].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    return items;
  }, [category, sort, priceMax]);

  return (
    <>
      {/* ── Custom Shop Hero ────────────────────────────────────── */}
      <section ref={heroRef} className="relative bg-brand-black pt-28 md:pt-36 border-b border-brand-border overflow-hidden">

        {/* Parallax background */}
        <motion.div style={{ y: bgY, opacity: bgOpacity }} className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=80"
            alt=""
            fill
            className="object-cover object-top"
            sizes="100vw"
            priority
            aria-hidden
          />
        </motion.div>

        {/* Gold glow */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-brand-gold/[0.04] rounded-full blur-[120px]" />
        </div>

        <motion.div style={{ y: contentY }} className="relative z-10">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-end pb-12 md:pb-16">
              {/* Left — copy */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE_LUXURY }}
              >
                <p className="section-label mb-5">The Collection</p>
                <h1 className="font-serif text-display-xl text-brand-white font-semibold leading-[0.88] tracking-[-0.02em] mb-6">
                  Shop
                  <br />
                  <em className="font-light text-brand-white/45">Everything</em>
                </h1>
                <p className="font-sans text-[15px] text-brand-muted leading-relaxed max-w-md mb-8">
                  Considered craft. Premium materials. Designed to outlast the trend cycle.
                  {" "}{filtered.length} pieces available.
                </p>
                <div className="flex gap-3 flex-wrap">
                  <Link href="/collections" className="btn-outline">
                    <span className="flex items-center gap-2">Browse Collections <ArrowRight className="w-3.5 h-3.5" /></span>
                  </Link>
                </div>

                {/* Quick stats */}
                <div className="flex gap-8 mt-10 pt-8 border-t border-brand-border">
                  {[
                    { v: "17+", l: "Pieces" },
                    { v: "6",   l: "Collections" },
                    { v: "4.9★", l: "Rating" },
                  ].map(({ v, l }) => (
                    <div key={l}>
                      <p className="font-serif text-2xl text-brand-white font-semibold">{v}</p>
                      <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mt-0.5">{l}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right — 2×2 product image mosaic */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: EASE_LUXURY, delay: 0.15 }}
                className="relative grid grid-cols-2 gap-2 max-h-[380px]"
              >
                {/* Decorative corner */}
                <div className="absolute -top-4 -right-4 w-20 h-20 border border-brand-gold/20 z-10 pointer-events-none" />
                {newArrivals.slice(0, 4).map((p, i) => (
                  <Link
                    key={p.id}
                    href={`/shop/${p.slug}`}
                    className="relative overflow-hidden group bg-brand-surface"
                    style={{ aspectRatio: i === 0 ? "3/4" : "1/1" }}
                  >
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="220px"
                      />
                    ) : (
                      <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient}`} />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                    {p.badge && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-brand-gold text-brand-black text-[9px] font-sans font-medium tracking-widest uppercase">
                        {p.badge}
                      </span>
                    )}
                  </Link>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="bg-brand-black min-h-screen">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-10">

          {/* Breadcrumb */}
          <div className="mb-8">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
          </div>

          {/* Toolbar */}
          <div className="flex items-center justify-between gap-4 mb-10 border-b border-brand-border pb-6">
            <div className="flex items-center gap-3">
              {/* Filter toggle (mobile) */}
              <button
                onClick={() => setFiltersOpen(v => !v)}
                className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-brand-border text-brand-muted hover:border-brand-gold hover:text-brand-gold text-[11px] uppercase tracking-widest transition-all duration-300"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filters
              </button>

              {/* Category chips — desktop */}
              <div className="hidden lg:flex gap-1.5 flex-wrap">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`relative px-4 py-2 text-[11px] font-sans font-medium tracking-[0.15em] uppercase transition-all duration-300 ${
                      category === cat ? "text-brand-black" : "text-brand-muted hover:text-brand-white"
                    }`}
                  >
                    {category === cat && (
                      <motion.div
                        layoutId="shopTab"
                        className="absolute inset-0 bg-brand-gold"
                        transition={{ duration: 0.4, ease: EASE_LUXURY }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-[11px] font-sans text-brand-muted hidden sm:block">
                {filtered.length} products
              </span>

              {/* Sort */}
              <div className="relative">
                <button
                  onClick={() => setSortOpen(v => !v)}
                  className="flex items-center gap-2 text-[11px] font-sans tracking-[0.15em] uppercase text-brand-muted hover:text-brand-white transition-colors duration-300"
                >
                  Sort: {SORT_OPTIONS.find(o => o.value === sort)?.label}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${sortOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {sortOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-full mt-2 w-44 bg-brand-surface border border-brand-border z-50 py-1"
                    >
                      {SORT_OPTIONS.map(opt => (
                        <button
                          key={opt.value}
                          onClick={() => { setSort(opt.value); setSortOpen(false); }}
                          className={`w-full text-left px-4 py-2.5 text-[11px] font-sans tracking-[0.12em] uppercase transition-colors duration-200 ${
                            sort === opt.value ? "text-brand-gold bg-brand-card" : "text-brand-muted hover:text-brand-white hover:bg-brand-card"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="flex gap-10">
            {/* Sidebar — desktop */}
            <aside className="hidden lg:block w-56 shrink-0 space-y-10">
              {/* Category */}
              <div>
                <h3 className="text-[10px] font-sans tracking-[0.25em] uppercase text-brand-gold mb-5">Category</h3>
                <ul className="space-y-2.5">
                  {CATEGORIES.map(cat => (
                    <li key={cat}>
                      <button
                        onClick={() => setCategory(cat)}
                        className={`text-[12px] font-sans transition-colors duration-300 ${
                          category === cat ? "text-brand-white font-medium" : "text-brand-muted hover:text-brand-white"
                        }`}
                      >
                        {cat}
                        {category === cat && (
                          <span className="ml-2 text-brand-gold">—</span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price */}
              <div>
                <h3 className="text-[10px] font-sans tracking-[0.25em] uppercase text-brand-gold mb-5">
                  Max Price: <span className="text-brand-white">${priceMax}</span>
                </h3>
                <input
                  type="range"
                  min={50}
                  max={500}
                  step={10}
                  value={priceMax}
                  onChange={e => setPriceMax(Number(e.target.value))}
                  className="w-full accent-[#C4A35A]"
                />
                <div className="flex justify-between text-[10px] text-brand-muted mt-1.5">
                  <span>$50</span><span>$500</span>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="text-[10px] font-sans tracking-[0.25em] uppercase text-brand-gold mb-5">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {["XS", "S", "M", "L", "XL", "XXL"].map(sz => (
                    <button
                      key={sz}
                      className="w-9 h-9 border border-brand-border text-[11px] font-sans text-brand-muted hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Grid */}
            <div className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={category + sort + priceMax}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-5 md:gap-y-14"
                >
                  {filtered.length > 0 ? (
                    filtered.map((product, i) => (
                      <ProductCard key={product.id} product={product} index={i} showRating />
                    ))
                  ) : (
                    <div className="col-span-full py-24 text-center">
                      <p className="font-serif text-2xl text-brand-white/40 mb-3">No products found</p>
                      <button
                        onClick={() => { setCategory("All"); setPriceMax(500); }}
                        className="text-[11px] font-sans tracking-widest uppercase text-brand-gold hover:text-brand-gold-light transition-colors"
                      >
                        Clear filters
                      </button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile filter drawer */}
          <AnimatePresence>
            {filtersOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/60 z-[600] lg:hidden"
                  onClick={() => setFiltersOpen(false)}
                />
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ duration: 0.45, ease: EASE_LUXURY }}
                  className="fixed bottom-0 left-0 right-0 bg-brand-surface z-[700] rounded-t-2xl p-7 max-h-[75vh] overflow-y-auto lg:hidden"
                >
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-serif text-xl text-brand-white">Filters</h3>
                    <button onClick={() => setFiltersOpen(false)} className="text-brand-muted hover:text-brand-white">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="space-y-8">
                    <div>
                      <p className="section-label mb-4">Category</p>
                      <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map(cat => (
                          <button
                            key={cat}
                            onClick={() => { setCategory(cat); setFiltersOpen(false); }}
                            className={`px-4 py-2 border text-[11px] uppercase tracking-widest transition-all duration-300 ${
                              category === cat
                                ? "border-brand-gold text-brand-gold bg-brand-gold/10"
                                : "border-brand-border text-brand-muted"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="section-label mb-4">Max Price: ${priceMax}</p>
                      <input
                        type="range" min={50} max={500} step={10}
                        value={priceMax}
                        onChange={e => setPriceMax(Number(e.target.value))}
                        className="w-full accent-[#C4A35A]"
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => setFiltersOpen(false)}
                    className="btn-primary w-full justify-center mt-8"
                  >
                    <span>Apply Filters ({filtered.length})</span>
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
