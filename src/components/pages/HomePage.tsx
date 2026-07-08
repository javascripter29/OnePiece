import { useState } from "react";
import { Hero } from "../sections/Hero";
import { SagasSection } from "../sections/SagasSection";
import { CrewSection } from "../sections/CrewSection";
import { WorldSection } from "../sections/WorldSection";
import { TreasureSection } from "../sections/TreasureSection";
import { Footer } from "../layout/Footer";
import { MobileMenu } from "../layout/MobileMenu";

export function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="bg-black text-white">
      <Hero menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <SagasSection />
      <CrewSection />
      <WorldSection />
      <TreasureSection />
      <Footer />
      <MobileMenu menuOpen={menuOpen} closeMenu={() => setMenuOpen(false)} />
    </main>
  );
}

