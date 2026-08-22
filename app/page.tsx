import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { TrustStrip } from "@/components/landing/TrustStrip";
import { ProblemSolution } from "@/components/landing/ProblemSolution";
import { Products } from "@/components/landing/Products";
import { ProfitCalculator } from "@/components/landing/ProfitCalculator";
import { ControlCenter } from "@/components/landing/ControlCenter";
import { OrderJourney } from "@/components/landing/OrderJourney";
import { Operations } from "@/components/landing/Operations";
import { Integrations } from "@/components/landing/Integrations";
import { Wallet } from "@/components/landing/Wallet";
import { SocialProof } from "@/components/landing/SocialProof";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { MobileStickyBar } from "@/components/landing/MobileStickyBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#08090E] text-[#F8FAFC] flex flex-col font-sans selection:bg-[#0D9488]/30 selection:text-[#CCFBF1]">
      {/* Sticky Header + Live Pulse Ticker */}
      <Header />

      {/* ZONE A: The Command Deck (Dark) */}
      <Hero />

      {/* ZONE B: Transformation & Marketplace (Light) */}
      <TrustStrip />
      <ProblemSolution />
      <Products />

      {/* ZONE C: The Financial Engine & Live Desk (Dark) */}
      <ProfitCalculator />
      <ControlCenter />

      {/* ZONE D: Execution Logistics & Financial Proof (Light) */}
      <OrderJourney />
      <Operations />
      <Integrations />
      <Wallet />
      <SocialProof />
      <FAQ />

      {/* ZONE E: The Close (Dark / Teal) */}
      <FinalCTA />
      <Footer />

      {/* Mobile Floating Action Bar */}
      <MobileStickyBar />
    </main>
  );
}
