import HeroSection from "@/components/hero/HeroSection";
import ServicesSection from "@/components/services/ServicesSection";
import PricingPreview from "@/components/pricing/PricingPreview";
import CTASection from "@/components/cta/CTASection";

export default function HomePage() {
  return (
    <main className="bg-[#0B0B0F] text-white overflow-hidden">
      <HeroSection />
      <ServicesSection />
      <PricingPreview />
      <CTASection />
    </main>
  );
}
