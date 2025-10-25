import { useState, useRef } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import TrustSection from "@/components/TrustSection";
import AssessmentForm, { type AssessmentData } from "@/components/AssessmentForm";
import ResultsDisplay from "@/components/ResultsDisplay";
import Footer from "@/components/Footer";
import { type ProductData } from "@/components/ProductCard";

export default function HomePage() {
  const [showResults, setShowResults] = useState(false);
  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null);
  const assessmentRef = useRef<HTMLDivElement>(null);

  const scrollToAssessment = () => {
    assessmentRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAssessmentSubmit = (data: AssessmentData) => {
    console.log('Assessment submitted:', data);
    setAssessmentData(data);
    setShowResults(true);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  const handleBuyClick = (productId: string, store: string) => {
    console.log(`Tracking click for product ${productId} on ${store}`);
  };

  const mockProducts: ProductData[] = [
    {
      id: "1",
      name: "Whey Protein Isolate",
      dosage: "25g per serving",
      timing: "Post-workout & Morning",
      benefit: "Supports muscle recovery and growth with fast-absorbing protein. Ideal for post-workout nutrition and meeting daily protein requirements.",
      price: "$29.99",
      store: "myprotein",
      affiliateLink: "https://example.com",
    },
    {
      id: "2",
      name: "Creatine Monohydrate",
      dosage: "5g daily",
      timing: "Anytime (consistent daily use)",
      benefit: "Enhances strength, power output, and muscle mass gains. One of the most researched and effective supplements available.",
      price: "$19.99",
      store: "amazon",
      affiliateLink: "https://example.com",
    },
    {
      id: "3",
      name: "Omega-3 Fish Oil",
      dosage: "2 capsules daily",
      timing: "With meals",
      benefit: "Supports cardiovascular health, reduces inflammation, and aids in recovery. Essential fatty acids for overall wellness.",
      price: "$24.99",
      store: "iherb",
      affiliateLink: "https://example.com",
    },
    {
      id: "4",
      name: "Vitamin D3",
      dosage: "5000 IU daily",
      timing: "Morning with breakfast",
      benefit: "Supports immune function, bone health, and muscle recovery. Critical for overall health and performance.",
      price: "$12.99",
      store: "amazon",
      affiliateLink: "https://example.com",
    },
    {
      id: "5",
      name: "Magnesium Glycinate",
      dosage: "400mg before bed",
      timing: "Evening, 30 minutes before sleep",
      benefit: "Promotes better sleep quality, muscle relaxation, and recovery. Helps optimize rest and repair during sleep.",
      price: "$18.99",
      store: "iherb",
      affiliateLink: "https://example.com",
    },
  ];

  if (showResults && assessmentData) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header onGetStarted={scrollToAssessment} />
        <main className="flex-1">
          <ResultsDisplay
            assessment={assessmentData}
            products={mockProducts}
            onBuyClick={handleBuyClick}
          />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onGetStarted={scrollToAssessment} />
      <main className="flex-1">
        <HeroSection onGetStarted={scrollToAssessment} />
        <TrustSection />
        <HowItWorks />
        <div ref={assessmentRef}>
          <AssessmentForm onSubmit={handleAssessmentSubmit} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
