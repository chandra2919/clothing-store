"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";
import { bestSellers } from "@/data";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";
import { formatPrice, cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

export default function BestSellers() {
  const { addItem } = useCart();
  const [active,      setActive]      = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const featured = bestSellers[active];
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY   = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  const handleAdd = () => {
    addItem(featured, selectedSize ?? undefined, undefined);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <section ref={sectionRef} className="relative bg-brand-charcoal py-28 md:py-40 overflow-hidden">

      {/* Parallax background image */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="https://images.unsplash.com/photo-1536243298747-ea8874136d64?auto=format&fit=crop&w=1400&q=60"
          alt=""
          fill
          className="object-cover object-center opacity-[0.05]"
          sizes="100vw"
          aria-hidden
        />
      </motion.div>

      {/* Gold glow */}
      <motion.div style={{ y: glowY }} className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 right-0 w-[700px] h-[700px] bg-brand-gold/[0.04] rounded-full blur-[180px] translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-stone-700/[0.07] rounded-full blur-[100px] -translate-x-1/4" />
      </motion.div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24"
        >
          <div>
            <motion.p variants={fadeInUp} className="section-label mb-4">Most Loved</motion.p>
            <motion.h2
              variants={fadeInUp}
              className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]"
            >
              Best
              <br />
              <em className="font-light text-brand-white/50">Sellers</em>
            </motion.h2>
          </div>

          {/* Carousel Controls */}
          <motion.div variants={fadeInUp} className="flex items-center gap-3">
            <button
              onClick={() => { setActive(i => (i - 1 + bestSellers.length) % bestSellers.length); setAddedToCart(false); setSelectedSize(null); }}
              className="w-11 h-11 border border-brand-border flex items-center justify-center text-brand-muted hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
              aria-label="Previous"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              onClick={() => { setActive(i => (i + 1) % bestSellers.length); setAddedToCart(false); setSelectedSize(null); }}
              className="w-11 h-11 border border-brand-border flex items-center justify-center text-brand-muted hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
              aria-label="Next"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <span className="text-[11px] font-sans tracking-widest text-brand-muted ml-2">
              {String(active + 1).padStart(2, "0")} / {String(bestSellers.length).padStart(2, "0")}
            </span>
          </motion.div>
        </motion.div>

        {/* Featured Product */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-10 lg:gap-16 items-center mb-16">

          {/* Product Details */}
          <motion.div
            key={featured.id + "-info"}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: EASE_LUXURY }}
            className="flex flex-col"
          >
            {featured.badge && (
              <span className="section-label mb-5 text-brand-gold">{featured.badge}</span>
            )}
            <h3 className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-brand-white font-semibold leading-tight tracking-[-0.02em] mb-6">
              {featured.name}
            </h3>
            <p className="font-sans text-sm text-brand-muted leading-relaxed mb-8 max-w-xs">
              {featured.description ?? "A considered wardrobe essential. Premium construction, elevated finish. Made to be worn for decades, not seasons."}
            </p>

            <div className="flex items-center gap-6 mb-10">
              <p className="font-serif text-3xl text-brand-white">
                {formatPrice(featured.price)}
              </p>
              {featured.originalPrice && (
                <p className="font-sans text-sm text-brand-muted line-through">
                  {formatPrice(featured.originalPrice)}
                </p>
              )}
            </div>

            {featured.sizes && (
              <div className="mb-8">
                <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-3">Select Size</p>
                <div className="flex gap-2 flex-wrap">
                  {featured.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "w-10 h-10 border text-[11px] font-sans transition-all duration-300",
                        selectedSize === size
                          ? "border-brand-gold text-brand-gold bg-brand-gold/10"
                          : "border-brand-border text-brand-muted hover:border-brand-gold hover:text-brand-gold"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleAdd}
                className={cn(
                  "btn-primary group transition-all duration-500",
                  addedToCart && "bg-brand-gold text-brand-black"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  {addedToCart ? "Added ✓" : "Add to Bag"}
                </span>
              </button>
              <Link
                href={`/shop/${featured.slug}`}
                className="btn-outline"
              >
                <span>View Details</span>
              </Link>
            </div>
          </motion.div>

          {/* Large Product Image */}
          <motion.div
            key={featured.id + "-img"}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE_LUXURY }}
            className="relative mx-auto w-full max-w-[300px] lg:max-w-[360px]"
          >
            <Link href={`/shop/${featured.slug}`}>
              <div className="aspect-[3/4] overflow-hidden relative bg-brand-surface">
                {featured.image ? (
                  <Image
                    src={featured.image}
                    alt={featured.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes="360px"
                  />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${featured.gradient}`} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/40 to-transparent" />
              </div>
            </Link>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-brand-gold/20 -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 border border-brand-border -z-10" />
          </motion.div>

          {/* Side: Thumbnail Stack */}
          <div className="hidden lg:flex flex-col gap-3">
            {bestSellers.map((p, i) => (
              <motion.button
                key={p.id}
                onClick={() => { setActive(i); setAddedToCart(false); setSelectedSize(null); }}
                className={`relative flex items-center gap-4 p-3 border transition-all duration-400 text-left group ${
                  active === i
                    ? "border-brand-gold bg-brand-surface"
                    : "border-transparent hover:border-brand-border"
                }`}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-14 h-20 shrink-0 relative overflow-hidden bg-brand-surface">
                  {p.image ? (
                    <Image src={p.image} alt={p.name} fill className="object-cover" sizes="56px" />
                  ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient}`} />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-sans tracking-[0.15em] uppercase text-brand-muted mb-1">{p.category}</p>
                  <p className="text-sm font-serif text-brand-white leading-snug truncate">{p.name}</p>
                  <p className="text-[12px] font-sans text-brand-gold mt-1">{formatPrice(p.price)}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Mobile Thumbnail Row */}
        <div className="lg:hidden flex gap-3 overflow-x-auto pb-2 scroll-container">
          {bestSellers.map((p, i) => (
            <button
              key={p.id}
              onClick={() => { setActive(i); setAddedToCart(false); setSelectedSize(null); }}
              className={`shrink-0 w-24 border-b-2 pb-2 transition-all duration-300 ${
                active === i ? "border-brand-gold" : "border-transparent"
              }`}
            >
              <div className="relative aspect-[3/4] mb-2 overflow-hidden bg-brand-surface">
                {p.image ? (
                  <Image src={p.image} alt={p.name} fill className="object-cover" sizes="96px" />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient}`} />
                )}
              </div>
              <p className="text-[10px] font-sans text-brand-muted truncate">{p.name}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
