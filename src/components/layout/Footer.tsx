"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Youtube, Twitter } from "lucide-react";
import { staggerContainer, fadeInUp, VIEWPORT_ONCE } from "@/lib/animations";

const footerLinks = {
  Shop:  [
    { label: "New Arrivals",  href: "/shop" },
    { label: "Collections",   href: "/collections" },
    { label: "Best Sellers",  href: "/shop" },
    { label: "Lookbook",      href: "/lookbook" },
  ],
  Help:  [
    { label: "Sizing Guide",         href: "/contact" },
    { label: "Shipping & Returns",   href: "/contact" },
    { label: "Track Order",          href: "/contact" },
    { label: "Contact Us",           href: "/contact" },
    { label: "FAQs",                 href: "/contact" },
  ],
  Brand: [
    { label: "Our Story",    href: "/about" },
    { label: "Sustainability",href: "/about" },
    { label: "Press",        href: "/contact" },
    { label: "Wholesale",    href: "/contact" },
  ],
};

const socials = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube,   href: "#", label: "YouTube"   },
  { icon: Twitter,   href: "#", label: "Twitter"   },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-brand-charcoal border-t border-brand-border">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">

          {/* Brand */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-2"
          >
            <motion.div variants={fadeInUp}>
              <Link href="/" className="font-serif text-3xl font-semibold tracking-[0.3em] uppercase text-brand-white block mb-6">
                Kalaashe
              </Link>
            </motion.div>
            <motion.p variants={fadeInUp} className="font-serif text-brand-muted text-lg leading-relaxed max-w-xs mb-8 font-light italic">
              &ldquo;For those who wear silence louder than noise.&rdquo;
            </motion.p>
            <motion.div variants={fadeInUp} className="flex gap-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 border border-brand-border flex items-center justify-center text-brand-muted hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Nav Columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <motion.div
              key={heading}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              <motion.h4 variants={fadeInUp} className="text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-brand-gold mb-6">
                {heading}
              </motion.h4>
              <ul className="space-y-3.5">
                {links.map(({ label, href }) => (
                  <motion.li key={label} variants={fadeInUp}>
                    <Link
                      href={href}
                      className="text-[13px] font-sans text-brand-muted hover:text-brand-white transition-colors duration-300 hover-underline"
                    >
                      {label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="border-t border-brand-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-sans text-brand-muted tracking-wider">
            © {new Date().getFullYear()} Kalaashe. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {[
              { label: "Privacy Policy",   href: "/contact" },
              { label: "Terms of Service", href: "/contact" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-[11px] font-sans text-brand-muted hover:text-brand-white/60 transition-colors duration-300"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
