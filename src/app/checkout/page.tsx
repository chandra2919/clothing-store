import type { Metadata } from "next";
import CheckoutClient from "./CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Kalaashe order.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
