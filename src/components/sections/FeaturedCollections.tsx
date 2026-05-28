"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { collections } from "@/data";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";
import { cn } from "@/lib/utils";
import TiltCard from "@/components/ui/TiltCard";

const COL_META = ["The Foundation", "The Statement", "The Season", "The Edit", "The Night", "The Vault"];

export default function FeaturedCollections() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia("(hover: none)").matches);
  }, []);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const featured = collections.slice(0, 3);
  const secondary = collections.slice(3);

  return (
    <section ref={sectionRef} id="collections" className="bg-brand-black py-28 md:py-40 overflow-hidden relative">
      {/* Parallax background glow */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-gold/3 rounded-full blur-[150px]" />
      </motion.div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20"
        >
          <div>
            <motion.p variants={fadeInUp} className="section-label mb-4">Curated for you</motion.p>
            <motion.h2
              variants={fadeInUp}
              className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]"
            >
              Featured
              <br />
              <em className="font-light text-brand-white/50">Collections</em>
            </motion.h2>
          </div>
          <motion.div variants={fadeInUp}>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-[11px] font-sans tracking-[0.2em] uppercase text-brand-muted hover:text-brand-gold transition-colors duration-300 group"
            >
              View All Collections
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Primary 3 — large cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-5"
        >
          {featured.map((col, i) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: EASE_LUXURY, delay: i * 0.1 }}
            >
              <TiltCard intensity={6}>
              <Link
                href={`/collections/${col.slug}`}
                className="group relative overflow-hidden block"
                style={{ aspectRatio: "3/4" }}
                onMouseEnter={() => setHovered(col.id)}
                onMouseLeave={() => setHovered(null)}
                data-cursor="hover"
              >
                {/* Background image */}
                <div className={cn(
                  "absolute inset-0 transition-transform duration-700 ease-out",
                  hovered === col.id && "scale-[1.08]"
                )}>
                  {col.image ? (
                    <Image src={col.image} alt={col.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br ${col.gradient}`} />
                  )}
                </div>

                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition-opacity duration-500"
                  style={{ opacity: hovered === col.id ? 1 : 0.72 }}
                />

                {/* Top badge */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                  <span className="glass text-[9px] font-sans tracking-[0.3em] uppercase text-brand-white/70 px-3 py-1.5">
                    {col.itemCount} pieces
                  </span>
                  <motion.div
                    animate={{ opacity: (isTouch || hovered === col.id) ? 1 : 0, scale: (isTouch || hovered === col.id) ? 1 : 0.8 }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 rounded-full border border-brand-white/30 flex items-center justify-center backdrop-blur-sm"
                  >
                    <ArrowRight className="w-3 h-3 text-brand-white" />
                  </motion.div>
                </div>

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-16 h-16 border-r border-t border-brand-gold/20 pointer-events-none" />

                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <motion.p
                    animate={{ y: hovered === col.id ? -4 : 0 }}
                    transition={{ duration: 0.4, ease: EASE_LUXURY }}
                    className="text-[10px] font-sans tracking-[0.25em] uppercase text-brand-gold mb-2"
                  >
                    {COL_META[i]}
                  </motion.p>
                  <motion.h3
                    animate={{ y: hovered === col.id ? -4 : 0 }}
                    transition={{ duration: 0.4, ease: EASE_LUXURY, delay: 0.03 }}
                    className="font-serif text-2xl md:text-3xl font-semibold text-brand-white leading-tight mb-2"
                  >
                    {col.name}
                  </motion.h3>
                  <motion.p
                    animate={{ opacity: (isTouch || hovered === col.id) ? 1 : 0, y: (isTouch || hovered === col.id) ? 0 : 12 }}
                    transition={{ duration: 0.4, ease: EASE_LUXURY }}
                    className="text-sm font-sans text-brand-white/70 leading-relaxed mb-4"
                  >
                    {col.description}
                  </motion.p>
                  <motion.div
                    animate={{ opacity: (isTouch || hovered === col.id) ? 1 : 0, y: (isTouch || hovered === col.id) ? 0 : 10 }}
                    transition={{ duration: 0.4, ease: EASE_LUXURY, delay: 0.06 }}
                  >
                    <span className="inline-flex items-center gap-2 text-[11px] font-sans tracking-[0.2em] uppercase text-brand-gold border-b border-brand-gold/40 pb-0.5">
                      Explore Collection <ArrowRight className="w-3 h-3" />
                    </span>
                  </motion.div>
                </div>
              </Link>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Secondary 3 — horizontal banner cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {secondary.map((col, i) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: EASE_LUXURY, delay: i * 0.1 }}
            >
              <Link
                href={`/collections/${col.slug}`}
                className="group relative overflow-hidden flex items-center border border-brand-border hover:border-brand-gold/40 transition-all duration-500 h-32"
                onMouseEnter={() => setHovered(col.id + 100)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="relative w-32 h-full shrink-0 overflow-hidden">
                  {col.image ? (
                    <Image
                      src={col.image}
                      alt={col.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="128px"
                    />
                  ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br ${col.gradient}`} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-surface/40" />
                </div>
                <div className="flex-1 px-6 bg-brand-surface group-hover:bg-brand-card transition-colors duration-300 h-full flex flex-col justify-center">
                  <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-gold mb-1">{COL_META[i + 3]}</p>
                  <p className="font-serif text-lg text-brand-white font-semibold leading-snug mb-1">{col.name}</p>
                  <p className="text-[10px] font-sans text-brand-muted">{col.itemCount} pieces</p>
                </div>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight className="w-4 h-4 text-brand-gold" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex justify-center mt-14"
        >
          <Link href="/collections" className="btn-outline group">
            <span className="flex items-center gap-2.5">
              Browse All 6 Collections
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
