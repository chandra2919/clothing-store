"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Grid3X3, LayoutList, Filter, ArrowLeft } from "lucide-react";
import type { Collection, Product } from "@/types";
import ProductCard from "@/components/ui/ProductCard";
import { EASE_LUXURY, staggerContainer, fadeInUp, VIEWPORT_ONCE } from "@/lib/animations";

interface Props {
  collection: Collection;
  products: Product[];
}

const COL_STORIES: Record<string, string[]> = {
  essentials: [
    "The Essentials collection is the beating heart of Kalaashe. These are not trend pieces.",
    "Every silhouette in this edit was stress-tested across seasons. The result: clothes that perform in morning light and candlelight alike.",
    "Grade-A cotton, Japanese poplin, Italian linen. The materials that earn their keep.",
  ],
  outerwear: [
    "Outerwear is the first and last impression. We designed this edit with that weight in mind.",
    "Structured wool coats, technical overcoats, and tailored blazers — each piece built to stand alone.",
    "The Outerwear Edit is a masterclass in considered volume.",
  ],
  ss25: [
    "Spring/Summer 2025 is our quietest season yet. The collection strips everything back to what matters.",
    "Lightweight linens, airy silks, and breathable blends in a palette drawn from early morning light.",
    "Thirty-one pieces. Every one essential.",
  ],
  dresses: [
    "The Dress Edit began with a single question: what does a dress need to say?",
    "The answer: very little. Each silhouette in this edit is restrained by design — the drama lives in the cut, the fabric, the moment.",
    "From sculptural maxis to languid slips, these are dresses for the long memory.",
  ],
  "after-dark": [
    "After Dark is the evening proposition. Minimal hardware. Maximum presence.",
    "These are clothes for occasions that carry weight — opening nights, last dinners, arrivals.",
    "Eleven pieces. Each one built for the hour before midnight.",
  ],
  archive: [
    "The Archive is the rarest corner of Kalaashe. Previous seasons, carefully held back.",
    "When a piece from an earlier collection proves too good to retire, it earns a place here.",
    "Limited stock. Final run. These won't come back.",
  ],
};

const SORT_OPTIONS = [
  { label: "Featured",    value: "featured" },
  { label: "Price: Low",  value: "price-asc" },
  { label: "Price: High", value: "price-desc" },
  { label: "Top Rated",   value: "rating" },
];

export default function CollectionDetailClient({ collection, products }: Props) {
  const heroRef    = useRef<HTMLDivElement>(null);
  const [view,     setView]   = useState<"grid" | "list">("grid");
  const [sort,     setSort]   = useState("featured");

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY       = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY  = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const overlayOp = useTransform(scrollYProgress, [0, 0.8], [0.65, 0.92]);

  const sorted = [...products].sort((a, b) => {
    if (sort === "price-asc")  return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "rating")     return (b.rating ?? 0) - (a.rating ?? 0);
    return 0;
  });

  const story = COL_STORIES[collection.slug] ?? COL_STORIES.essentials;

  return (
    <>
      {/* ── Parallax Hero ─────────────────────────────────────────── */}
      <div ref={heroRef} className="relative min-h-[90vh] flex flex-col overflow-hidden">

        {/* Background image */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
          {collection.image ? (
            <Image
              src={collection.image}
              alt={collection.name}
              fill
              className="object-cover object-center"
              sizes="100vw"
              priority
            />
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br ${collection.gradient}`} />
          )}
        </motion.div>

        {/* Gradient overlay — deepens on scroll */}
        <motion.div
          style={{ opacity: overlayOp }}
          className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-brand-black/20 z-[1]"
        />

        {/* Decorative grid lines */}
        <div className="absolute inset-0 z-[2] pointer-events-none">
          <div className="absolute bottom-0 left-0 w-px h-1/2 bg-gradient-to-t from-brand-gold/20 to-transparent" />
          <div className="absolute bottom-0 right-0 w-px h-1/2 bg-gradient-to-t from-brand-gold/20 to-transparent" />
        </div>

        {/* Content */}
        <motion.div
          style={{ y: contentY }}
          className="relative z-10 flex-1 flex flex-col justify-end max-w-[1400px] mx-auto w-full px-6 md:px-10 lg:px-16 pb-0"
        >
          {/* Top nav */}
          <div className="pt-36 mb-auto">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-[10px] font-sans tracking-[0.2em] uppercase text-brand-white/50 hover:text-brand-gold transition-colors duration-300 group"
            >
              <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform duration-300" />
              All Collections
            </Link>
          </div>

          {/* Main heading block */}
          <div className="pb-16 md:pb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_LUXURY }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-8 h-px bg-brand-gold" />
              <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-brand-gold">{collection.itemCount} Pieces</span>
            </motion.div>

            <div className="overflow-hidden mb-4">
              <motion.h1
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, ease: EASE_LUXURY, delay: 0.1 }}
                className="font-serif text-[clamp(3rem,9vw,8rem)] text-brand-white font-semibold leading-[0.88] tracking-[-0.02em]"
              >
                {collection.name}
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_LUXURY, delay: 0.3 }}
              className="font-sans text-[15px] text-brand-white/60 leading-relaxed max-w-lg mb-10"
            >
              {collection.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_LUXURY, delay: 0.45 }}
            >
              <Link href="/shop" className="btn-primary group">
                <span className="flex items-center gap-2.5">
                  Shop All Pieces
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats strip — pinned to hero bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_LUXURY, delay: 0.6 }}
          className="relative z-10"
        >
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-brand-border/50 border-t border-brand-border/50 bg-brand-black/60 backdrop-blur-sm">
              {[
                { label: "Pieces",       value: String(collection.itemCount) },
                { label: "Season",       value: "SS 2025" },
                { label: "Materials",    value: "Grade-A" },
                { label: "Made",         value: "Ethically" },
              ].map(({ label, value }) => (
                <div key={label} className="py-4 px-6 text-center">
                  <p className="font-serif text-lg text-brand-white font-semibold">{value}</p>
                  <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Products Section ────────────────────────────────────── */}
      <section className="bg-brand-black py-16 pb-28 md:pb-40">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Toolbar */}
          <div className="flex items-center justify-between gap-4 mb-12 pb-6 border-b border-brand-border">
            <p className="font-sans text-[11px] text-brand-muted tracking-widest uppercase">
              {sorted.length} pieces
            </p>
            <div className="flex items-center gap-5">
              {/* Sort */}
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="bg-transparent border border-brand-border text-brand-muted text-[11px] font-sans tracking-[0.12em] uppercase px-3 py-2 hover:border-brand-gold focus:border-brand-gold outline-none transition-colors duration-300 cursor-pointer"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value} className="bg-brand-surface">{o.label}</option>
                ))}
              </select>

              {/* View toggle */}
              <div className="flex border border-brand-border">
                <button
                  onClick={() => setView("grid")}
                  className={`p-2 transition-colors duration-300 ${view === "grid" ? "bg-brand-gold text-brand-black" : "text-brand-muted hover:text-brand-white"}`}
                >
                  <Grid3X3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`p-2 transition-colors duration-300 ${view === "list" ? "bg-brand-gold text-brand-black" : "text-brand-muted hover:text-brand-white"}`}
                >
                  <LayoutList className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Product grid */}
          <div className={
            view === "grid"
              ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-5 md:gap-y-14"
              : "grid grid-cols-1 gap-4"
          }>
            {sorted.map((product, i) =>
              view === "grid" ? (
                <ProductCard key={product.id} product={product} index={i} showRating />
              ) : (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, ease: EASE_LUXURY, delay: (i % 4) * 0.05 }}
                >
                  <Link
                    href={`/shop/${product.slug}`}
                    className="group flex items-center gap-3 sm:gap-6 p-3 sm:p-5 border border-brand-border hover:border-brand-gold/30 transition-all duration-500 bg-brand-surface hover:bg-brand-card"
                  >
                    <div className="relative w-16 h-20 sm:w-20 sm:h-24 shrink-0 overflow-hidden">
                      {product.image ? (
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          sizes="80px"
                        />
                      ) : (
                        <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient}`} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-gold mb-1">{product.category}</p>
                      <p className="font-serif text-base sm:text-lg text-brand-white font-semibold leading-snug mb-1 truncate">{product.name}</p>
                      <p className="hidden sm:block font-sans text-[13px] text-brand-muted leading-relaxed line-clamp-2">{product.description}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-serif text-base sm:text-xl text-brand-gold font-semibold">${product.price}</p>
                      {product.badge && (
                        <span className="hidden sm:block text-[9px] font-sans tracking-widest uppercase text-brand-gold/60 mt-1">{product.badge}</span>
                      )}
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-muted group-hover:text-brand-gold group-hover:translate-x-1 transition-all duration-300 shrink-0" />
                  </Link>
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ── Collection Story ────────────────────────────────────── */}
      <section className="bg-brand-surface border-t border-brand-border py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <div>
              <motion.p variants={fadeInUp} className="section-label mb-5">Collection Notes</motion.p>
              <motion.h2 variants={fadeInUp} className="font-serif text-display-md text-brand-white font-semibold leading-tight tracking-[-0.02em] mb-8">
                About this
                <br />
                <em className="font-light text-brand-white/50">collection</em>
              </motion.h2>
              <motion.div variants={staggerContainer} className="space-y-5">
                {story.map((para, i) => (
                  <motion.p key={i} variants={fadeInUp} className="font-sans text-[15px] text-brand-muted leading-[1.8]">
                    {para}
                  </motion.p>
                ))}
              </motion.div>
            </div>

            <motion.div variants={fadeInUp} className="relative">
              <div className="grid grid-cols-2 gap-3">
                {products.slice(0, 4).map((p, i) => (
                  <Link
                    key={p.id}
                    href={`/shop/${p.slug}`}
                    className="relative overflow-hidden group"
                    style={{ aspectRatio: i % 3 === 0 ? "3/4" : "4/5" }}
                  >
                    {p.image ? (
                      <Image src={p.image} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="200px" />
                    ) : (
                      <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient}`} />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-4 left-4 right-4 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-500">
                      <p className="font-serif text-sm text-brand-white font-semibold truncate">{p.name}</p>
                      <p className="text-brand-gold text-xs">${p.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 border border-brand-gold/20 pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 w-14 h-14 border border-brand-border pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Other Collections CTA ────────────────────────────── */}
      <section className="bg-brand-black py-16 md:py-20 border-t border-brand-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE_LUXURY }}
          >
            <p className="section-label mb-4">Explore More</p>
            <h3 className="font-serif text-3xl md:text-4xl text-brand-white font-semibold mb-8">
              View all <em className="font-light text-brand-white/50">collections</em>
            </h3>
            <Link href="/collections" className="btn-outline group">
              <span className="flex items-center gap-2.5">
                Browse All 6 Collections
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
