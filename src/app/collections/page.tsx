import type { Metadata } from "next";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import Newsletter from "@/components/sections/Newsletter";
import CollectionsClient from "./CollectionsClient";

export const metadata: Metadata = {
  title: "Collections — Kalaashe",
  description: "Explore Kalaashe curated collections — The Essentials, Outerwear Edit, SS25, The Dress Edit, After Dark, Archive.",
  openGraph: {
    title: "Collections — Kalaashe",
    description: "Six distinct expressions. Every piece earns its place.",
    images: [{ url: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=1200&q=80" }],
  },
};

export default function CollectionsPage() {
  return (
    <>
      <CollectionsClient />
      <MarqueeStrip variant="gold" />
      <Newsletter />
    </>
  );
}
