import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroVideoBackground from "@/components/hero/HeroVideoBackground";
import ProblemCards from "@/components/sections/ProblemCards";
import SolutionSteps from "@/components/sections/SolutionSteps";
import AudienceTabs from "@/components/sections/AudienceTabs";
import DeviceMockupVideo from "@/components/sections/DeviceMockupVideo";
import TrustStrip from "@/components/sections/TrustStrip";
import AITeaser from "@/components/sections/AITeaser";
import Faq from "@/components/sections/Faq";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <HeroVideoBackground />
        <ProblemCards />
        <SolutionSteps />
        <AudienceTabs />
        <DeviceMockupVideo />
        <TrustStrip />
        <AITeaser />
        <Faq />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
