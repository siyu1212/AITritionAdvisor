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

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recommendedProducts, setRecommendedProducts] = useState<ProductData[]>([]);
  const [recommendationId, setRecommendationId] = useState<string | null>(null);

  const handleAssessmentSubmit = async (data: AssessmentData) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to generate recommendations');
      }

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to generate recommendations');
      }

      const products: ProductData[] = result.plan.supplements.map((supp: any) => ({
        id: supp.productId || supp.id,
        name: supp.name,
        dosage: supp.dosage,
        timing: supp.timing,
        benefit: supp.benefit,
        price: supp.price || 'Contact for pricing',
        store: supp.store || 'myprotein',
        affiliateLink: supp.affiliateLink,
      }));

      setAssessmentData(data);
      setRecommendedProducts(products);
      setRecommendationId(result.recommendationId);
      setShowResults(true);
      
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      console.error('Error submitting assessment:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBuyClick = async (productId: string, store: string) => {
    try {
      await fetch('/api/click', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          recommendationId,
          productId,
          store,
        }),
      });
      console.log(`Click tracked for product ${productId} on ${store}`);
    } catch (err) {
      console.error('Failed to track click:', err);
    }
  };

  if (showResults && assessmentData && recommendedProducts.length > 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header onGetStarted={scrollToAssessment} />
        <main className="flex-1">
          <ResultsDisplay
            assessment={assessmentData}
            products={recommendedProducts}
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
          {error && (
            <div className="container px-6 mb-8">
              <div className="max-w-2xl mx-auto bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-lg">
                <p className="font-semibold">Error</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          )}
          {isLoading ? (
            <div className="container px-6 py-24">
              <div className="max-w-2xl mx-auto text-center">
                <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mb-4"></div>
                <h2 className="text-2xl font-bold mb-2">Generating Your Plan...</h2>
                <p className="text-muted-foreground">
                  Analyzing your goals and creating personalized recommendations
                </p>
              </div>
            </div>
          ) : (
            <AssessmentForm onSubmit={handleAssessmentSubmit} />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
