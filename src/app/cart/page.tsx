import type { Metadata } from "next";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import CartPageClient from "./CartPageClient";

export const metadata: Metadata = {
  title: "Cart",
  description: "Your Kalaashe shopping bag.",
};

export default function CartPage() {
  return (
    <>
      <CartPageClient />
      <MarqueeStrip variant="dark" />
    </>
  );
}
