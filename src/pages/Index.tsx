import Hero from "@/components/Hero";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import Timeline from "@/components/Timeline";
import CaseStudies from "@/components/CaseStudies";
import Achievements from "@/components/Achievements";
import ContentHub from "@/components/ContentHub";
import FinalCTA from "@/components/FinalCTA";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <About />
      <Expertise />
      <Timeline />
      <CaseStudies />
      <Achievements />
      <ContentHub />
      <FinalCTA />
    </main>
  );
};

export default Index;
