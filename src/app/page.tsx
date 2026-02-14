"use client";

import { useState } from "react";
import Navbar from "@/components/landing/Navbar";
import JourneyScene from "@/components/landing/JourneyScene";
import CTASection from "@/components/landing/CTASection";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/landing/Footer";
import ScrollProgress from "@/components/landing/ScrollProgress";

export default function LandingPage() {
  const [activeScene, setActiveScene] = useState(0);

  return (
    <div className="min-h-screen bg-[#050515] text-white">
      <Navbar />

      {/* Scroll-driven journey - 8 scenes */}
      <main>
        <JourneyScene
          totalScenes={8}
          onSceneChange={(index) => setActiveScene(index)}
        />

        {/* Features */}
        <FeaturesGrid />

        {/* How it works */}
        <HowItWorks />

        {/* Final CTA + footer */}
        <CTASection variant="secondary" />
        <Footer />
      </main>

      {/* Scroll progress dots */}
      <ScrollProgress totalScenes={8} activeScene={activeScene} />
    </div>
  );
}
