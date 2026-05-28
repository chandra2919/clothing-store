"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ArrowRight, Minus, Plus, X, Shield, RotateCcw, Truck, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { newArrivals } from "@/data";
import { EASE_LUXURY } from "@/lib/animations";

const PROMO_CODES: Record<string, number> = {
  KALAASHE10: 10,
  LUXURY20: 20,
  NEWCLIENT: 15,
};

const TRUST = [
  { icon: Truck,      label: "Free Shipping",   sub: "On orders over $200" },
  { icon: RotateCcw,  label: "30-Day Returns",  sub: "Hassle-free, no questions" },
  { icon: Shield,     label: "Secure Checkout", sub: "SSL encrypted payment" },
];

export default function CartPageClient() {
  const router = useRouter();
  const { items, removeItem, setQty, subtotal } = useCart();
  const [promoCode, setPromoCode]   = useState("");
  const [discount,  setDiscount]    = useState(0);
  const [promoMsg,  setPromoMsg]    = useState<{ ok: boolean; text: string } | null>(null);

  const shipping   = subtotal >= 200 ? 0 : 15;
  const tax        = Math.round(subtotal * 0.08 * 100) / 100;
  const discountAmt = Math.round(subtotal * (discount / 100) * 100) / 100;
  const total      = subtotal - discountAmt + shipping + tax;

  const applyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setDiscount(PROMO_CODES[code]);
      setPromoMsg({ ok: true, text: `${PROMO_CODES[code]}% discount applied!` });
    } else {
      setPromoMsg({ ok: false, text: "Invalid promo code." });
    }
  };

  const featured = newArrivals.filter(p => !items.find(i => i.product.id === p.id)).slice(0, 4);

  return (
    <>
      {/* ── Cart Hero ────────────────────────────────────────────── */}
      <section className="relative bg-brand-black pt-36 pb-8 border-b border-brand-border overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-brand-gold/[0.03] rounded-full blur-[140px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] bg-stone-700/[0.06] rounded-full blur-[100px]" />
        </div>
        {/* Decorative corner line */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l border-t border-brand-gold/10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 h-32 border-r border-t border-brand-gold/10 pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] font-sans tracking-[0.18em] uppercase text-brand-muted mb-10">
            <Link href="/" className="hover:text-brand-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-white">Cart</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
            <h1 className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]">
              Your
              <br />
              <em className="font-light text-brand-white/50">Bag</em>
            </h1>
            {items.length > 0 && (
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="font-serif text-2xl text-brand-white font-semibold">{items.length}</p>
                  <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted">Items</p>
                </div>
                <div className="w-px h-10 bg-brand-border" />
                <div className="text-right">
                  <p className="font-serif text-2xl text-brand-gold font-semibold">{formatPrice(subtotal)}</p>
                  <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted">Subtotal</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-brand-black min-h-[60vh] pb-20 pt-12">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 items-start">

            {/* ── Cart Items ─────────────────────────────────── */}
            <div>
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-24 border border-brand-border text-center"
                >
                  <ShoppingBag className="w-14 h-14 text-brand-border mb-6" strokeWidth={1} />
                  <p className="font-serif text-2xl text-brand-white/60 mb-2">Your bag is empty</p>
                  <p className="font-sans text-sm text-brand-muted mb-10 max-w-xs">
                    Add something worth wearing. Every piece is crafted to last.
                  </p>
                  <Link href="/shop" className="btn-primary group">
                    <span className="flex items-center gap-2.5">
                      Browse the Collection
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </Link>
                </motion.div>
              ) : (
                <div>
                  {/* Header row */}
                  <div className="hidden md:grid grid-cols-[1fr_120px_120px_40px] gap-4 pb-4 border-b border-brand-border text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted">
                    <span>Product</span>
                    <span className="text-center">Quantity</span>
                    <span className="text-right">Total</span>
                    <span />
                  </div>

                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={`${item.product.id}-${item.selectedSize}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: EASE_LUXURY }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-[auto_1fr] md:grid-cols-[1fr_120px_120px_40px] gap-4 py-7 border-b border-brand-border items-center">

                          {/* Image + info */}
                          <div className="flex gap-5 col-span-2 md:col-span-1">
                            <Link href={`/shop/${item.product.slug}`} className="shrink-0 relative w-20 h-24 md:w-24 md:h-28 bg-brand-surface overflow-hidden group">
                              {item.product.image ? (
                                <Image
                                  src={item.product.image}
                                  alt={item.product.name}
                                  fill
                                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                                  sizes="96px"
                                />
                              ) : (
                                <div className={`absolute inset-0 bg-gradient-to-br ${item.product.gradient}`} />
                              )}
                            </Link>
                            <div className="flex flex-col justify-between py-1">
                              <div>
                                <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-1">
                                  {item.product.category}
                                </p>
                                <Link href={`/shop/${item.product.slug}`}>
                                  <p className="font-serif text-base text-brand-white leading-snug hover:text-brand-gold transition-colors duration-300">
                                    {item.product.name}
                                  </p>
                                </Link>
                                <div className="flex items-center gap-3 mt-2">
                                  {item.selectedSize && (
                                    <span className="text-[10px] font-sans text-brand-muted tracking-wider">
                                      Size: {item.selectedSize}
                                    </span>
                                  )}
                                  {item.selectedColor && (
                                    <span className="text-[10px] font-sans text-brand-muted tracking-wider">
                                      {item.selectedColor}
                                    </span>
                                  )}
                                </div>
                              </div>
                              {/* Mobile price */}
                              <p className="font-serif text-base text-brand-white md:hidden">
                                {formatPrice(item.product.price * item.quantity)}
                              </p>
                            </div>
                          </div>

                          {/* Quantity */}
                          <div className="flex items-center justify-center gap-2 md:gap-3">
                            <button
                              onClick={() => setQty(item.product.id, item.selectedSize, item.quantity - 1)}
                              className="w-7 h-7 border border-brand-border flex items-center justify-center text-brand-muted hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-sans text-sm text-brand-white w-4 text-center tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => setQty(item.product.id, item.selectedSize, item.quantity + 1)}
                              className="w-7 h-7 border border-brand-border flex items-center justify-center text-brand-muted hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Line total */}
                          <p className="hidden md:block font-serif text-base text-brand-white text-right">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>

                          {/* Remove */}
                          <button
                            onClick={() => removeItem(item.product.id, item.selectedSize)}
                            className="hidden md:flex items-center justify-center text-brand-muted hover:text-red-400 transition-colors duration-300"
                            aria-label="Remove item"
                          >
                            <X className="w-4 h-4" />
                          </button>

                          {/* Mobile remove */}
                          <button
                            onClick={() => removeItem(item.product.id, item.selectedSize)}
                            className="md:hidden flex items-center gap-1 text-[10px] font-sans tracking-wider uppercase text-brand-muted hover:text-red-400 transition-colors duration-300 col-span-2"
                          >
                            <X className="w-3 h-3" /> Remove
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Continue shopping */}
                  <div className="mt-6 flex justify-between items-center">
                    <Link
                      href="/shop"
                      className="text-[11px] font-sans tracking-[0.18em] uppercase text-brand-muted hover:text-brand-white transition-colors duration-300 flex items-center gap-2"
                    >
                      <ArrowRight className="w-3.5 h-3.5 rotate-180" /> Continue Shopping
                    </Link>
                    <p className="text-[11px] font-sans text-brand-muted">
                      {items.reduce((s, i) => s + i.quantity, 0)} items
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* ── Order Summary ──────────────────────────────── */}
            <div className="bg-brand-surface border border-brand-border p-8 self-start sticky top-28">
              <h2 className="font-serif text-xl text-brand-white font-semibold mb-8">Order Summary</h2>

              <div className="space-y-3.5 mb-8 text-[13px] font-sans">
                <div className="flex justify-between text-brand-muted">
                  <span>Subtotal</span>
                  <span className="text-brand-white">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount ({discount}%)</span>
                    <span>−{formatPrice(discountAmt)}</span>
                  </div>
                )}
                <div className="flex justify-between text-brand-muted">
                  <span>Shipping</span>
                  {shipping === 0 ? (
                    <span className="text-brand-gold">Free</span>
                  ) : (
                    <span className="text-brand-white">{formatPrice(shipping)}</span>
                  )}
                </div>
                <div className="flex justify-between text-brand-muted">
                  <span>Estimated Tax</span>
                  <span className="text-brand-white">{formatPrice(tax)}</span>
                </div>
                <div className="border-t border-brand-border pt-4 flex justify-between text-brand-white">
                  <span className="font-sans text-[13px] tracking-wide uppercase font-medium">Total</span>
                  <span className="font-serif text-xl">{formatPrice(total)}</span>
                </div>
              </div>

              {subtotal < 200 && items.length > 0 && (
                <p className="text-[11px] font-sans text-brand-gold mb-5 bg-brand-gold/10 border border-brand-gold/20 px-3 py-2.5">
                  Add {formatPrice(200 - subtotal)} more for free shipping
                </p>
              )}

              <button
                onClick={() => items.length > 0 && router.push("/checkout")}
                disabled={items.length === 0}
                className={`w-full py-4 text-[11px] font-sans font-medium tracking-[0.2em] uppercase flex items-center justify-center gap-2.5 mb-4 transition-all duration-500 ${
                  items.length > 0
                    ? "bg-brand-white text-brand-black hover:bg-brand-gold cursor-pointer"
                    : "bg-brand-white/10 text-brand-white/30 cursor-not-allowed"
                }`}
              >
                Proceed to Checkout
                {items.length > 0 && <ArrowRight className="w-3.5 h-3.5" />}
              </button>

              <Link
                href="/shop"
                className="block text-center text-[11px] font-sans tracking-[0.18em] uppercase text-brand-gold hover:text-brand-gold/70 transition-colors duration-300"
              >
                Continue Shopping
              </Link>

              {/* Promo code */}
              <div className="mt-8 pt-6 border-t border-brand-border">
                <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-3 flex items-center gap-2">
                  <Tag className="w-3 h-3" /> Promo Code
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={e => { setPromoCode(e.target.value); setPromoMsg(null); }}
                    onKeyDown={e => e.key === "Enter" && applyPromo()}
                    placeholder="Enter code"
                    className="flex-1 bg-brand-card border border-brand-border text-brand-white text-[12px] font-sans px-4 py-3 outline-none focus:border-brand-gold transition-colors duration-300 placeholder-brand-muted/40"
                  />
                  <button
                    onClick={applyPromo}
                    className="px-4 border border-brand-border text-[11px] font-sans tracking-widest uppercase text-brand-muted hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
                  >
                    Apply
                  </button>
                </div>
                {promoMsg && (
                  <p className={`text-[11px] font-sans mt-2 ${promoMsg.ok ? "text-green-400" : "text-red-400"}`}>
                    {promoMsg.text}
                  </p>
                )}
                <p className="text-[10px] font-sans text-brand-muted/50 mt-2">Try: KALAASHE10</p>
              </div>
            </div>
          </div>

          {/* Trust Signals */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-16">
            {TRUST.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-4 p-6 border border-brand-border">
                <div className="w-10 h-10 border border-brand-border flex items-center justify-center shrink-0 text-brand-gold">
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-sans text-[12px] font-medium text-brand-white tracking-wide">{label}</p>
                  <p className="font-sans text-[11px] text-brand-muted mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* You Might Also Like */}
      {featured.length > 0 && (
        <section className="bg-brand-surface py-20 md:py-28">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="section-label mb-3">While you&apos;re here</p>
                <h2 className="font-serif text-display-md text-brand-white font-semibold leading-tight">
                  You Might
                  <br />
                  <em className="font-light text-brand-white/50">Also Like</em>
                </h2>
              </div>
              <Link
                href="/shop"
                className="hidden md:inline-flex items-center gap-2 text-[11px] font-sans tracking-[0.2em] uppercase text-brand-muted hover:text-brand-gold transition-colors duration-300 group"
              >
                Shop All
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-5">
              {featured.map((product) => (
                <Link
                  key={product.id}
                  href={`/shop/${product.slug}`}
                  className="group block"
                >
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
                  <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-1">
                    {product.category}
                  </p>
                  <p className="font-serif text-base text-brand-white group-hover:text-brand-gold transition-colors duration-300 leading-snug">
                    {product.name}
                  </p>
                  <p className="font-sans text-sm text-brand-white/60 mt-1.5">
                    {formatPrice(product.price)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
