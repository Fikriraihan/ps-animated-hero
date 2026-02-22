import PlanetSurfCanvas from "@/components/PlanetSurfCanvas";
import CoreFeatures from "@/components/CoreFeatures";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050505] text-white selection:bg-white selection:text-black">
      <PlanetSurfCanvas />
      <CoreFeatures />
      <Testimonials />
      <FinalCTA />
      
      {/* Footer / Copyright */}
      <footer className="py-8 text-center text-white/20 text-xs">
        &copy; {new Date().getFullYear()} Planet Surf. All rights reserved.
      </footer>
    </main>
  );
}
