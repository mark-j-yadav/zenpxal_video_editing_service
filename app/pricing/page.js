import PricingCard from "@/components/pricing/PricingCard";
import FAQ from "@/components/pricing/FAQ";

export default function PricingPage() {
  return (
    <section className="min-h-screen bg-[#0B0B0F] text-white px-6 py-24">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-6">
          Simple, Transparent Pricing
        </h1>
        <p className="text-zinc-400 mb-16">
          Choose a plan that fits your content goals.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <PricingCard
            title="Starter"
            price="₹5,999"
            features={[
              "10 Reels / Shorts",
              "Basic Animations",
              "48h Delivery",
              "2 Revisions",
            ]}
          />

          <PricingCard
            title="Creator"
            price="₹14,999"
            popular
            features={[
              "30 Reels / Shorts",
              "Advanced Animations",
              "24h Delivery",
              "Unlimited Revisions",
            ]}
          />

          <PricingCard
            title="Brand"
            price="Custom"
            features={[
              "Ads + Reels",
              "Dedicated Editor",
              "Priority Delivery",
              "Monthly Strategy Call",
            ]}
          />
        </div>
      </div>

      <FAQ />
    </section>
  );
}
