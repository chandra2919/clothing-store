import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { collections, newArrivals } from "@/data";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import CollectionDetailClient from "./CollectionDetailClient";

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return collections.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const col = collections.find(c => c.slug === slug);
  if (!col) return { title: "Not Found" };
  return {
    title: `${col.name} — Kalaashe`,
    description: col.description,
    openGraph: {
      title: col.name,
      description: col.description,
      images: col.image ? [{ url: col.image }] : [],
    },
  };
}

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params;
  const collection = collections.find(c => c.slug === slug);
  if (!collection) notFound();

  // In a real app this would filter by collection.id
  // For now we show all products (great for demo/MVP)
  const products = newArrivals;

  return (
    <>
      <CollectionDetailClient collection={collection} products={products} />
      <MarqueeStrip variant="gold" />
    </>
  );
}
