import type { Metadata } from "next";
import ShopPageClient from "./ShopPageClient";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse the full Kalaashe collection — premium essentials, outerwear, and limited drops.",
};

export default function ShopPage() {
  return <ShopPageClient />;
}
