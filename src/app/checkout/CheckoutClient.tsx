"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ArrowLeft, Check, ShoppingBag,
  CreditCard, MapPin, Package, Lock,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { EASE_LUXURY } from "@/lib/animations";

type Step = "shipping" | "payment" | "confirm";

interface ShippingForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

interface PaymentForm {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

const STEPS: { key: Step; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }[] = [
  { key: "shipping", label: "Shipping",    icon: MapPin     },
  { key: "payment",  label: "Payment",     icon: CreditCard },
  { key: "confirm",  label: "Confirmation",icon: Package    },
];

const stepIndex = (s: Step) => STEPS.findIndex(x => x.key === s);

function Field({
  label, value, onChange, type = "text", placeholder, maxLength, required,
}: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string; maxLength?: number; required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted">
        {label}{required && <span className="text-brand-gold ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
        className="bg-brand-surface border border-brand-border text-brand-white text-[13px] font-sans px-4 py-3 outline-none focus:border-brand-gold transition-colors duration-300 placeholder-brand-muted/40"
      />
    </div>
  );
}

function formatCard(v: string) {
  return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(v: string) {
  const raw = v.replace(/\D/g, "").slice(0, 4);
  return raw.length >= 3 ? `${raw.slice(0, 2)}/${raw.slice(2)}` : raw;
}

function generateOrderId() {
  return `KLS-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export default function CheckoutClient() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<Step>("shipping");
  const [orderId, setOrderId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const shipping = subtotal >= 200 ? 0 : 15;
  const tax      = Math.round(subtotal * 0.08 * 100) / 100;
  const total    = subtotal + shipping + tax;

  const [ship, setShip] = useState<ShippingForm>({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", zip: "", country: "United States",
  });

  const [pay, setPay] = useState<PaymentForm>({
    cardName: "", cardNumber: "", expiry: "", cvc: "",
  });

  const updateShip = (k: keyof ShippingForm) => (v: string) => setShip(s => ({ ...s, [k]: v }));
  const updatePay  = (k: keyof PaymentForm)  => (v: string) => setPay(p => ({ ...p, [k]: v }));

  const shipValid = ship.firstName && ship.lastName && ship.email && ship.address && ship.city && ship.zip;
  const payValid  = pay.cardName && pay.cardNumber.replace(/\s/g, "").length === 16 && pay.expiry.length === 5 && pay.cvc.length >= 3;

  const placeOrder = async () => {
    setIsProcessing(true);
    // Simulate network delay
    await new Promise(r => setTimeout(r, 1800));
    const id = generateOrderId();
    setOrderId(id);
    clearCart();
    setIsProcessing(false);
    setStep("confirm");
  };

  // Redirect empty cart away from checkout (except confirm)
  if (items.length === 0 && step !== "confirm") {
    return (
      <section className="bg-brand-black min-h-screen pt-40 pb-20 flex flex-col items-center justify-center text-center px-6">
        <ShoppingBag className="w-14 h-14 text-brand-border mb-6" strokeWidth={1} />
        <p className="font-serif text-2xl text-brand-white/60 mb-2">Your bag is empty</p>
        <p className="font-sans text-sm text-brand-muted mb-10 max-w-xs">
          Nothing to check out yet. Browse our collection first.
        </p>
        <Link href="/shop" className="btn-primary">
          <span className="flex items-center gap-2">Shop Now <ArrowRight className="w-3.5 h-3.5" /></span>
        </Link>
      </section>
    );
  }

  return (
    <section className="relative bg-brand-black min-h-screen pt-28 md:pt-36 pb-20 overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-brand-gold/[0.03] rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-stone-700/[0.05] rounded-full blur-[120px]" />
      </div>
      {/* Decorative lines */}
      <div className="absolute top-0 left-0 w-40 h-40 border-l border-t border-brand-gold/10 pointer-events-none z-0" />
      <div className="absolute top-0 right-0 w-40 h-40 border-r border-t border-brand-gold/10 pointer-events-none z-0" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">

        {/* ── Progress Stepper ─────────────────────────────── */}
        {step !== "confirm" && (
          <div className="flex items-center justify-center gap-0 mb-16">
            {STEPS.filter(s => s.key !== "confirm").map((s, i) => {
              const curr = stepIndex(step);
              const isDone = i < curr;
              const isActive = s.key === step;
              return (
                <div key={s.key} className="flex items-center">
                  <div className={`flex flex-col items-center gap-2 ${isActive ? "text-brand-white" : isDone ? "text-brand-gold" : "text-brand-muted"}`}>
                    <div className={`w-9 h-9 flex items-center justify-center border transition-all duration-500 ${
                      isActive ? "border-brand-gold bg-brand-gold/10 text-brand-gold" :
                      isDone   ? "border-brand-gold bg-brand-gold text-brand-black" :
                                 "border-brand-border text-brand-muted"
                    }`}>
                      {isDone ? <Check className="w-4 h-4" /> : <s.icon className="w-4 h-4" />}
                    </div>
                    <span className="text-[10px] font-sans tracking-[0.15em] uppercase hidden sm:block">{s.label}</span>
                  </div>
                  {i < STEPS.filter(s => s.key !== "confirm").length - 1 && (
                    <div className={`w-16 md:w-28 h-px mx-3 transition-all duration-500 ${stepIndex(step) > i ? "bg-brand-gold" : "bg-brand-border"}`} />
                  )}
                </div>
              );
            })}
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* ═══════════════════════════════════════════════════════
              STEP 1 — SHIPPING
          ═══════════════════════════════════════════════════════ */}
          {step === "shipping" && (
            <motion.div
              key="shipping"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: EASE_LUXURY }}
              className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10"
            >
              <div>
                <div className="mb-8">
                  <p className="section-label mb-2">Step 1 of 2</p>
                  <h1 className="font-serif text-3xl md:text-4xl text-brand-white font-semibold">Shipping Details</h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field label="First Name"   value={ship.firstName} onChange={updateShip("firstName")} placeholder="Alex"   required />
                  <Field label="Last Name"    value={ship.lastName}  onChange={updateShip("lastName")}  placeholder="Morgan" required />
                  <div className="sm:col-span-2">
                    <Field label="Email Address" value={ship.email}  onChange={updateShip("email")}  type="email" placeholder="alex@example.com" required />
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Phone Number"  value={ship.phone}  onChange={updateShip("phone")}  type="tel" placeholder="+1 (555) 000-0000" />
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Street Address" value={ship.address} onChange={updateShip("address")} placeholder="123 Main Street, Apt 4B" required />
                  </div>
                  <Field label="City"        value={ship.city}  onChange={updateShip("city")}  placeholder="New York" required />
                  <Field label="State / Province" value={ship.state} onChange={updateShip("state")} placeholder="NY" />
                  <Field label="ZIP / Postal" value={ship.zip}   onChange={updateShip("zip")}   placeholder="10001" required />
                  <div>
                    <label className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted block mb-1.5">Country</label>
                    <select
                      value={ship.country}
                      onChange={e => updateShip("country")(e.target.value)}
                      className="w-full bg-brand-surface border border-brand-border text-brand-white text-[13px] font-sans px-4 py-3 outline-none focus:border-brand-gold transition-colors duration-300"
                    >
                      {["United States", "United Kingdom", "Canada", "Australia", "Germany", "France", "Japan", "Singapore", "UAE", "Nigeria", "India"].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-8 p-5 border border-brand-border bg-brand-surface/50">
                  <p className="text-[11px] font-sans text-brand-muted">
                    <span className="text-brand-gold font-medium">Free shipping</span> on orders over $200.
                    Standard delivery 5–7 business days. Express available at payment step.
                  </p>
                </div>

                <button
                  onClick={() => shipValid && setStep("payment")}
                  disabled={!shipValid}
                  className={`mt-8 w-full py-4 text-[11px] font-sans font-medium tracking-[0.2em] uppercase flex items-center justify-center gap-2.5 transition-all duration-500 ${
                    shipValid
                      ? "bg-brand-white text-brand-black hover:bg-brand-gold cursor-pointer"
                      : "bg-brand-white/10 text-brand-white/30 cursor-not-allowed"
                  }`}
                >
                  Continue to Payment <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <OrderSummaryPanel items={items} subtotal={subtotal} shipping={shipping} tax={tax} total={total} />
            </motion.div>
          )}

          {/* ═══════════════════════════════════════════════════════
              STEP 2 — PAYMENT
          ═══════════════════════════════════════════════════════ */}
          {step === "payment" && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: EASE_LUXURY }}
              className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10"
            >
              <div>
                <div className="mb-8">
                  <p className="section-label mb-2">Step 2 of 2</p>
                  <h1 className="font-serif text-3xl md:text-4xl text-brand-white font-semibold">Payment</h1>
                </div>

                {/* Credit Card Preview */}
                <div className="relative h-48 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black border border-brand-border rounded-sm mb-8 p-7 overflow-hidden select-none">
                  <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: "radial-gradient(circle at 80% 50%, #C4A35A, transparent 60%)" }}
                  />
                  <div className="flex justify-between items-start mb-10">
                    <span className="font-serif text-xl tracking-[0.2em] text-brand-white/90">Kalaashe</span>
                    <div className="flex gap-1">
                      <div className="w-8 h-8 rounded-full bg-brand-gold/80" />
                      <div className="w-8 h-8 rounded-full bg-brand-gold/40 -ml-4" />
                    </div>
                  </div>
                  <p className="font-mono text-lg text-brand-white/70 tracking-[0.2em] mb-4">
                    {pay.cardNumber || "•••• •••• •••• ••••"}
                  </p>
                  <div className="flex justify-between">
                    <div>
                      <p className="text-[9px] text-brand-muted uppercase tracking-widest mb-0.5">Card Holder</p>
                      <p className="text-[12px] font-sans text-brand-white uppercase tracking-wider">
                        {pay.cardName || "YOUR NAME"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] text-brand-muted uppercase tracking-widest mb-0.5">Expires</p>
                      <p className="text-[12px] font-sans text-brand-white">{pay.expiry || "MM/YY"}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5">
                  <Field label="Name on Card" value={pay.cardName}
                    onChange={v => updatePay("cardName")(v.toUpperCase())}
                    placeholder="ALEX MORGAN" required />
                  <Field label="Card Number" value={pay.cardNumber}
                    onChange={v => updatePay("cardNumber")(formatCard(v))}
                    placeholder="4242 4242 4242 4242" maxLength={19} required />
                  <div className="grid grid-cols-2 gap-5">
                    <Field label="Expiry Date" value={pay.expiry}
                      onChange={v => updatePay("expiry")(formatExpiry(v))}
                      placeholder="MM/YY" maxLength={5} required />
                    <Field label="CVC" value={pay.cvc}
                      onChange={v => updatePay("cvc")(v.replace(/\D/g, "").slice(0, 4))}
                      placeholder="123" maxLength={4} required />
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 p-4 border border-brand-border bg-brand-surface/50">
                  <Lock className="w-4 h-4 text-brand-gold shrink-0" />
                  <p className="text-[11px] font-sans text-brand-muted">
                    Your payment details are encrypted. This is a demo site — no real charges will occur.
                  </p>
                </div>

                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => setStep("shipping")}
                    className="flex items-center gap-2 px-6 py-4 border border-brand-border text-[11px] font-sans tracking-[0.15em] uppercase text-brand-muted hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>

                  <button
                    onClick={() => payValid && placeOrder()}
                    disabled={!payValid || isProcessing}
                    className={`flex-1 py-4 text-[11px] font-sans font-medium tracking-[0.2em] uppercase flex items-center justify-center gap-2.5 transition-all duration-500 ${
                      payValid && !isProcessing
                        ? "bg-brand-white text-brand-black hover:bg-brand-gold cursor-pointer"
                        : "bg-brand-white/10 text-brand-white/30 cursor-not-allowed"
                    }`}
                  >
                    {isProcessing ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full"
                        />
                        Processing…
                      </>
                    ) : (
                      <>Place Order — {formatPrice(total)} <Lock className="w-3 h-3" /></>
                    )}
                  </button>
                </div>
              </div>

              <OrderSummaryPanel items={items} subtotal={subtotal} shipping={shipping} tax={tax} total={total} />
            </motion.div>
          )}

          {/* ═══════════════════════════════════════════════════════
              STEP 3 — CONFIRMATION
          ═══════════════════════════════════════════════════════ */}
          {step === "confirm" && (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE_LUXURY }}
              className="max-w-2xl mx-auto text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6, ease: EASE_LUXURY }}
                className="w-20 h-20 border-2 border-brand-gold bg-brand-gold/10 flex items-center justify-center mx-auto mb-10"
              >
                <Check className="w-9 h-9 text-brand-gold" strokeWidth={1.5} />
              </motion.div>

              <p className="section-label mb-4">Order Confirmed</p>
              <h1 className="font-serif text-[clamp(2rem,6vw,4rem)] text-brand-white font-semibold leading-tight tracking-[-0.02em] mb-4">
                Thank You,<br />
                <em className="font-light text-brand-white/50">{ship.firstName || "Friend"}</em>
              </h1>

              <p className="font-sans text-[14px] text-brand-muted leading-relaxed mb-8 max-w-md mx-auto">
                Your order has been received and is being prepared with care.
                A confirmation will be sent to{" "}
                <span className="text-brand-white">{ship.email || "your email"}</span>.
              </p>

              <div className="bg-brand-surface border border-brand-border p-8 text-left mb-10">
                <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                  <div>
                    <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-1">Order ID</p>
                    <p className="font-mono text-sm text-brand-gold">{orderId}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-1">Est. Delivery</p>
                    <p className="font-sans text-sm text-brand-white">5–7 Business Days</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-1">Shipping To</p>
                    <p className="font-sans text-sm text-brand-white">{ship.city || "—"}, {ship.country}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-brand-muted mb-1">Order Total</p>
                    <p className="font-serif text-lg text-brand-white">{formatPrice(total)}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/" className="btn-primary">
                  <span className="flex items-center gap-2">Return Home <ArrowRight className="w-3.5 h-3.5" /></span>
                </Link>
                <Link href="/shop" className="btn-outline">
                  <span>Continue Shopping</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ─── Order Summary Sidebar ─────────────────────────── */
function OrderSummaryPanel({
  items, subtotal, shipping, tax, total,
}: {
  items: import("@/context/CartContext").CartItem[];
  subtotal: number; shipping: number; tax: number; total: number;
}) {
  return (
    <div className="bg-brand-surface border border-brand-border p-7 self-start sticky top-28">
      <h2 className="font-serif text-lg text-brand-white font-semibold mb-6">
        Order Summary
      </h2>

      <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-1">
        {items.map(item => (
          <div key={`${item.product.id}-${item.selectedSize}`} className="flex items-center gap-4">
            <div className="relative w-12 h-14 shrink-0 bg-brand-card overflow-hidden">
              {item.product.image ? (
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              ) : (
                <div className={`absolute inset-0 bg-gradient-to-br ${item.product.gradient}`} />
              )}
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-gold text-brand-black text-[8px] font-bold rounded-full flex items-center justify-center">
                {item.quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-serif text-sm text-brand-white leading-snug truncate">{item.product.name}</p>
              {item.selectedSize && (
                <p className="text-[10px] font-sans text-brand-muted mt-0.5">Size: {item.selectedSize}</p>
              )}
            </div>
            <p className="font-sans text-sm text-brand-white shrink-0">
              {formatPrice(item.product.price * item.quantity)}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-brand-border pt-5 space-y-3 text-[13px] font-sans">
        <div className="flex justify-between text-brand-muted">
          <span>Subtotal</span>
          <span className="text-brand-white">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-brand-muted">
          <span>Shipping</span>
          <span className={shipping === 0 ? "text-brand-gold" : "text-brand-white"}>
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </span>
        </div>
        <div className="flex justify-between text-brand-muted">
          <span>Tax (8%)</span>
          <span className="text-brand-white">{formatPrice(tax)}</span>
        </div>
        <div className="border-t border-brand-border pt-3 flex justify-between">
          <span className="font-medium text-brand-white uppercase tracking-wide text-[12px]">Total</span>
          <span className="font-serif text-xl text-brand-white">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}
