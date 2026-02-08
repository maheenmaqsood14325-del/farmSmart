import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { SoilScanner } from "@/components/SoilScanner";
import { Marketplace } from "@/components/Marketplace";
import { SoilTypes } from "@/components/SoilTypes";
import { WaterRequirements } from "@/components/WaterRequirements";
import { CropRecommendations } from "@/components/CropRecommendations";
import { Resources } from "@/components/Resources";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <HowItWorks />
      <SoilScanner />
      <Marketplace />
      <SoilTypes />
      <WaterRequirements />
      <CropRecommendations />
      <Resources />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
