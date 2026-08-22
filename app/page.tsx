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
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#08090E] dark:text-[#F8FAFC] flex flex-col font-sans selection:bg-[#0D9488]/30 selection:text-[#CCFBF1] transition-colors duration-200">
      {/* Clean Header with Bespoke Logo, Spacing, and Dark/Light Mode Switcher */}
      <Header />

      {/* Hero Section with Unified Theme & Live Stepper */}
      <Hero />

      {/* Trust Strip */}
      <TrustStrip />

      {/* Operational Comparison Engine */}
      <ProblemSolution />

      {/* Products Studio with Real Photography & High-Contrast Buttons */}
      <Products />

      {/* Financial Simulator */}
      <ProfitCalculator />

      {/* Control Center Telemetry */}
      <ControlCenter />

      {/* Order Execution Pipeline */}
      <OrderJourney />

      {/* Operations & Capabilities */}
      <Operations />

      {/* Platform Connectors */}
      <Integrations />

      {/* Financial Transparency & Wallet */}
      <Wallet />

      {/* Social Proof */}
      <SocialProof />

      {/* Frequently Asked Questions */}
      <FAQ />

      {/* Final Conversion CTA & Footer */}
      <FinalCTA />
      <Footer />

      {/* Mobile Sticky Bar */}
      <MobileStickyBar />
    </main>
  );
}
