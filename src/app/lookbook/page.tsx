import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Gallery from "@/components/sections/Gallery";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import Newsletter from "@/components/sections/Newsletter";
import LookbookClient from "./LookbookClient";

export const metadata: Metadata = {
  title: "Lookbook",
  description: "The Kalaashe SS25 lookbook — editorial photography and styling from the new collection.",
};

export default function LookbookPage() {
  return (
    <>
      <LookbookClient />
      <MarqueeStrip variant="gold" />
      <Gallery />
      <Newsletter />
    </>
  );
}
