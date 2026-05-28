import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Testimonials from "@/components/sections/Testimonials";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import Newsletter from "@/components/sections/Newsletter";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind Kalaashe — why we started, how we build, and what we believe about fashion.",
};

export default function AboutPage() {
  return (
    <>
      <AboutClient />
      <MarqueeStrip variant="border" speed="slow" />
      <Testimonials />
      <Newsletter />
      <div className="bg-brand-black py-4 md:py-6 border-t border-brand-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
        </div>
      </div>
    </>
  );
}
