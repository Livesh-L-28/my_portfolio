import { Hero } from "@/components/home/Hero";
import { BrandCredibilityStrip } from "@/components/home/BrandCredibilityStrip";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ExperienceTimeline } from "@/components/home/ExperienceTimeline";
import { EducationSection } from "@/components/home/EducationSection";
import { PublishedPackagesSection } from "@/components/home/PublishedPackagesSection";
import { CapabilityMap } from "@/components/home/CapabilityMap";
import { AboutPreview } from "@/components/home/AboutPreview";
import { AIEngineeringOdyssey } from "@/components/home/AIEngineeringOdyssey";
import { ArchitectureSection } from "@/components/home/ArchitectureSection";
import { ContactSection } from "@/components/home/ContactSection";

import { SectionWithGutters } from "@/components/layout/SectionWithGutters";
import { NeuralNetworkIllustration } from "@/components/edge-illustrations/NeuralNetworkIllustration";
import { LLMAttentionIllustration } from "@/components/edge-illustrations/LLMAttentionIllustration";
import { YoloDetectionIllustration } from "@/components/edge-illustrations/YoloDetectionIllustration";
import { RAGRetrievalIllustration } from "@/components/edge-illustrations/RAGRetrievalIllustration";
import { DockerCICDIllustration } from "@/components/edge-illustrations/DockerCICDIllustration";
import { PyPIPackageIllustration } from "@/components/edge-illustrations/PyPIPackageIllustration";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-x-clip">
      {/* 1. Hero Section: Executive profile, target roles, 1-click ATS & resume */}
      <SectionWithGutters
        leftIllustration={<NeuralNetworkIllustration />}
        rightIllustration={<LLMAttentionIllustration />}
        stickyTopClass="top-24"
      >
        <Hero />
      </SectionWithGutters>

      {/* 2. Enterprise & Academic Trust Ribbon (Chargebee, XARC, Femtosoft, Prathyusha, IIT Madras, PyPI) */}
      <BrandCredibilityStrip />

      {/* 3. Section 01: Flagship Featured Systems (NexaRAG, Sentinel AI, Aegis, LLMFirewall) */}
      <SectionWithGutters
        leftIllustration={<YoloDetectionIllustration />}
        rightIllustration={<RAGRetrievalIllustration />}
        stickyTopClass="top-28"
      >
        <FeaturedProjects />
      </SectionWithGutters>

      {/* 4. Section 02: Verified Industry Experience (Chargebee, XARC, Femtosoft) */}
      <ExperienceTimeline />

      {/* 5. Section 03: Academic Pedigree & Education (B.Tech AI & DS, 8.53 CGPA, IIT Madras, OpenCV) */}
      <EducationSection />

      {/* 6. Section 04: Published Packages & Open Source (4 PyPI distributions, 1.8k+ downloads) */}
      <SectionWithGutters
        leftIllustration={<DockerCICDIllustration />}
        rightIllustration={<PyPIPackageIllustration />}
        stickyTopClass="top-28"
      >
        <PublishedPackagesSection />
      </SectionWithGutters>

      {/* 7. Section 05: Core Engineering Capabilities & Stack */}
      <CapabilityMap />

      {/* 8. Section 06: Engineering Philosophy & System Principles */}
      <AboutPreview />

      {/* 9. Section 07: AI Engineering Odyssey & Architecture Topology (For Technical Reviewers) */}
      <AIEngineeringOdyssey />
      <ArchitectureSection />

      {/* 10. Contact & Direct Interview Scheduling */}
      <ContactSection />
    </div>
  );
}
