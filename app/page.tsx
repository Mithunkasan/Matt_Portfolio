import React from "react";
import { Navbar } from "@/components/common/Navbar";
import { IntroHeader } from "@/components/sections/IntroHeader";
import { HeroAboutStage } from "@/components/sections/HeroAboutStage";
import { SoftwareDevelopment } from "@/components/sections/SoftwareDevelopment";
import { ResearchAnalytics } from "@/components/sections/ResearchAnalytics";
import { DataScienceAnalytics } from "@/components/sections/DataScienceAnalytics";
import { AIMLTeam } from "@/components/sections/AIMLTeam";
import { AIProducts } from "@/components/sections/AIProducts";
import { HardwareEngineering } from "@/components/sections/HardwareEngineering";
import { BusinessAnalyst } from "@/components/sections/BusinessAnalyst";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { GlobalPresence } from "@/components/sections/GlobalPresence";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/common/Footer";
import { SectionEntrance } from "@/components/animations/CardAnimations";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fafcfd] text-[#061e43]">
      {/* High-Performance Cinematic Video Intro (Pauses GPU decoding when scrolled past) */}
      <IntroHeader />

      {/* Main Page Workspace Sliding over Intro */}
      <div className="relative mt-[100vh] z-10 bg-[#fafcfd] text-[#061e43] shadow-[0_-20px_50px_rgba(3,15,35,0.35)] flex flex-col flex-grow">
        <Navbar />
        <main className="flex-grow">
          <HeroAboutStage>
            <SoftwareDevelopment />
          </HeroAboutStage>
          <SectionEntrance>
            <ResearchAnalytics />
          </SectionEntrance>
          <SectionEntrance>
            <DataScienceAnalytics />
          </SectionEntrance>
          <SectionEntrance>
            <AIMLTeam />
          </SectionEntrance>
          <SectionEntrance>
            <AIProducts />
          </SectionEntrance>
          <SectionEntrance>
            <HardwareEngineering />
          </SectionEntrance>
          <SectionEntrance>
            <BusinessAnalyst />
          </SectionEntrance>
          <SectionEntrance>
            <FeaturedProjects />
          </SectionEntrance>
          <SectionEntrance>
            <GlobalPresence />
          </SectionEntrance>
          <SectionEntrance>
            <Contact />
          </SectionEntrance>
        </main>
        <Footer />
      </div>
    </div>
  );
}
