"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Heart, Share2, Star, ChevronDown, ArrowLeft } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";
import { useCart } from "@/context/CartContext";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductCard from "@/components/ui/ProductCard";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import type { Product } from "@/types";

interface Props {
  product: Product;
  related: Product[];
}

const ACCORDION_ITEMS = [
  {
    title: "Details & Fit",
    content: "True to size. Model is 5'9\" and wears a size S. Designed for a relaxed, intentional fit. Not intended to be oversized — just right.",
  },
  {
    title: "Materials & Care",
    content: (product: Product) => product.materials ?? "Premium materials. See label for specific care instructions.",
  },
  {
    title: "Shipping & Returns",
    content: "Free standard shipping on orders over $200. Express available at checkout. Returns accepted within 30 days — unworn, tags attached.",
  },
];

function AccordionItem({
  title,
  content,
  product,
}: {
  title: string;
  content: string | ((p: Product) => string);
  product: Product;
}) {
  const [open, setOpen] = useState(false);
  const body = typeof content === "function" ? content(product) : content;

  return (
    <div className="border-b border-brand-border">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-[12px] font-sans font-medium tracking-[0.18em] uppercase text-brand-white/80 group-hover:text-brand-white transition-colors">
          {title}
        </span>
        <ChevronDown
          className={cn("w-4 h-4 text-brand-muted transition-transform duration-300", open && "rotate-180")}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_LUXURY }}
            className="overflow-hidden"
          >
            <p className="text-[13px] font-sans text-brand-muted leading-relaxed pb-5">
              {body}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductDetailClient({ product, related }: Props) {
  const { addItem } = useCart();
  const [selectedSize,  setSelectedSize]  = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<number>(0);
  const [wished,        setWished]        = useState(false);
  const [addedToCart,   setAddedToCart]   = useState(false);
  const [activeImage,   setActiveImage]   = useState(0);
  const [sizeError,     setSizeError]     = useState(false);

  // Build image list — primary image + 3 crop variants
  const baseImage = product.image;
  const imageList = baseImage
    ? [
        baseImage,
        `${baseImage.split("?")[0]}?auto=format&fit=crop&w=600&q=80&fp-y=0.3`,
        `${baseImage.split("?")[0]}?auto=format&fit=crop&w=600&q=80&fp-y=0.7`,
        `${baseImage.split("?")[0]}?auto=format&fit=crop&w=600&q=80&fp-x=0.3`,
      ]
    : null;

  const gradientVariants = [
    product.gradient,
    "from-zinc-700 via-zinc-800 to-zinc-950",
    "from-stone-700 to-stone-900",
    "from-neutral-800 to-neutral-950",
  ];

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    const colorName = product.colors ? (["Onyx", "Ivory", "Warm Beige", "Charcoal", "Sand", "Stone"][selectedColor] ?? undefined) : undefined;
    addItem(product, selectedSize ?? undefined, colorName);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const COLOR_NAMES = ["Onyx", "Ivory", "Warm Beige", "Charcoal", "Sand", "Stone"];

  return (
    <>
      {/* Breadcrumb bar */}
      <div className="bg-brand-surface border-b border-brand-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-4 flex items-center justify-between">
          <Breadcrumb items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: product.name },
          ]} />
          <Link
            href="/shop"
            className="hidden md:inline-flex items-center gap-2 text-[11px] font-sans tracking-[0.15em] uppercase text-brand-muted hover:text-brand-white transition-colors duration-300"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to shop
          </Link>
        </div>
      </div>

      {/* Product Detail */}
      <section className="relative bg-brand-black overflow-hidden">
        {/* Ambient gold glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-gold/[0.03] rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-stone-700/[0.05] rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-12 lg:gap-20">

            {/* ── Images ─────────────────────────────────── */}
            <div className="flex flex-col gap-3">
              {/* Main image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-brand-surface">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE_LUXURY }}
                    className="absolute inset-0"
                  >
                    {imageList ? (
                      <Image
                        src={imageList[activeImage]}
                        alt={`${product.name} — view ${activeImage + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        priority={activeImage === 0}
                      />
                    ) : (
                      <div className={cn("absolute inset-0 bg-gradient-to-br", gradientVariants[activeImage])} />
                    )}
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

                {product.badge && (
                  <div className={cn(
                    "absolute top-5 left-5 z-10 px-3 py-1.5 text-[10px] font-sans font-medium tracking-widest uppercase",
                    product.badge === "New" ? "bg-brand-gold text-brand-black" :
                    product.badge === "Limited" ? "bg-red-900/70 text-red-200 border border-red-800/40" :
                    "bg-brand-white/10 text-brand-white border border-brand-white/20"
                  )}>
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-2">
                {(imageList ?? gradientVariants).map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      "aspect-square relative overflow-hidden transition-all duration-300",
                      activeImage === i
                        ? "ring-2 ring-brand-gold ring-offset-2 ring-offset-brand-black"
                        : "opacity-60 hover:opacity-100"
                    )}
                  >
                    {imageList ? (
                      <Image
                        src={imageList[i]}
                        alt={`${product.name} thumbnail ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="120px"
                      />
                    ) : (
                      <div className={cn("absolute inset-0 bg-gradient-to-br", gradientVariants[i])} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* ── Info Panel ──────────────────────────────── */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col"
            >
              {/* Category + Rating */}
              <motion.div variants={fadeInUp} className="flex items-center justify-between mb-4">
                <span className="section-label">{product.category}</span>
                {product.rating && (
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "w-3.5 h-3.5",
                            i < Math.floor(product.rating!) ? "fill-brand-gold text-brand-gold" : "text-brand-border"
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-sans text-brand-muted">
                      {product.rating} ({product.reviewCount} reviews)
                    </span>
                  </div>
                )}
              </motion.div>

              {/* Title */}
              <motion.h1
                variants={fadeInUp}
                className="font-serif text-[clamp(1.75rem,4vw,3rem)] text-brand-white font-semibold leading-tight tracking-[-0.02em] mb-4"
              >
                {product.name}
              </motion.h1>

              {/* Price */}
              <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-6">
                <span className="font-serif text-3xl text-brand-white">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="font-sans text-sm text-brand-muted line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </motion.div>

              {/* Description */}
              {product.description && (
                <motion.p variants={fadeInUp} className="font-sans text-[14px] text-brand-muted leading-[1.8] mb-8">
                  {product.description}
                </motion.p>
              )}

              {/* Color selector */}
              {product.colors && product.colors.length > 0 && (
                <motion.div variants={fadeInUp} className="mb-7">
                  <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-3">
                    Color — <span className="text-brand-white">
                      {COLOR_NAMES[selectedColor] ?? "Select"}
                    </span>
                  </p>
                  <div className="flex gap-3">
                    {product.colors.map((color, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedColor(i)}
                        className={cn(
                          "w-8 h-8 rounded-full border-2 transition-all duration-300",
                          selectedColor === i
                            ? "border-brand-gold scale-110"
                            : "border-transparent hover:border-brand-white/40"
                        )}
                        style={{ backgroundColor: color }}
                        aria-label={COLOR_NAMES[i] ?? `Color ${i + 1}`}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Size selector */}
              {product.sizes && product.sizes.length > 0 && (
                <motion.div variants={fadeInUp} className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted">
                      Size — <span className="text-brand-white">{selectedSize ?? "Select"}</span>
                    </p>
                    <button className="text-[10px] font-sans tracking-[0.15em] uppercase text-brand-gold hover:underline underline-offset-2 transition-colors">
                      Size Guide
                    </button>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => { setSelectedSize(size); setSizeError(false); }}
                        className={cn(
                          "h-11 px-4 border text-[11px] font-sans font-medium tracking-widest uppercase transition-all duration-300 min-w-[2.75rem]",
                          selectedSize === size
                            ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                            : "border-brand-border text-brand-muted hover:border-brand-white/40 hover:text-brand-white"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  {sizeError && (
                    <p className="text-[10px] font-sans text-red-400 mt-2">Please select a size to continue</p>
                  )}
                </motion.div>
              )}

              {/* Add to Cart + Wishlist */}
              <motion.div variants={fadeInUp} className="flex gap-3 mb-8">
                <button
                  onClick={handleAddToCart}
                  className={cn(
                    "flex-1 py-4 text-[11px] font-sans font-medium tracking-[0.2em] uppercase transition-all duration-500 flex items-center justify-center gap-2.5",
                    addedToCart
                      ? "bg-brand-gold text-brand-black"
                      : "bg-brand-white text-brand-black hover:bg-brand-gold"
                  )}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  {addedToCart ? "Added to Bag ✓" : "Add to Bag"}
                </button>
                <button
                  onClick={() => setWished(w => !w)}
                  className={cn(
                    "w-14 border flex items-center justify-center transition-all duration-300",
                    wished
                      ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                      : "border-brand-border text-brand-muted hover:border-brand-white/40 hover:text-brand-white"
                  )}
                  aria-label="Wishlist"
                >
                  <Heart className={cn("w-4 h-4", wished && "fill-current")} />
                </button>
                <button
                  className="w-14 border border-brand-border flex items-center justify-center text-brand-muted hover:border-brand-white/40 hover:text-brand-white transition-all duration-300"
                  aria-label="Share"
                >
                  <Share2 className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                variants={fadeInUp}
                className="grid grid-cols-3 gap-3 mb-8 py-5 border-y border-brand-border"
              >
                {[
                  { icon: "✦", label: "Free shipping", sub: "Over $200" },
                  { icon: "✦", label: "30-day returns", sub: "Hassle-free" },
                  { icon: "✦", label: "Ethical made", sub: "Fair wages" },
                ].map(({ icon, label, sub }) => (
                  <div key={label} className="text-center">
                    <p className="text-brand-gold text-xs mb-1">{icon}</p>
                    <p className="text-[10px] font-sans font-medium text-brand-white/80 uppercase tracking-wider">{label}</p>
                    <p className="text-[9px] font-sans text-brand-muted mt-0.5">{sub}</p>
                  </div>
                ))}
              </motion.div>

              {/* Accordion */}
              <motion.div variants={fadeInUp}>
                {ACCORDION_ITEMS.map(item => (
                  <AccordionItem
                    key={item.title}
                    title={item.title}
                    content={item.content}
                    product={product}
                  />
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
        </section>

      {/* You may also like */}
      {related.length > 0 && (
        <section className="bg-brand-surface py-24 md:py-32">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mb-12"
            >
              <motion.p variants={fadeInUp} className="section-label mb-3">Pairs well with</motion.p>
              <motion.h2 variants={fadeInUp} className="font-serif text-display-md text-brand-white font-semibold leading-tight">
                You May Also Like
              </motion.h2>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <MarqueeStrip variant="dark" />
    </>
  );
}
