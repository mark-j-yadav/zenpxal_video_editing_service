import ServiceCard from "@/components/services/ServiceCard";
import ProcessSection from "@/components/services/ProcessSection";

export default function ServicesPage() {
  return (
    <section className="min-h-screen bg-[#0B0B0F] text-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">
          Video Editing Services
        </h1>
        <p className="text-zinc-400 max-w-2xl mb-16">
          We help creators & brands grow with high-retention, 
          conversion-focused video edits.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <ServiceCard
            title="Short-form Video Editing"
            desc="High-engagement edits optimized for Instagram, YouTube Shorts & TikTok."
          />
          <ServiceCard
            title="Instagram Reels Editing"
            desc="Fast-paced, trend-aware reels that maximize watch time."
          />
          <ServiceCard
            title="Promotional & Ads Editing"
            desc="Cinematic ads that convert viewers into customers."
          />
          <ServiceCard
            title="Content Creator Editing"
            desc="End-to-end editing support for daily creators & influencers."
          />
        </div>
      </div>

      <ProcessSection />
    </section>
  );
}
