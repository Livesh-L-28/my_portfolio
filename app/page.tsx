import { SimpleProfileHeader } from "@/components/home/SimpleProfileHeader";
import { BrandCredibilityStrip } from "@/components/home/BrandCredibilityStrip";
import { SimpleExperienceCards } from "@/components/home/SimpleExperienceCards";
import { SimpleProjectCards } from "@/components/home/SimpleProjectCards";
import { SimplePackageCards } from "@/components/home/SimplePackageCards";
import { ContactSection } from "@/components/home/ContactSection";
import { ScrollProgressTracker } from "@/components/ui/ScrollProgressTracker";
import { ScrollAmbientGlow } from "@/components/ui/ScrollAmbientGlow";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-x-clip relative">
      {/* Scroll-Driven Animations: Top Progress Bar & Floating Section Spy */}
      <ScrollProgressTracker />

      {/* Scroll-Driven Dynamic Ambient Lighting */}
      <ScrollAmbientGlow />

      {/* 1. Profile Details Header (GitHub, Bio, Links, Education, Screening Facts) */}
      <SimpleProfileHeader />

      {/* 2. Enterprise & Academic Trust Strip (Chargebee, XARC, Femtosoft, Prathyusha, IIT Madras, PyPI) */}
      <BrandCredibilityStrip />

      {/* 3. Work Experience Section as Cards (Chargebee, XARC, Femtosoft, Cognifyz) */}
      <SimpleExperienceCards />

      {/* 4. Flagship Projects Section as Cards (NexaRAG, Sentinel AI, Venipuncture VR, AI Visual Memory) */}
      <SimpleProjectCards />

      {/* 5. Python Package Section as Cards (llmfirewall-core, aireliability, aegis-resilience, logicfalcon, robust-adapt) */}
      <SimplePackageCards />

      {/* 6. Contact & Direct Interview Scheduling */}
      <ContactSection />
    </div>
  );
}
