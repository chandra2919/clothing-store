"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Play, X } from "lucide-react";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";
import Breadcrumb from "@/components/ui/Breadcrumb";

const EDITORIALS = [
  {
    title: "Quiet Luxury",
    issue: "Vol. 01",
    season: "SS 2025",
    location: "Tokyo, Japan",
    description: "Shot on location in the Yanaka district of Tokyo. The Essentials line in its natural habitat — a world that moves slowly, dresses with intention.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    gradient: "from-zinc-800 via-zinc-900 to-black",
    pieces: ["Onyx Relaxed Tee", "Wide-Leg Tailored Pant", "Matte Canvas Tote"],
  },
  {
    title: "The Outerwear Edit",
    issue: "Vol. 02",
    season: "SS 2025",
    location: "East London, UK",
    description: "Structure meets movement. The outerwear collection against the brutalist architecture of East London. Every coat a conversation.",
    image: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=900&q=80",
    gradient: "from-stone-700 via-stone-800 to-stone-950",
    pieces: ["Tailored Wool Coat", "Oversized Leather Jacket", "Shadow Cargo Trouser"],
  },
  {
    title: "After Dark",
    issue: "Vol. 03",
    season: "SS 2025",
    location: "Paris, France",
    description: "The night series. Shot at 2am in the Marais. Everything black, everything intentional. The SS25 evening edit — for occasions that deserve clothes that match their weight.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    gradient: "from-slate-900 via-zinc-900 to-black",
    pieces: ["Column Maxi Dress", "Noir Slip Dress", "Silk Midi Dress"],
  },
  {
    title: "The Silk Season",
    issue: "Vol. 04",
    season: "SS 2025",
    location: "Amalfi Coast, Italy",
    description: "Warmth and water. The silk and linen pieces of SS25 photographed on the Amalfi Coast at golden hour. Effortless, essential.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    gradient: "from-amber-800 via-stone-800 to-stone-950",
    pieces: ["Silk Midi Dress", "Wrap Midi Dress", "Linen Wide Trouser"],
  },
  {
    title: "Studio Sessions",
    issue: "Vol. 05",
    season: "SS 2025",
    location: "New York, USA",
    description: "Behind the scenes. Inside the Kalaashe New York studio during the final fittings. Unedited, unfiltered — the clothes at work.",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=80",
    gradient: "from-neutral-800 via-neutral-900 to-neutral-950",
    pieces: ["Ivory Structured Blazer", "Merino Turtleneck", "Cashmere Ribbed Top"],
  },
];

const STYLE_NOTES = [
  {
    title: "The Monochrome Stack",
    desc: "Tone-on-tone dressing is not about matching — it's about layering textures. Pair the Onyx Tee with the Shadow Cargo in a similar depth. Add the Wool Coat. The result: depth without contrast.",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=600&q=80",
    tag: "Styling Note",
  },
  {
    title: "Dress Up or Down",
    desc: "The Silk Midi Dress needs no justification. Wear it with trainers and a tote for the market. Wear it with nothing but itself to dinner. The dress does the work.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",
    tag: "Styling Note",
  },
  {
    title: "The Third Layer",
    desc: "Every outfit benefits from a third piece. The Tailored Wool Coat transforms any two-piece into a look. The Oversized Leather Jacket makes a slip dress feel intentional.",
    image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=600&q=80",
    tag: "Styling Note",
  },
];

const BEHIND_SCENES = [
  {
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=500&q=80",
    caption: "Final fittings — Tokyo studio",
  },
  {
    image: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=500&q=80",
    caption: "Fabric selection — Milan",
  },
  {
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=80",
    caption: "On set — Vol. 01",
  },
  {
    image: "https://images.unsplash.com/photo-1463100099107-aa0980c362e6?auto=format&fit=crop&w=500&q=80",
    caption: "The outerwear session — London",
  },
  {
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=500&q=80",
    caption: "Casting — New York",
  },
  {
    image: "https://images.unsplash.com/photo-1520975661595-6453be3f7070?auto=format&fit=crop&w=500&q=80",
    caption: "After Dark — Paris, 2am",
  },
];

export default function LookbookClient() {
  const [activeVol, setActiveVol] = useState<number | null>(null);

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="bg-brand-black pt-28 md:pt-36 border-b border-brand-border overflow-hidden relative min-h-[70vh] flex flex-col justify-end">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80"
            alt="Kalaashe SS25 Lookbook"
            fill
            className="object-cover opacity-25"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-brand-black/20" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 pb-16 md:pb-24">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.p variants={fadeInUp} className="section-label mb-5">SS 2025</motion.p>
            <motion.h1 variants={fadeInUp} className="font-serif text-display-xl text-brand-white font-semibold leading-[0.88] tracking-[-0.02em] mb-6">
              The
              <br />
              <em className="font-light text-brand-white/45">Lookbook</em>
            </motion.h1>
            <motion.p variants={fadeInUp} className="font-sans text-[15px] text-brand-muted leading-relaxed max-w-md mb-10">
              Five editorials. Five cities. One vision: that what you wear should
              be as carefully considered as where you go.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
              {EDITORIALS.map((ed, i) => (
                <button
                  key={ed.issue}
                  onClick={() => setActiveVol(i)}
                  className="px-4 py-2 border border-brand-border text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
                >
                  {ed.issue}
                </button>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Breadcrumb ─────────────────────────────────────────── */}
      <div className="bg-brand-black py-6">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Lookbook" }]} />
        </div>
      </div>

      {/* ── Editorial Features ─────────────────────────────────── */}
      <section className="bg-brand-black pb-20 md:pb-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="space-y-5">
            {EDITORIALS.map((ed, i) => (
              <motion.div
                key={ed.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: EASE_LUXURY }}
                className="group relative overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-brand-border hover:border-brand-gold/30 transition-all duration-500"
              >
                {/* Image area */}
                <div className={`relative aspect-[4/3] md:aspect-auto md:min-h-[420px] overflow-hidden ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <Image
                    src={ed.image}
                    alt={ed.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-1000"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-6 left-6">
                    <span className="glass text-[9px] font-sans tracking-[0.3em] uppercase text-brand-white/70 px-3 py-1.5">
                      {ed.issue} — {ed.location}
                    </span>
                  </div>
                  {/* Play button overlay — always visible on mobile, hover-only on md+ */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-16 h-16 border border-brand-white/30 rounded-full flex items-center justify-center backdrop-blur-sm bg-black/20">
                      <Play className="w-5 h-5 text-brand-white ml-1" fill="currentColor" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`flex flex-col justify-between p-10 md:p-16 bg-brand-surface group-hover:bg-brand-card transition-colors duration-300 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <div>
                    <p className="section-label mb-5">{ed.issue} — {ed.season}</p>
                    <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-brand-white font-semibold leading-tight tracking-[-0.02em] mb-5">
                      {ed.title}
                    </h2>
                    <p className="font-sans text-sm text-brand-muted leading-relaxed mb-8 max-w-sm">
                      {ed.description}
                    </p>
                  </div>

                  <div>
                    {/* Pieces */}
                    <div className="mb-8">
                      <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-3">Featured Pieces</p>
                      <div className="flex flex-wrap gap-2">
                        {ed.pieces.map(piece => (
                          <span key={piece} className="px-3 py-1.5 border border-brand-border text-[10px] font-sans text-brand-muted tracking-wider">
                            {piece}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link
                      href="/shop"
                      className="inline-flex items-center gap-2 text-[11px] font-sans tracking-[0.2em] uppercase text-brand-gold group/link hover:gap-3 transition-all duration-300"
                    >
                      Shop the Edit
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STYLING NOTES ──────────────────────────────────────── */}
      <section className="bg-brand-surface py-24 md:py-32 border-y border-brand-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} className="mb-16">
            <motion.p variants={fadeInUp} className="section-label mb-4">From the Studio</motion.p>
            <motion.h2 variants={fadeInUp} className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]">
              Styling
              <br />
              <em className="font-light text-brand-white/50">Notes</em>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STYLE_NOTES.map((note, i) => (
              <motion.div
                key={note.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: EASE_LUXURY, delay: i * 0.1 }}
                className="group"
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-brand-card">
                  <Image
                    src={note.image}
                    alt={note.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 bg-brand-gold text-brand-black text-[9px] font-sans font-medium tracking-widest uppercase">
                      {note.tag}
                    </span>
                  </div>
                </div>
                <h3 className="font-serif text-xl text-brand-white font-semibold mb-3">{note.title}</h3>
                <p className="font-sans text-[13px] text-brand-muted leading-relaxed">{note.desc}</p>
                <Link href="/shop" className="inline-flex items-center gap-2 mt-5 text-[11px] font-sans tracking-widest uppercase text-brand-gold hover:gap-3 transition-all duration-300">
                  Shop These Pieces <ArrowRight className="w-3 h-3" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEHIND THE SCENES ──────────────────────────────────── */}
      <section className="bg-brand-black py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} className="mb-12">
            <motion.p variants={fadeInUp} className="section-label mb-4">Behind the Camera</motion.p>
            <motion.h2 variants={fadeInUp} className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]">
              The Making
              <br />
              <em className="font-light text-brand-white/50">of SS25</em>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {BEHIND_SCENES.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease: EASE_LUXURY, delay: i * 0.07 }}
                className={`relative overflow-hidden group ${i === 0 ? "row-span-2" : ""}`}
              >
                <div className={`relative overflow-hidden ${i === 0 ? "aspect-[3/5]" : "aspect-square"}`}>
                  <Image
                    src={item.image}
                    alt={item.caption}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <p className="text-[11px] font-sans text-brand-white/80 tracking-wide">{item.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link href="/shop" className="btn-primary group inline-flex">
              <span className="flex items-center gap-2.5">
                Shop the SS25 Collection
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
