"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { EASE_LUXURY } from "@/lib/animations";
import { newArrivals } from "@/data";
import { formatPrice } from "@/lib/utils";

const STAGGER    = 0.12;
const DELAY_BASE = 0.3;

/* ────────────────────────────────────────────────────────────────
   3-D Floating Product Card — responds to individual hover
   ──────────────────────────────────────────────────────────────── */
function FloatingProductCard({
  product,
  side,
  delay,
  floatOffset = 0,
}: {
  product: (typeof newArrivals)[0];
  side: "left" | "right";
  delay: number;
  floatOffset?: number;
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rxs = useSpring(my, { stiffness: 200, damping: 20 });
  const rys = useSpring(mx, { stiffness: 200, damping: 20 });
  const rotX = useTransform(rxs, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotY = useTransform(rys, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const handleLeave = () => { mx.set(0); my.set(0); };

  return (
    <Link href={`/shop/${product.slug}`} data-cursor="hover">
      <motion.div
        initial={{ opacity: 0, x: side === "left" ? -50 : 50, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay, duration: 1.1, ease: EASE_LUXURY }}
        className="shrink-0 cursor-pointer"
      >
        <motion.div
          animate={{ y: [floatOffset, floatOffset - 12, floatOffset] }}
          transition={{ duration: 5 + floatOffset * 0.3, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", perspective: "800px" }}
            className="w-[145px] sm:w-[165px]"
          >
            {/* Card shadow for depth */}
            <div
              className="rounded-sm overflow-hidden"
              style={{ boxShadow: "0 25px 60px rgba(0,0,0,0.7), 0 6px 20px rgba(196,163,90,0.12)" }}
            >
              <div className="relative aspect-[3/4] bg-brand-surface overflow-hidden">
                {product.image ? (
                  <Image src={product.image} alt={product.name} fill className="object-cover" sizes="165px" />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient}`} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {/* 3D shine overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-transparent" />
                {/* Gold corner */}
                <div className="absolute top-0 right-0 w-10 h-10 border-r border-t border-brand-gold/30" />
              </div>
              <div className="p-3 bg-[rgba(14,14,12,0.92)] border-t border-white/5 backdrop-blur-sm">
                <p className="text-[9px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-0.5">
                  {product.category}
                </p>
                <p className="text-[12px] font-serif text-brand-white leading-snug truncate">
                  {product.name}
                </p>
                <p className="text-[11px] font-sans text-brand-gold mt-1">
                  {formatPrice(product.price)}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </Link>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY        = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentY   = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bgOpacity  = useTransform(scrollYProgress, [0, 0.8], [0.55, 0.12]);

  return (
    <section ref={heroRef} className="relative min-h-screen flex flex-col overflow-hidden bg-brand-black">

      {/* ── Parallax Background Image ─────────────────────────── */}
      <motion.div style={{ y: bgY, opacity: bgOpacity }} className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1400&q=80"
          alt="Kalaashe SS25 Hero"
          fill
          className="object-cover object-top"
          sizes="100vw"
          priority
        />
      </motion.div>

      {/* ── Gradient Glows ────────────────────────────────────── */}
      <div className="absolute inset-0 z-[1]">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-black/88 via-brand-black/65 to-brand-black/50" />
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-brand-gold/[0.04] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-stone-700/10 rounded-full blur-[100px] pointer-events-none" />
        {/* Extra center glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-brand-gold/[0.02] rounded-full blur-[200px] pointer-events-none" />
      </div>

      {/* ── Content ───────────────────────────────────────────── */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 flex-1 flex flex-col justify-center max-w-[1400px] mx-auto w-full px-6 md:px-10 lg:px-16 pt-28 pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-12 items-center min-h-[calc(100vh-7rem)]">

          {/* Left: Typography */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: DELAY_BASE, duration: 0.8, ease: EASE_LUXURY }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="w-8 h-px bg-brand-gold" />
              <span className="section-label">SS 2025 Collection</span>
            </motion.div>

            <div className="mb-2">
              {["The Art of", "Wearing", "Nothing", "Ordinary"].map((line, i) => (
                <div key={line} className="overflow-hidden">
                  <motion.h1
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: DELAY_BASE + i * STAGGER, duration: 0.9, ease: EASE_LUXURY }}
                    className={`font-serif leading-none tracking-[-0.02em] block ${
                      i === 0
                        ? "text-[clamp(2.5rem,6vw,5rem)] text-brand-white/55 font-light italic"
                        : i === 3
                        ? "text-[clamp(3rem,8vw,7rem)] text-brand-gold font-semibold"
                        : "text-[clamp(3rem,8vw,7rem)] text-brand-white font-semibold"
                    }`}
                  >
                    {line}
                  </motion.h1>
                </div>
              ))}
            </div>

            <motion.div
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: DELAY_BASE + 0.6, duration: 0.8, ease: EASE_LUXURY }}
              className="w-16 h-px bg-brand-border my-8"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: DELAY_BASE + 0.75, duration: 0.8, ease: EASE_LUXURY }}
              className="font-sans text-sm text-brand-muted leading-relaxed max-w-xs mb-10"
            >
              An independent label built on considered craft,
              elevated silhouettes, and the quiet power of restraint.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: DELAY_BASE + 0.9, duration: 0.8, ease: EASE_LUXURY }}
              className="flex flex-wrap gap-4 items-center"
            >
              <Link href="/shop" className="btn-primary group">
                <span className="flex items-center gap-2.5">
                  Shop Collection
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Link>
              <Link href="/lookbook" className="btn-outline">
                <span>Explore Lookbook</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: DELAY_BASE + 1.1, duration: 0.8 }}
              className="flex gap-8 mt-14 pt-8 border-t border-brand-border"
            >
              {[
                { value: "200+", label: "Pieces" },
                { value: "4.9★", label: "Rating" },
                { value: "50K+", label: "Customers" },
              ].map(stat => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl text-brand-white font-semibold">{stat.value}</p>
                  <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mt-0.5">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Center: 3D Hero Image with decorative frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: DELAY_BASE + 0.2, duration: 1.2, ease: EASE_LUXURY }}
            className="order-1 lg:order-2 relative mx-auto w-full max-w-[320px] md:max-w-[380px] lg:max-w-[400px]"
          >
            <Link href="/shop/ivory-structured-blazer" data-cursor="hover">
              <motion.div
                whileHover={{ scale: 1.02, rotateY: "3deg" }}
                transition={{ duration: 0.5, ease: EASE_LUXURY }}
                style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
              >
                <div
                  className="relative aspect-[2/3] overflow-hidden"
                  style={{ boxShadow: "0 40px 100px rgba(0,0,0,0.8), 0 10px 30px rgba(196,163,90,0.15)" }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80"
                    alt="Ivory Structured Blazer — SS 2025 Hero Piece"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 320px, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black/70 via-transparent to-transparent" />
                  {/* Shine overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 glass p-4">
                    <span className="text-[9px] font-sans tracking-[0.3em] uppercase text-brand-white/60">SS 2025 / Hero Piece</span>
                    <p className="font-serif text-lg text-brand-white mt-1">Ivory Structured Blazer</p>
                    <p className="text-brand-gold text-sm font-sans mt-1">$389</p>
                  </div>
                </div>
              </motion.div>
              {/* Decorative frame */}
              <div className="absolute -top-4 -right-4 w-28 h-28 border border-brand-gold/20 -z-10" />
              <div className="absolute -bottom-4 -left-4 w-20 h-20 border border-brand-gold/10 -z-10" />
              {/* Vertical accent line */}
              <div className="absolute top-4 -left-6 w-px h-24 bg-gradient-to-b from-transparent via-brand-gold/40 to-transparent" />
            </Link>

            {/* Floating "New Drop" badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-2 sm:-right-8 top-1/4 glass px-4 py-3 rounded-sm pointer-events-none"
              style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}
            >
              <p className="text-[9px] font-sans tracking-widest uppercase text-brand-gold">New Drop</p>
              <p className="text-sm font-serif text-brand-white mt-0.5">SS 2025</p>
            </motion.div>
          </motion.div>

          {/* Right: 3D Floating Product Cards */}
          <div className="hidden lg:flex flex-col gap-5 justify-center order-3">
            <FloatingProductCard product={newArrivals[1]} side="right" delay={DELAY_BASE + 0.8} floatOffset={0} />
            <FloatingProductCard product={newArrivals[5]} side="right" delay={DELAY_BASE + 1.0} floatOffset={4} />
            <FloatingProductCard product={newArrivals[8] ?? newArrivals[2]} side="right" delay={DELAY_BASE + 1.2} floatOffset={2} />
          </div>
        </div>
      </motion.div>

      {/* ── Bottom Stats Strip ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8, ease: EASE_LUXURY }}
        className="relative z-10 border-t border-brand-border/40"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-brand-border/40">
            {[
              { label: "Free Shipping",    sub: "On orders over $200" },
              { label: "Ethical Made",     sub: "Fair-wage studios" },
              { label: "30-Day Returns",   sub: "Hassle-free" },
              { label: "B-Corp Certified", sub: "Since 2023" },
            ].map(({ label, sub }) => (
              <div key={label} className="py-4 px-6 text-center">
                <p className="text-[11px] font-sans font-medium text-brand-white/80 tracking-wide">{label}</p>
                <p className="text-[10px] font-sans text-brand-muted mt-0.5">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex flex-col items-center gap-2 pb-6 pt-2">
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="w-4 h-4 text-brand-muted" strokeWidth={1} />
        </motion.div>
        <span className="text-[10px] font-sans tracking-[0.25em] uppercase text-brand-muted/60">Scroll</span>
      </div>
    </section>
  );
}
