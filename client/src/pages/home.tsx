import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import TrustedBySection from "@/components/trusted-by-section";
import ResultsSection from "@/components/results-section";
import HowItWorksSection from "@/components/how-it-works-section";
import PilotOfferSection from "@/components/pilot-offer-section";
import PricingSection from "@/components/pricing-section";
import FAQSection from "@/components/faq-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <TrustedBySection />
      <ResultsSection />
      <HowItWorksSection />
      <PilotOfferSection />
      <PricingSection />
      <FAQSection />
      <Footer />
    </div>
  );
}
