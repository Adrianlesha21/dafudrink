import TopNavBar from "@/components/TopNavBar";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import HygieneSection from "@/components/HygieneSection";
import ProductCarousel from "@/components/ProductCarousel";
import BentoGrid from "@/components/BentoGrid";
import InvestSection from "@/components/InvestSection";
import OriginStorySection from "@/components/OriginStorySection";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <TopNavBar />
      <main className="overflow-x-hidden">
        <HeroSection />
        <StatsBar />
        <HygieneSection />
        <OriginStorySection />
        <InvestSection />
        <ProductCarousel />
        <BentoGrid />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
