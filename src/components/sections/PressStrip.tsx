"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE } from "@/lib/animations";

const PRESS = [
  { name: "Vogue",         quote: "The brand defining quiet luxury for a new generation." },
  { name: "Hypebeast",     quote: "Doing something genuinely different — and it shows." },
  { name: "Highsnobiety",  quote: "A masterclass in restraint. Every piece earns its price." },
  { name: "GQ",            quote: "The wardrobe reset you've been waiting for." },
  { name: "Business of Fashion", quote: "One of the decade's most compelling independent labels." },
];

export default function PressStrip() {
  return (
    <section className="bg-brand-surface border-y border-brand-border py-16 md:py-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <motion.p variants={fadeInUp} className="section-label text-center mb-10">As Seen In</motion.p>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-px border border-brand-border bg-brand-border">
            {PRESS.map((item, i) => (
              <motion.div
                key={item.name}
                variants={fadeInUp}
                className="bg-brand-surface hover:bg-brand-card transition-colors duration-300 p-6 md:p-8 text-center group"
              >
                <p className="font-serif text-[11px] font-semibold tracking-[0.3em] uppercase text-brand-gold group-hover:text-brand-gold-light transition-colors mb-4">
                  {item.name}
                </p>
                <p className="font-serif text-[13px] text-brand-white/50 italic leading-relaxed group-hover:text-brand-white/70 transition-colors">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
