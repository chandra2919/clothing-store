import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { newArrivals } from "@/data";
import ProductDetailClient from "./ProductDetailClient";

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return newArrivals.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = newArrivals.find(p => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = newArrivals.find(p => p.slug === slug);
  if (!product) notFound();

  const related = newArrivals
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const fallbackRelated = related.length < 2
    ? newArrivals.filter(p => p.id !== product.id).slice(0, 4)
    : related;

  return <ProductDetailClient product={product} related={fallbackRelated} />;
}
