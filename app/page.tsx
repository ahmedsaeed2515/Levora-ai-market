import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { TrustStrip } from "@/components/landing/TrustStrip";
import { ProblemSolution } from "@/components/landing/ProblemSolution";
import { Products } from "@/components/landing/Products";
import { ProfitCalculator } from "@/components/landing/ProfitCalculator";
import { OrderJourney } from "@/components/landing/OrderJourney";
import { Operations } from "@/components/landing/Operations";
import { ControlCenter } from "@/components/landing/ControlCenter";
import { Integrations } from "@/components/landing/Integrations";
import { Wallet } from "@/components/landing/Wallet";
import { SocialProof } from "@/components/landing/SocialProof";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { MobileStickyBar } from "@/components/landing/MobileStickyBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090A0D] text-[#111318] flex flex-col font-sans selection:bg-[#315CF5]/20 selection:text-[#315CF5]">
      {/* Sticky Header */}
      <Header />

      {/* 1. Hero Section (Dark) */}
      <Hero />

      {/* 2. Trust Strip (Light) */}
      <TrustStrip />

      {/* 3. Problem / Solution (Light) */}
      <ProblemSolution />

      {/* 4. Products Showcase (Light) */}
      <Products />

      {/* 5. Profit Calculator (Dark) */}
      <ProfitCalculator />

      {/* 6. Order Journey (Light) */}
      <OrderJourney />

      {/* 7. Operations & Capabilities (Light) */}
      <Operations />

      {/* 8. Control Center Showcase (Dark) */}
      <ControlCenter />

      {/* 9. Integrations (Light) */}
      <Integrations />

      {/* 10. Financials & Wallet (Light) */}
      <Wallet />

      {/* 11. Social Proof (Light / Dark Mix) */}
      <SocialProof />

      {/* 12. FAQ (Light) */}
      <FAQ />

      {/* 13. Final CTA (Cobalt) */}
      <FinalCTA />

      {/* 14. Footer (Dark) */}
      <Footer />

      {/* Mobile Floating Action Bar */}
      <MobileStickyBar />
    </main>
  );
}
