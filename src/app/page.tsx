import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MinimalistStrip from "@/components/MinimalistStrip";
import ScrollTextReveal from "@/components/ScrollTextReveal";
import ArrowsSection from "@/components/ArrowsSection";
import ExperienceHighlights from "@/components/ExperienceHighlights";
import ScrollRevealText from "@/components/ScrollRevealText";
import ProcessSection from "@/components/ProcessSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black">
      <Navbar />
      <Hero />
      <MinimalistStrip />
      <ScrollTextReveal />
      <ArrowsSection />
      <ExperienceHighlights />
      <ScrollRevealText />
      <ProcessSection />
      <Footer />
    </main>
  );
}
