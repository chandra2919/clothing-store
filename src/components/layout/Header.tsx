"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Search, X, Menu, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/data";
import { EASE_LUXURY } from "@/lib/animations";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const pathname   = usePathname();
  const { count: cartCount } = useCart();
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-[500] transition-all duration-700",
          scrolled
            ? "bg-brand-black/96 backdrop-blur-md border-b border-brand-border"
            : "bg-transparent"
        )}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: EASE_LUXURY }}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center h-16 md:h-20">

            {/* Left nav — desktop */}
            <nav className="hidden md:flex items-center gap-7 flex-1">
              {navItems.slice(0, 2).map(item => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "group relative text-[11px] font-sans font-medium tracking-[0.18em] uppercase transition-colors duration-300",
                    isActive(item.href)
                      ? "text-brand-white"
                      : "text-brand-white/55 hover:text-brand-white"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-px bg-brand-gold transition-all duration-500",
                      isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              ))}
            </nav>

            {/* Center — Logo */}
            <Link
              href="/"
              className="font-serif text-[1.375rem] md:text-[1.625rem] font-semibold tracking-[0.28em] text-brand-white uppercase select-none mx-auto"
            >
              Kalaashe
            </Link>

            {/* Right nav + actions */}
            <div className="flex items-center gap-1 md:gap-3 flex-1 justify-end">
              <nav className="hidden md:flex items-center gap-7 mr-5">
                {navItems.slice(2).map(item => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "group relative text-[11px] font-sans font-medium tracking-[0.18em] uppercase transition-colors duration-300",
                      isActive(item.href)
                        ? "text-brand-white"
                        : "text-brand-white/55 hover:text-brand-white"
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-px bg-brand-gold transition-all duration-500",
                        isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                      )}
                    />
                  </Link>
                ))}
              </nav>

              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 text-brand-white/60 hover:text-brand-white transition-colors duration-300"
                aria-label="Search"
              >
                <Search className="w-[17px] h-[17px]" strokeWidth={1.5} />
              </button>

              <Link
                href="/cart"
                className="relative p-2.5 text-brand-white/60 hover:text-brand-white transition-colors duration-300"
                aria-label="Cart"
              >
                <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 bg-brand-gold text-brand-black text-[8px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setMenuOpen(true)}
                className="md:hidden p-2.5 text-brand-white/60 hover:text-brand-white transition-colors duration-300"
                aria-label="Open menu"
              >
                <Menu className="w-[17px] h-[17px]" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile Drawer ─────────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[600]"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: EASE_LUXURY }}
              className="fixed top-0 right-0 h-full w-[82vw] max-w-sm bg-brand-surface z-[700] flex flex-col"
            >
              <div className="flex items-center justify-between px-7 h-20 border-b border-brand-border">
                <Link href="/" className="font-serif text-lg tracking-[0.2em] uppercase text-brand-white">
                  Kalaashe
                </Link>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 text-brand-white/50 hover:text-brand-white transition-colors"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="flex-1 px-7 py-8 flex flex-col">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.07, duration: 0.5, ease: EASE_LUXURY }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "group flex items-center justify-between py-5 border-b border-brand-border transition-colors duration-300",
                        isActive(item.href)
                          ? "text-brand-gold"
                          : "text-brand-white/75 hover:text-brand-white"
                      )}
                    >
                      <span className="font-serif text-2xl font-light">{item.label}</span>
                      <ChevronRight className={cn(
                        "w-4 h-4 transition-all duration-300",
                        isActive(item.href) ? "opacity-100 text-brand-gold" : "opacity-0 group-hover:opacity-100"
                      )} />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="px-7 pb-10 space-y-4">
                <Link href="/shop" className="btn-primary w-full justify-center text-center block">
                  <span>Shop Now</span>
                </Link>
                <p className="text-center text-[10px] text-brand-muted tracking-widest uppercase">
                  Free shipping on orders over $200
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Search Overlay ──────────────────────────────────────────── */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[800] bg-brand-black/97 backdrop-blur-lg flex flex-col items-center justify-center px-6"
          >
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-6 right-6 p-3 text-brand-white/50 hover:text-brand-white transition-colors"
            >
              <X className="w-6 h-6" strokeWidth={1.5} />
            </button>

            <p className="section-label mb-8">Search Kalaashe</p>

            <div className="w-full max-w-2xl">
              <div className="flex items-center border-b-2 border-brand-border focus-within:border-brand-gold transition-colors duration-400 pb-3">
                <Search className="w-5 h-5 text-brand-muted mr-4 shrink-0" strokeWidth={1.5} />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search collections, products..."
                  className="w-full bg-transparent font-serif text-2xl text-brand-white placeholder-brand-muted/40 outline-none"
                />
              </div>
            </div>

            <div className="mt-10 flex gap-2.5 flex-wrap justify-center">
              {["Essentials", "Outerwear", "SS25", "Accessories", "New Arrivals"].map(tag => (
                <Link
                  key={tag}
                  href={`/shop?q=${tag.toLowerCase()}`}
                  onClick={() => setSearchOpen(false)}
                  className="px-4 py-2 border border-brand-border text-brand-muted text-[11px] uppercase tracking-widest hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
