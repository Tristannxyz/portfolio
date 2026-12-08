import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FloatingNavbar } from "./components/FloatingNavbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { PortfolioTransition } from "./components/PortfolioTransition";
import { PortfolioGallery } from "./components/PortfolioGallery";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeTab, setActiveTab] = useState<
    "projects" | "certificates" | "awards"
  >("projects");

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: 0,
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectPortfolioTab = (
    tab: "projects" | "certificates" | "awards"
  ) => {
    setActiveTab(tab);
    scrollToSection("Portfolio-Gallery");
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#050510]">
      <FloatingNavbar onNavigate={scrollToSection} />

      <main>
        <HeroSection />
        <AboutSection onSelectPortfolioTab={handleSelectPortfolioTab} />
        <PortfolioTransition />
        <PortfolioGallery
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
