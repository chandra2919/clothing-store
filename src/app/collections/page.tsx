import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { collections, newArrivals } from "@/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import Newsletter from "@/components/sections/Newsletter";
import CollectionsClient from "./CollectionsClient";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore Kalaashe curated collections — The Essentials, Outerwear Edit, SS25, and more.",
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
