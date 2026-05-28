"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  CheckCircle, Instagram, Youtube, Twitter, Mail, Clock, MapPin,
  Package, RotateCcw, Users, Newspaper, ArrowRight, ChevronDown,
} from "lucide-react";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";

const TOPICS = [
  "General Inquiry",
  "Order Support",
  "Returns & Exchanges",
  "Press & Media",
  "Wholesale",
  "Sustainability",
  "Careers",
  "Other",
];

const FAQ = [
  {
    q: "How long does shipping take?",
    a: "Standard shipping: 3–5 business days in the UK/EU, 5–8 internationally. Express: 1–2 business days. All orders are tracked and insured.",
  },
  {
    q: "What is your return policy?",
    a: "30 days from delivery, unworn, tags attached. We cover return shipping on damaged or incorrect items. For all other returns, a prepaid label is £5 and deducted from your refund.",
  },
  {
    q: "Do you offer size exchanges?",
    a: "Yes — free of charge on your first exchange per order. Email us with your order number and desired size within 30 days of delivery.",
  },
  {
    q: "Are your products ethically made?",
    a: "All of them. We partner exclusively with fair-wage studios in Portugal, Japan, and Italy, and use fully traceable material supply chains. We publish our supply chain report annually.",
  },
  {
    q: "Do you offer wholesale or trade pricing?",
    a: "Yes, for approved retailers. Minimum opening order applies. Contact us via the wholesale topic below and include your store details.",
  },
  {
    q: "Can I change or cancel my order?",
    a: "Orders can be modified or cancelled within 2 hours of placement. After that, we begin processing immediately — contact us and we'll do our best.",
  },
  {
    q: "Do you restock sold-out items?",
    a: "Sometimes. Sign up to the newsletter and you'll be the first to know about restocks and waitlists. For specific items, email us.",
  },
  {
    q: "Where are your clothes made?",
    a: "All production happens in certified studios in Portugal (knitwear), Japan (denim and technical fabrics), and Italy (outerwear). Never outsourced, always audited.",
  },
];

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@kalaashe.com",
    sub: "Response within 24 hours",
    color: "text-brand-gold",
  },
  {
    icon: Instagram,
    label: "Instagram DM",
    value: "@kalaashe",
    sub: "Quick questions welcome",
    color: "text-brand-muted",
  },
  {
    icon: Clock,
    label: "Support Hours",
    value: "Mon – Fri, 9am – 6pm",
    sub: "GMT timezone",
    color: "text-brand-muted",
  },
  {
    icon: MapPin,
    label: "Head Office",
    value: "London, United Kingdom",
    sub: "Not open for walk-ins",
    color: "text-brand-muted",
  },
];

const DEPARTMENTS = [
  { icon: Package,    title: "Order Support",    email: "orders@kalaashe.com",    desc: "Tracking, changes, missing items, delivery issues." },
  { icon: RotateCcw,  title: "Returns",          email: "returns@kalaashe.com",   desc: "Exchanges, refunds, and repair requests." },
  { icon: Newspaper,  title: "Press & Media",    email: "press@kalaashe.com",     desc: "Editorial, lookbooks, brand partnerships." },
  { icon: Users,      title: "Wholesale",        email: "wholesale@kalaashe.com", desc: "Trade accounts, stockist applications." },
];

function AccordionFAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-brand-border">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full text-left py-5 flex items-start justify-between gap-4 group"
      >
        <span className="font-sans text-[13px] text-brand-white/80 group-hover:text-brand-white transition-colors leading-relaxed">
          {q}
        </span>
        <ChevronDown className={`w-4 h-4 text-brand-gold shrink-0 mt-0.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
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
            <p className="text-[13px] font-sans text-brand-muted leading-relaxed pb-5 pr-8">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [topic,     setTopic]     = useState(TOPICS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1400);
  };

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="bg-brand-black pt-28 md:pt-36 pb-16 md:pb-20 border-b border-brand-border relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[300px] bg-brand-gold/3 blur-[100px] pointer-events-none" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.p variants={fadeInUp} className="section-label mb-5">Get in Touch</motion.p>
            <motion.h1 variants={fadeInUp} className="font-serif text-display-xl text-brand-white font-semibold leading-[0.88] tracking-[-0.02em] mb-6">
              Contact
              <br />
              <em className="font-light text-brand-white/45">Us</em>
            </motion.h1>
            <motion.p variants={fadeInUp} className="font-sans text-[15px] text-brand-muted leading-relaxed max-w-md">
              Questions, press, wholesale, or just to say hello. We read everything
              and reply to every message personally — usually within 24 hours.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── CHANNELS ──────────────────────────────────────────── */}
      <section className="bg-brand-surface border-b border-brand-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTACT_CHANNELS.map(({ icon: Icon, label, value, sub, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_LUXURY, delay: i * 0.08 }}
                className="p-6 border border-brand-border hover:border-brand-gold/30 transition-all duration-300 group bg-brand-black"
              >
                <div className="w-10 h-10 border border-brand-border group-hover:border-brand-gold flex items-center justify-center mb-4 text-brand-gold transition-all duration-300">
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-1">{label}</p>
                <p className="font-serif text-lg text-brand-white">{value}</p>
                <p className="text-[11px] font-sans text-brand-muted/70 mt-0.5">{sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN CONTACT SECTION ──────────────────────────────── */}
      <section className="bg-brand-black py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-16 lg:gap-20">

            {/* Left column */}
            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} className="space-y-16">

              {/* Department contacts */}
              <div>
                <motion.h2 variants={fadeInUp} className="font-serif text-display-md text-brand-white font-semibold leading-tight mb-10">
                  How to
                  <br />
                  <em className="font-light text-brand-white/50">Reach Us</em>
                </motion.h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {DEPARTMENTS.map(({ icon: Icon, title, email, desc }, i) => (
                    <motion.div
                      key={title}
                      variants={fadeInUp}
                      className="p-6 border border-brand-border hover:border-brand-gold/30 transition-all duration-300 group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-9 h-9 border border-brand-border flex items-center justify-center shrink-0 group-hover:border-brand-gold group-hover:text-brand-gold transition-all duration-300">
                          <Icon className="w-4 h-4" strokeWidth={1.5} />
                        </div>
                        <div>
                          <p className="font-sans text-[12px] font-medium text-brand-white mb-1 tracking-wide">{title}</p>
                          <p className="text-[11px] font-sans text-brand-gold mb-2">{email}</p>
                          <p className="text-[11px] font-sans text-brand-muted leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Social */}
              <motion.div variants={fadeInUp}>
                <p className="section-label mb-5">Follow Along</p>
                <div className="flex gap-3 mb-6">
                  {[
                    { icon: Instagram, href: "#", label: "Instagram" },
                    { icon: Youtube,   href: "#", label: "YouTube" },
                    { icon: Twitter,   href: "#", label: "Twitter" },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-11 h-11 border border-brand-border flex items-center justify-center text-brand-muted hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </a>
                  ))}
                </div>
                <p className="font-sans text-[13px] text-brand-muted leading-relaxed max-w-sm">
                  Tag us in your Kalaashe looks — we feature community styling on our Instagram every Friday.
                  Use <span className="text-brand-gold">#WearKalaashe</span> to be featured.
                </p>
              </motion.div>

              {/* FAQ */}
              <motion.div variants={fadeInUp}>
                <p className="section-label mb-6">Frequently Asked</p>
                <div>
                  {FAQ.map(({ q, a }) => (
                    <AccordionFAQ key={q} q={q} a={a} />
                  ))}
                </div>
                <div className="mt-8 p-6 border border-brand-border bg-brand-surface">
                  <p className="font-sans text-[13px] text-brand-muted leading-relaxed">
                    Didn&apos;t find your answer? Send us a message and we&apos;ll get back to you within 24 hours.
                    We genuinely read and reply to everything.
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.9, ease: EASE_LUXURY }}
              className="bg-brand-surface border border-brand-border p-8 md:p-10 self-start sticky top-24"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-12"
                >
                  <CheckCircle className="w-12 h-12 text-brand-gold mb-5" strokeWidth={1} />
                  <h3 className="font-serif text-2xl text-brand-white mb-3">Message received.</h3>
                  <p className="font-sans text-sm text-brand-muted leading-relaxed max-w-xs">
                    We&apos;ll get back to you within 24 hours. In the meantime, browse the collection.
                  </p>
                  <Link href="/shop" className="btn-primary mt-8 group">
                    <span className="flex items-center gap-2">Shop Now <ArrowRight className="w-3.5 h-3.5" /></span>
                  </Link>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <p className="font-serif text-xl text-brand-white mb-1">Send a Message</p>
                    <p className="text-[12px] font-sans text-brand-muted">We read and reply to everything personally.</p>
                  </div>

                  {/* Topic */}
                  <div>
                    <label className="block text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-2">
                      Topic <span className="text-brand-gold">*</span>
                    </label>
                    <select
                      value={topic}
                      onChange={e => setTopic(e.target.value)}
                      className="w-full bg-brand-card border border-brand-border text-brand-white text-[13px] font-sans px-4 py-3 outline-none focus:border-brand-gold transition-colors duration-300"
                    >
                      {TOPICS.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>

                  {/* Name + Email */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: "name",  label: "Name",  type: "text",  placeholder: "Your name" },
                      { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                    ].map(({ id, label, type, placeholder }) => (
                      <div key={id}>
                        <label htmlFor={id} className="block text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-2">
                          {label} <span className="text-brand-gold">*</span>
                        </label>
                        <input
                          id={id}
                          type={type}
                          required
                          placeholder={placeholder}
                          className="w-full bg-brand-card border border-brand-border text-brand-white text-[13px] font-sans px-4 py-3 outline-none focus:border-brand-gold transition-colors duration-300 placeholder-brand-muted/40"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Order number (conditional) */}
                  {(topic === "Order Support" || topic === "Returns & Exchanges") && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.3 }}
                    >
                      <label className="block text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-2">Order Number</label>
                      <input
                        type="text"
                        placeholder="KLS-XXXXXX"
                        className="w-full bg-brand-card border border-brand-border text-brand-white text-[13px] font-sans px-4 py-3 outline-none focus:border-brand-gold transition-colors duration-300 placeholder-brand-muted/40"
                      />
                    </motion.div>
                  )}

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-2">
                      Message <span className="text-brand-gold">*</span>
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      placeholder="Tell us what you need — the more detail, the better."
                      className="w-full bg-brand-card border border-brand-border text-brand-white text-[13px] font-sans px-4 py-3 outline-none focus:border-brand-gold transition-colors duration-300 placeholder-brand-muted/40 resize-none"
                    />
                  </div>

                  <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
                    <span>{loading ? "Sending..." : "Send Message"}</span>
                  </button>

                  <p className="text-[11px] font-sans text-brand-muted text-center">
                    By submitting, you agree to our{" "}
                    <Link href="#" className="text-brand-gold hover:underline">Privacy Policy</Link>.
                    We never share your data.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STORE INFO ────────────────────────────────────────── */}
      <section className="bg-brand-surface border-y border-brand-border py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="section-label mb-4">Flagship Studio</p>
              <p className="font-serif text-lg text-brand-white mb-2">London</p>
              <p className="font-sans text-[13px] text-brand-muted leading-relaxed">
                Shoreditch, East London<br />
                By appointment only<br />
                Mon – Fri, 10am – 5pm
              </p>
            </div>
            <div>
              <p className="section-label mb-4">Press Office</p>
              <p className="font-serif text-lg text-brand-white mb-2">Editorial & Media</p>
              <p className="font-sans text-[13px] text-brand-muted leading-relaxed">
                press@kalaashe.com<br />
                Sample requests welcome<br />
                48h response time
              </p>
            </div>
            <div>
              <p className="section-label mb-4">Wholesale</p>
              <p className="font-serif text-lg text-brand-white mb-2">Trade Accounts</p>
              <p className="font-sans text-[13px] text-brand-muted leading-relaxed">
                wholesale@kalaashe.com<br />
                Minimum opening order applies<br />
                Worldwide shipping available
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
