import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-brand-black min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="section-label mb-6">404 — Not Found</p>
      <h1 className="font-serif text-[clamp(5rem,15vw,14rem)] text-brand-white/10 font-semibold leading-none tracking-[-0.04em] mb-8 select-none">
        404
      </h1>
      <p className="font-serif text-2xl text-brand-white font-semibold mb-3">
        This page got lost.
      </p>
      <p className="font-sans text-sm text-brand-muted mb-10 max-w-xs">
        It might have moved, been retired, or never existed.
        Either way, here's somewhere better to be.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link href="/" className="btn-primary group">
          <span className="flex items-center gap-2.5">
            Go Home
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
          </span>
        </Link>
        <Link href="/shop" className="btn-outline">
          <span>Shop</span>
        </Link>
      </div>
    </section>
  );
}
