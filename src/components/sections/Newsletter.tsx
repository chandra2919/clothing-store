"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE, EASE_LUXURY } from "@/lib/animations";

export default function Newsletter() {
  const [email,     setEmail]     = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused,   setFocused]   = useState(false);
  const [loading,   setLoading]   = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1200);
  };

  return (
    <section
      ref={sectionRef}
      id="newsletter"
      className="bg-brand-surface border-y border-brand-border relative overflow-hidden py-28 md:py-40"
    >
      {/* Parallax background image */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=60"
          alt=""
          fill
          className="object-cover object-center opacity-[0.05]"
          sizes="100vw"
          aria-hidden
        />
      </motion.div>

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-gold/[0.03] blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Decorative corners */}
        <div className="absolute top-0 left-0 w-24 h-24 border-l border-t border-brand-gold/10 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-24 h-24 border-r border-b border-brand-gold/10 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Copy */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            <motion.p variants={fadeInUp} className="section-label mb-6">
              Stay Informed
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="font-serif text-display-lg text-brand-white font-semibold leading-[0.92] tracking-[-0.02em] mb-6"
            >
              Be the First
              <br />
              <em className="font-light text-brand-white/50">to Know</em>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="font-sans text-[15px] text-brand-muted leading-[1.8] max-w-md"
            >
              New drops, exclusive access, and stories from behind
              the label — delivered to your inbox before anyone else.
              No noise. Just Kalaashe.
            </motion.p>

            {/* Perks */}
            <motion.ul variants={staggerContainer} className="mt-8 space-y-3">
              {[
                "Early access to new collections",
                "Exclusive subscriber-only discounts",
                "Behind-the-scenes editorials",
              ].map(perk => (
                <motion.li
                  key={perk}
                  variants={fadeInUp}
                  className="flex items-center gap-3 text-[13px] font-sans text-brand-muted"
                >
                  <span className="w-1 h-1 rounded-full bg-brand-gold shrink-0" />
                  {perk}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.9, ease: EASE_LUXURY }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE_LUXURY }}
                  className="flex flex-col items-center text-center py-16 border border-brand-gold/20 bg-brand-card px-8"
                >
                  <CheckCircle className="w-12 h-12 text-brand-gold mb-6" strokeWidth={1} />
                  <h3 className="font-serif text-2xl text-brand-white font-semibold mb-3">
                    You&apos;re in.
                  </h3>
                  <p className="font-sans text-sm text-brand-muted leading-relaxed max-w-xs">
                    Welcome to the inner circle. Expect something
                    worth opening in your inbox soon.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-6"
                >
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-3"
                    >
                      Email Address
                    </label>
                    <div
                      className={`flex items-center border-b-2 transition-colors duration-400 pb-3 ${
                        focused ? "border-brand-gold" : "border-brand-border"
                      }`}
                    >
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        placeholder="your@email.com"
                        className="flex-1 bg-transparent font-serif text-xl text-brand-white placeholder-brand-muted/40 outline-none"
                      />
                      <motion.button
                        type="submit"
                        disabled={loading}
                        whileTap={{ scale: 0.95 }}
                        className="shrink-0 ml-4 text-brand-gold hover:text-brand-gold-light transition-colors duration-300 disabled:opacity-50"
                        aria-label="Subscribe"
                      >
                        {loading ? (
                          <div className="w-5 h-5 border-2 border-brand-gold/30 border-t-brand-gold rounded-full animate-spin" />
                        ) : (
                          <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
                        )}
                      </motion.button>
                    </div>
                  </div>

                  <button type="submit" disabled={loading} className="btn-primary group self-stretch">
                    <span className="flex items-center justify-center gap-2.5">
                      {loading ? "Subscribing..." : "Subscribe to Kalaashe"}
                      {!loading && (
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                      )}
                    </span>
                  </button>

                  <p className="text-[11px] font-sans text-brand-muted text-center leading-relaxed">
                    No spam. Unsubscribe anytime. We respect your inbox
                    as much as we respect your wardrobe.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
