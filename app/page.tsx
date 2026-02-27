// import Navbar from "@/components/Navbar";
// import HeroSection from "@/components/HeroSection";
// import BelowFoldSection from "@/components/BelowFoldSection";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import BelowFoldSection from "../components/BelowFoldSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />

      {/* Below-fold sections give the page scroll depth */}
      <BelowFoldSection
        label="Our Mission"
        title="Built for explorers who push limits."
        body="ITZFIZZ crafts digital experiences that feel alive. Every pixel, every motion, every interaction is designed with intention — so your audience stays, scrolls, and converts."
      />

      <BelowFoldSection
        label="What We Do"
        title="Animation. Interaction. Motion."
        body="From scroll-driven storytelling to silky micro-interactions, we bring interfaces to life with engineering as precise as it is creative."
      />

      <BelowFoldSection
        label="Let's Work"
        title="Ready to launch something great?"
        body="Drop us a line and let's build something you'll be proud to show the world. We turn bold ideas into digital reality."
      />
    </main>
  );
}
