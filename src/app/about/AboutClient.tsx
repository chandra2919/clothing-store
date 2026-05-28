"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Award, Leaf, Heart, Zap } from "lucide-react";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";

const VALUES = [
  {
    number: "01",
    icon: Zap,
    title: "Intentional Design",
    body: "Every silhouette is considered. We design by subtraction — removing the unnecessary until only the essential remains. No trend-chasing. No noise.",
  },
  {
    number: "02",
    icon: Leaf,
    title: "Ethical Craft",
    body: "Fair-wage studios. Traceable supply chains. Materials that are premium because they're responsible, not because they're expensive. We know where every thread comes from.",
  },
  {
    number: "03",
    icon: Heart,
    title: "Built to Last",
    body: "We design against the trend cycle. Our pieces are seasonless — meant to be worn, re-worn, and eventually passed down. Ten years from now, it should still look right.",
  },
  {
    number: "04",
    icon: Award,
    title: "Radical Honesty",
    body: "We price fairly, describe accurately, and won't sell you something that doesn't earn its place in your wardrobe. No filler, no hype, no artificial scarcity.",
  },
];

const TIMELINE = [
  {
    year: "2021",
    title: "Founded in London",
    body: "Kalaashe was born in a 400 sq ft studio in East London. One founder, one question: why does expensive clothing so rarely feel it?",
  },
  {
    year: "2022",
    title: "First Collection Launched",
    body: "The Essentials line — 12 pieces. Sold out in 11 days. We knew something was real.",
  },
  {
    year: "2023",
    title: "B-Corp Certified",
    body: "After 18 months of supply chain auditing, we achieved B-Corp certification — one of the youngest fashion labels to do so.",
  },
  {
    year: "2024",
    title: "Global Expansion",
    body: "Opened shipping to 40+ countries. Launched the Outerwear Edit. Featured in Vogue, Hypebeast, Highsnobiety.",
  },
  {
    year: "2025",
    title: "SS25 — The Biggest Drop Yet",
    body: "31 pieces. Three editorials. One cohesive vision. Kalaashe at its most refined, most wearable, most itself.",
  },
];

const TEAM = [
  {
    name: "Aiden Kala",
    role: "Founder & Creative Director",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    quote: "I started Kalaashe because I was tired of choosing between quality and ethics. You shouldn't have to.",
  },
  {
    name: "Mira Ashworth",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    quote: "Good design is invisible. You should feel amazing — and not know exactly why.",
  },
  {
    name: "Dèsirèe Nwosu",
    role: "Head of Sustainability",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80",
    quote: "Every fibre has a story. Our job is to make sure it's one worth telling.",
  },
  {
    name: "James Takagi",
    role: "Head of Production",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=400&q=80",
    quote: "The details nobody notices are the ones everybody feels.",
  },
];

const STATS = [
  { value: "100%", label: "Ethical Supply Chain" },
  { value: "40+",  label: "Countries Served" },
  { value: "30",   label: "Days Return Window" },
  { value: "0",    label: "Compromises Made" },
];

const SUSTAINABILITY = [
  {
    stat: "Carbon Neutral",
    detail: "since 2023",
    desc: "All shipping is offset through verified reforestation programmes. Our studios run on renewable energy.",
  },
  {
    stat: "100% Traceable",
    detail: "materials",
    desc: "Every fibre we use can be traced to its source. We publish our full supply chain annually.",
  },
  {
    stat: "Fair Wage",
    detail: "certified studios",
    desc: "Every studio we partner with pays at least 1.5× the local living wage. Non-negotiable.",
  },
  {
    stat: "Zero Deadstock",
    detail: "policy",
    desc: "We produce to order and donate unsold inventory to textile rescue programmes. Nothing goes to landfill.",
  },
];

const PRESS = [
  { name: "Vogue",         quote: "The brand defining what quiet luxury means for a new generation.",   logo: "VOGUE" },
  { name: "Hypebeast",     quote: "Kalaashe is doing something genuinely different — and it shows.",   logo: "HYPEBEAST" },
  { name: "Highsnobiety",  quote: "A masterclass in restraint. Every piece earns its price.",           logo: "HIGHSNOBIETY" },
  { name: "The Guardian",  quote: "Fashion that doesn't cost the planet. Or your self-respect.",        logo: "THE GUARDIAN" },
  { name: "GQ",            quote: "The wardrobe reset you've been waiting for.",                         logo: "GQ" },
  { name: "Business of Fashion", quote: "One of the most compelling independent labels of the decade.", logo: "BOF" },
];

export default function AboutClient() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative bg-brand-black pt-28 md:pt-36 pb-0 overflow-hidden min-h-[90vh] flex flex-col justify-end border-b border-brand-border">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80"
            alt="Kalaashe Studio"
            fill
            className="object-cover opacity-20"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/60 to-brand-black/30" />
        </motion.div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 pb-20 md:pb-28">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.p variants={fadeInUp} className="section-label mb-6">Our Story</motion.p>
            <motion.h1
              variants={fadeInUp}
              className="font-serif text-display-xl text-brand-white font-semibold leading-[0.88] tracking-[-0.02em] mb-8 max-w-4xl"
            >
              Built on
              <br />
              <em className="font-light text-brand-white/40">Restraint.</em>
            </motion.h1>
            <motion.p variants={fadeInUp} className="font-sans text-[16px] text-brand-muted leading-relaxed max-w-lg mb-10">
              Kalaashe started with one question: why does clothing that looks expensive so rarely feel it?
              We spent two years answering it. What followed is a label built on craft, transparency, and refusal.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link href="/shop" className="btn-primary group">
                <span className="flex items-center gap-2.5">Shop the Collection <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" /></span>
              </Link>
              <a href="#story" className="btn-outline">Read Our Story</a>
            </motion.div>
          </motion.div>

          {/* Stat strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: EASE_LUXURY }}
            className="grid grid-cols-2 md:grid-cols-4 gap-px border border-brand-border bg-brand-border mt-20"
          >
            {STATS.map(({ value, label }) => (
              <div key={label} className="bg-brand-black/80 backdrop-blur-sm px-6 py-5 text-center">
                <p className="font-serif text-2xl md:text-3xl text-brand-gold font-semibold">{value}</p>
                <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mt-1">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ORIGIN STORY ─────────────────────────────────────── */}
      <section id="story" className="bg-brand-black py-24 md:py-36">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE}>
              <motion.p variants={fadeInUp} className="section-label mb-5">How It Started</motion.p>
              <motion.h2 variants={fadeInUp} className="font-serif text-display-md text-brand-white font-semibold leading-tight tracking-[-0.02em] mb-8">
                A frustration
                <br />
                <em className="font-light text-brand-white/50">turned into a label.</em>
              </motion.h2>
              <motion.div variants={staggerContainer} className="space-y-5">
                {[
                  "In 2021, Aiden Kala walked out of a high-end boutique with a £400 t-shirt that fell apart in three washes. That was the last straw.",
                  "Kalaashe was founded in response — a label where premium didn't just mean expensive. Where the fabric, the finish, the fit, and the ethics were all non-negotiable.",
                  "Two years of supply chain research, studio visits across Portugal, Japan, and Italy, and 47 fabric rejections later: the first Kalaashe collection launched.",
                  "It sold out in 11 days. Not because of marketing. Because people felt the difference the moment they held it.",
                ].map((para, i) => (
                  <motion.p key={i} variants={fadeInUp} className="font-sans text-[15px] text-brand-muted leading-[1.85]">
                    {para}
                  </motion.p>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.9, ease: EASE_LUXURY }}
              className="relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=80"
                  alt="Kalaashe atelier"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/40 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 glass p-5">
                  <p className="text-[10px] font-sans tracking-[0.25em] uppercase text-brand-gold mb-1.5">Our Studio</p>
                  <p className="font-serif text-base text-brand-white font-light leading-snug">
                    Every piece begins with a conversation between designer and maker.
                  </p>
                </div>
              </div>
              <div className="absolute -top-5 -left-5 w-32 h-32 border border-brand-gold/15" />
              <div className="absolute -bottom-5 -right-5 w-20 h-20 border border-brand-border" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TIMELINE ─────────────────────────────────────────── */}
      <section className="bg-brand-surface py-24 md:py-36 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} className="mb-16">
            <motion.p variants={fadeInUp} className="section-label mb-4">The Journey</motion.p>
            <motion.h2 variants={fadeInUp} className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]">
              From Frustration
              <br />
              <em className="font-light text-brand-white/50">to Movement.</em>
            </motion.h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px bg-brand-border" />

            <div className="space-y-0">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: EASE_LUXURY, delay: i * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 pb-16 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Year dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 w-14 h-14 md:-translate-x-1/2 bg-brand-surface border-2 border-brand-gold flex items-center justify-center z-10 shrink-0">
                    <span className="font-serif text-xs text-brand-gold font-semibold">{item.year.slice(2)}</span>
                  </div>

                  {/* Content */}
                  <div className={`pl-20 md:pl-0 md:w-[calc(50%-3rem)] ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                    <p className="section-label mb-2">{item.year}</p>
                    <h3 className="font-serif text-xl md:text-2xl text-brand-white font-semibold mb-3">{item.title}</h3>
                    <p className="font-sans text-sm text-brand-muted leading-relaxed">{item.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────────────── */}
      <section className="bg-brand-black py-24 md:py-36">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} className="mb-16">
            <motion.p variants={fadeInUp} className="section-label mb-4">What We Stand For</motion.p>
            <motion.h2 variants={fadeInUp} className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]">
              Our
              <br />
              <em className="font-light text-brand-white/50">Values</em>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px border border-brand-border bg-brand-border">
            {VALUES.map(({ number, icon: Icon, title, body }) => (
              <motion.div
                key={number}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-brand-black p-10 md:p-14 hover:bg-brand-surface transition-colors duration-400 group"
              >
                <div className="flex items-start gap-5 mb-6">
                  <p className="font-serif text-4xl text-brand-gold/20 font-semibold group-hover:text-brand-gold/50 transition-colors duration-500">
                    {number}
                  </p>
                  <div className="w-10 h-10 border border-brand-border flex items-center justify-center text-brand-gold shrink-0 group-hover:border-brand-gold transition-colors duration-300">
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                </div>
                <h3 className="font-serif text-2xl text-brand-white font-semibold mb-4">{title}</h3>
                <p className="font-sans text-[14px] text-brand-muted leading-[1.85]">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ─────────────────────────────────────────────── */}
      <section className="bg-brand-surface py-24 md:py-36">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} className="mb-16">
            <motion.p variants={fadeInUp} className="section-label mb-4">The Makers</motion.p>
            <motion.h2 variants={fadeInUp} className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em]">
              The People
              <br />
              <em className="font-light text-brand-white/50">Behind the Label</em>
            </motion.h2>
            <motion.p variants={fadeInUp} className="font-sans text-[15px] text-brand-muted leading-relaxed mt-6 max-w-lg">
              A small, opinionated team of designers, makers, and thinkers. We disagree constantly. We agree on what matters.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: EASE_LUXURY, delay: i * 0.1 }}
                className="group"
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-5 bg-brand-card">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-0 sm:translate-y-full sm:group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <p className="font-serif text-sm text-brand-white/90 italic leading-relaxed">
                      &ldquo;{member.quote}&rdquo;
                    </p>
                  </div>
                </div>
                <p className="font-serif text-lg text-brand-white">{member.name}</p>
                <p className="text-[11px] font-sans tracking-[0.15em] uppercase text-brand-gold mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUSTAINABILITY ────────────────────────────────────── */}
      <section className="bg-brand-black py-24 md:py-36 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.9, ease: EASE_LUXURY }}
              className="relative"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&w=700&q=80"
                  alt="Sustainable manufacturing"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-black/30 to-transparent" />
              </div>
              <div className="hidden md:block absolute -top-6 -right-6 w-48 h-48 border border-brand-gold/10" />
            </motion.div>

            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE}>
              <motion.p variants={fadeInUp} className="section-label mb-5">Our Commitment</motion.p>
              <motion.h2 variants={fadeInUp} className="font-serif text-display-md text-brand-white font-semibold leading-tight tracking-[-0.02em] mb-10">
                Fashion that
                <br />
                <em className="font-light text-brand-white/50">earns its keep.</em>
              </motion.h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {SUSTAINABILITY.map((item, i) => (
                  <motion.div
                    key={item.stat}
                    variants={fadeInUp}
                    className="p-6 border border-brand-border hover:border-brand-gold/30 transition-all duration-300 group"
                  >
                    <p className="font-serif text-xl text-brand-gold font-semibold">{item.stat}</p>
                    <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-3">{item.detail}</p>
                    <p className="font-sans text-[13px] text-brand-muted leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PRESS ────────────────────────────────────────────── */}
      <section className="bg-brand-surface py-20 md:py-28 border-y border-brand-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} className="text-center mb-14">
            <motion.p variants={fadeInUp} className="section-label mb-4">As Seen In</motion.p>
            <motion.h2 variants={fadeInUp} className="font-serif text-display-md text-brand-white font-semibold">
              The World
              <em className="font-light text-brand-white/50"> Noticed</em>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRESS.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE_LUXURY, delay: i * 0.07 }}
                className="p-8 border border-brand-border hover:border-brand-gold/30 transition-all duration-400 group bg-brand-black"
              >
                <p className="font-serif text-[10px] font-semibold tracking-[0.35em] uppercase text-brand-gold mb-6 group-hover:text-brand-gold-light transition-colors">
                  {item.logo}
                </p>
                <p className="font-serif text-lg text-brand-white/80 leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mt-5">— {item.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="bg-brand-black py-24 md:py-36 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-brand-gold/3 blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <p className="section-label mb-6">Ready to Start?</p>
          <h2 className="font-serif text-display-md text-brand-white font-semibold leading-tight mb-5">
            Wear the difference.
          </h2>
          <p className="font-sans text-[15px] text-brand-muted leading-relaxed mb-12 max-w-md mx-auto">
            Every piece is in stock. Every order ships within 48 hours.
            Every return is hassle-free. No risk — just great clothes.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/shop" className="btn-primary group">
              <span className="flex items-center gap-2.5">
                Shop the Collection
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
            <Link href="/contact" className="btn-outline">
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
