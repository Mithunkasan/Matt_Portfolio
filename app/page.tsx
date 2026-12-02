import React from "react";
import { Navbar } from "@/components/common/Navbar";
import { IntroHeader } from "@/components/sections/IntroHeader";
import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { SoftwareDevelopment } from "@/components/sections/SoftwareDevelopment";
import { ResearchAnalytics } from "@/components/sections/ResearchAnalytics";
import { DataScienceAnalytics } from "@/components/sections/DataScienceAnalytics";
import { AIMLTeam } from "@/components/sections/AIMLTeam";
import { HardwareEngineering } from "@/components/sections/HardwareEngineering";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { GlobalPresence } from "@/components/sections/GlobalPresence";
import { InternalProducts } from "@/components/sections/InternalProducts";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { DevelopmentProcess } from "@/components/sections/DevelopmentProcess";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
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
          <Hero />
          <TrustedBy />
          <SectionEntrance>
            <About />
          </SectionEntrance>
          <SectionEntrance>
            <Services />
          </SectionEntrance>
          <SectionEntrance>
            <SoftwareDevelopment />
          </SectionEntrance>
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
            <HardwareEngineering />
          </SectionEntrance>
          <SectionEntrance>
            <FeaturedProjects />
          </SectionEntrance>
          <SectionEntrance>
            <GlobalPresence />
          </SectionEntrance>
          <SectionEntrance>
            <InternalProducts />
          </SectionEntrance>
          <SectionEntrance>
            <WhyChooseUs />
          </SectionEntrance>
          <SectionEntrance>
            <DevelopmentProcess />
          </SectionEntrance>
          <SectionEntrance>
            <Testimonials />
          </SectionEntrance>
          <SectionEntrance>
            <FAQ />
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
