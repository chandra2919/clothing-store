import Hero                from "@/components/sections/Hero";
import MarqueeStrip        from "@/components/sections/MarqueeStrip";
import FeaturedCollections from "@/components/sections/FeaturedCollections";
import NewArrivals         from "@/components/sections/NewArrivals";
import WhyKalaashe         from "@/components/sections/WhyKalaashe";
import BrandStory          from "@/components/sections/BrandStory";
import BestSellers         from "@/components/sections/BestSellers";
import PressStrip          from "@/components/sections/PressStrip";
import Testimonials        from "@/components/sections/Testimonials";
import Newsletter          from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip variant="gold" />
      <FeaturedCollections />
      <MarqueeStrip variant="dark" reverse />
      <NewArrivals limit={8} />
      <WhyKalaashe />
      <BrandStory />
      <MarqueeStrip variant="border" speed="slow" />
      <BestSellers />
      <PressStrip />
      <Testimonials />
      <Newsletter />
    </>
  );
}
