import { Nav } from "../components/Nav/Nav";
import { HeroIndexSwap } from "../components/HeroIndexSwap/HeroIndexSwap";
import { Pipeline } from "../components/Pipeline/Pipeline";
import { KineticText } from "../components/KineticText/KineticText";
import { StackingSlides } from "../components/StackingSlides/StackingSlides";
import { HorizontalCarousel } from "../components/HorizontalCarousel/HorizontalCarousel";
import { ShrinkReveal } from "../components/ShrinkReveal/ShrinkReveal";
import { ScatterStack } from "../components/ScatterStack/ScatterStack";
import { LivingUICards } from "../components/LivingUICards/LivingUICards";
import { VideoPanel } from "../components/VideoPanel/VideoPanel";
import { Stats } from "../components/Stats/Stats";
import { Testimonials } from "../components/Testimonials/Testimonials";
import { CTASection } from "../components/CTASection/CTASection";
import { Footer } from "../components/Footer/Footer";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Nav />
      <HeroIndexSwap />
      <Pipeline />
      <KineticText />
      <StackingSlides />
      <HorizontalCarousel />
      <ShrinkReveal />
      <ScatterStack />
      <LivingUICards />
      <VideoPanel />
      <Stats />
      <Testimonials />
      <CTASection />
      <Footer />
    </motion.div>
  );
}
