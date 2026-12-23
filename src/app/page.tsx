import { PARTNERS } from "@/data/partners";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { PartnersSection } from "@/components/partners-section";
import { KickSection } from "@/components/kick-section";
import { About } from "@/components/about";
import { Footer } from "@/components/footer";
import { AgeGate } from "@/components/age-gate";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-void text-white">
      <AgeGate />
      <Nav />
      <Hero partnerCount={PARTNERS.length} />
      <Marquee />
      <PartnersSection />
      <KickSection />
      <About />
      <Footer />

      {/* fixed 18+ badge */}
      <div className="fixed bottom-4 left-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-black/70 font-display text-[11px] font-black text-gold backdrop-blur glow-gold">
        18+
      </div>
    </main>
  );
}
