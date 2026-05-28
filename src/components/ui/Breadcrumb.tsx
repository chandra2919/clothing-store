"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer } from "@/lib/animations";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <motion.nav
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex items-center gap-1.5 flex-wrap"
      aria-label="Breadcrumb"
    >
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-1.5">
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-[11px] font-sans tracking-[0.12em] uppercase text-brand-muted hover:text-brand-white transition-colors duration-300"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={`text-[11px] font-sans tracking-[0.12em] uppercase ${
                  isLast ? "text-brand-white/80" : "text-brand-muted"
                }`}
              >
                {item.label}
              </span>
            )}
            {!isLast && (
              <ChevronRight className="w-2.5 h-2.5 text-brand-subtle shrink-0" />
            )}
          </span>
        );
      })}
    </motion.nav>
  );
}
