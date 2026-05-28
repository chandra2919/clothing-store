"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, ArrowRight, X } from "lucide-react";
import { galleryItems } from "@/data";
import { staggerContainer, fadeInUp, scaleIn, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";
import { cn } from "@/lib/utils";

const SPAN_CLASSES = {
  tall:   "row-span-2",
  wide:   "col-span-2",
  normal: "",
};

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const active = lightbox !== null ? galleryItems.find(g => g.id === lightbox) : null;

  return (
    <section className="bg-brand-black py-28 md:py-40 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">

        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20"
        >
          <div>
            <motion.p variants={fadeInUp} className="section-label mb-4">
              @kalaashe
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]"
            >
              The
              <br />
              <em className="font-light text-brand-white/50">Lookbook</em>
            </motion.h2>
          </div>

          <motion.a
            variants={fadeInUp}
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-[11px] font-sans tracking-[0.2em] uppercase text-brand-muted hover:text-brand-white transition-colors duration-300 group self-start md:self-auto"
          >
            <Instagram className="w-4 h-4" strokeWidth={1.5} />
            Follow on Instagram
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.a>
        </motion.div>

        {/* Masonry-Style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[220px] md:auto-rows-[260px] gap-3 md:gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06 }}
              className={cn(
                "relative overflow-hidden group cursor-pointer",
                item.span ? SPAN_CLASSES[item.span] : ""
              )}
              onClick={() => setLightbox(item.id)}
              data-cursor="hover"
            >
              {/* Background */}
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.08]">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.caption ?? "Kalaashe editorial"}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover"
                  />
                ) : (
                  <div className={cn("absolute inset-0 bg-gradient-to-br", item.gradient)} />
                )}
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex flex-col items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <Instagram className="w-5 h-5 text-white mx-auto mb-2" strokeWidth={1.5} />
                  <p className="text-[10px] font-sans tracking-widest uppercase text-white/80">
                    View
                  </p>
                </motion.div>
              </div>

              {/* Caption */}
              {item.caption && (
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-white/70">
                    {item.caption}
                  </p>
                </div>
              )}

              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="glass w-7 h-7 rounded-full flex items-center justify-center">
                  <Instagram className="w-3 h-3 text-white" strokeWidth={1.5} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex justify-center mt-14"
        >
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-3"
          >
            <Instagram className="w-4 h-4" strokeWidth={1.5} />
            <span>Follow @kalaashe</span>
          </a>
        </motion.div>
      </div>

      {/* ── Lightbox ───────────────────────────────────────────── */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[900] bg-black/95 backdrop-blur-lg flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 p-3 text-white/60 hover:text-white transition-colors"
              aria-label="Close"
              onClick={() => setLightbox(null)}
            >
              <X className="w-6 h-6" strokeWidth={1.5} />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE_LUXURY }}
              className="max-w-lg w-full max-h-[80vh] relative"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative w-full aspect-square overflow-hidden">
                {active.image ? (
                  <Image
                    src={active.image}
                    alt={active.caption ?? "Kalaashe editorial"}
                    fill
                    className="object-cover"
                    sizes="512px"
                  />
                ) : (
                  <div className={cn("absolute inset-0 bg-gradient-to-br", active.gradient)} />
                )}
              </div>
              {active.caption && (
                <p className="text-center text-[11px] font-sans tracking-widest uppercase text-brand-muted mt-4">
                  {active.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
