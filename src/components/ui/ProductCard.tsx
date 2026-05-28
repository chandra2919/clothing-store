"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { EASE_LUXURY } from "@/lib/animations";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  index?: number;
  showRating?: boolean;
}

const BADGE_STYLES: Record<string, string> = {
  New:        "bg-brand-gold text-brand-black",
  Bestseller: "bg-brand-white/10 text-brand-white border border-brand-white/20",
  Limited:    "bg-red-900/60 text-red-200 border border-red-800/40",
  Sale:       "bg-emerald-900/60 text-emerald-200",
};

export default function ProductCard({ product, index = 0, showRating = false }: ProductCardProps) {
  const { addItem } = useCart();
  const [wished,      setWished]      = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isHovered,   setIsHovered]   = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // If the product has sizes, add without size (user can pick on PDP)
    // but still confirm it went in
    addItem(product, undefined, undefined);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWished(w => !w);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: EASE_LUXURY, delay: index * 0.08 }}
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor="hover"
    >
      {/* Image */}
      <Link href={`/shop/${product.slug}`} className="block relative aspect-[3/4] overflow-hidden bg-brand-surface">
        <div
          className={cn(
            "absolute inset-0 transition-transform duration-700 ease-out",
            isHovered && "scale-[1.06]"
          )}
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover"
            />
          ) : (
            <div className={cn("absolute inset-0 bg-gradient-to-br", product.gradient)} />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Badge */}
        {product.badge && (
          <div className={cn(
            "absolute top-3 left-3 z-10 px-2.5 py-1 text-[10px] font-sans font-medium tracking-widest uppercase",
            BADGE_STYLES[product.badge]
          )}>
            {product.badge}
          </div>
        )}

        {/* Wishlist — always visible on mobile, hover-only on md+ */}
        <button
          onClick={handleWish}
          className={cn(
            "absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300",
            wished
              ? "bg-brand-gold text-brand-black opacity-100"
              : "bg-black/30 text-brand-white/70 backdrop-blur-sm opacity-100 md:opacity-0 md:group-hover:opacity-100"
          )}
          aria-label="Add to wishlist"
        >
          <Heart className={cn("w-3.5 h-3.5", wished && "fill-current")} />
        </button>

        {/* Quick Add — static bar on mobile, animated hover on md+ */}
        <button
          onClick={handleAddToCart}
          className={cn(
            "md:hidden absolute bottom-0 left-0 right-0 z-10 py-3 text-[11px] font-sans font-medium tracking-[0.2em] uppercase transition-all duration-300",
            addedToCart
              ? "bg-brand-gold text-brand-black"
              : "bg-brand-black/85 text-brand-white backdrop-blur-sm"
          )}
        >
          <span className="inline-flex items-center justify-center gap-2">
            <ShoppingBag className="w-3 h-3" />
            {addedToCart ? "Added" : "Quick add"}
          </span>
        </button>

        <AnimatePresence>
          {isHovered && (
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_LUXURY }}
              onClick={handleAddToCart}
              className={cn(
                "hidden md:flex absolute bottom-0 left-0 right-0 z-10 py-3.5 items-center justify-center text-[11px] font-sans font-medium tracking-[0.2em] uppercase transition-all duration-300",
                addedToCart
                  ? "bg-brand-gold text-brand-black"
                  : "bg-brand-black/90 text-brand-white backdrop-blur-sm hover:bg-brand-gold hover:text-brand-black"
              )}
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="w-3 h-3" />
                {addedToCart ? "Added to bag" : "Quick add"}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </Link>

      {/* Info */}
      <div className="pt-4 pb-1 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-sans font-medium tracking-[0.2em] uppercase text-brand-muted mb-1">
              {product.category}
            </p>
            <Link href={`/shop/${product.slug}`} className="hover:text-brand-gold transition-colors duration-300">
              <h3 className="font-serif text-[1.0625rem] font-normal text-brand-white leading-tight truncate">
                {product.name}
              </h3>
            </Link>
          </div>
          <div className="text-right shrink-0">
            {product.originalPrice && (
              <p className="text-[11px] text-brand-muted line-through">{formatPrice(product.originalPrice)}</p>
            )}
            <p className="font-sans text-sm font-medium text-brand-white">{formatPrice(product.price)}</p>
          </div>
        </div>

        {showRating && product.rating && (
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "w-2.5 h-2.5",
                    i < Math.floor(product.rating!) ? "fill-brand-gold text-brand-gold" : "text-brand-subtle"
                  )}
                />
              ))}
            </div>
            <span className="text-[10px] text-brand-muted font-sans">({product.reviewCount})</span>
          </div>
        )}

        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 mt-1">
            {product.colors.slice(0, 4).map((color, i) => (
              <button
                key={i}
                className="w-3.5 h-3.5 rounded-full border border-white/10 hover:scale-125 transition-transform duration-200"
                style={{ backgroundColor: color }}
                aria-label={`Color ${i + 1}`}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-brand-muted font-sans">+{product.colors.length - 4}</span>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
