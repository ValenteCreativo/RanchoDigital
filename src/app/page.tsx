import Hero from "@/components/sections/Hero";
import TerritoriesMap from "@/components/sections/TerritoriesMap";
import HowItWorks from "@/components/sections/HowItWorks";
import StewardsSection from "@/components/sections/StewardsSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <TerritoriesMap />
      <HowItWorks />
      <StewardsSection />
      <Footer />
    </main>
  );
}
