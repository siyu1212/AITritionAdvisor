import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sparkles, Zap, Shield } from "lucide-react";
import ProductCard, { type ProductData } from "./ProductCard";
import type { AssessmentData } from "./AssessmentForm";

interface ResultsDisplayProps {
  assessment: AssessmentData;
  products: ProductData[];
  onBuyClick: (productId: string, store: string) => void;
}

export default function ResultsDisplay({ assessment, products, onBuyClick }: ResultsDisplayProps) {
  const goalLabels: Record<string, string> = {
    "muscle-gain": "Muscle Gain",
    "fat-loss": "Fat Loss",
    "performance": "Athletic Performance",
    "general-health": "General Health & Wellness",
    "endurance": "Endurance Training",
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4" data-testid="badge-plan-count">
              {products.length} Supplements Recommended
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-results-title">
              Your Personalized Plan for {goalLabels[assessment.goal] || assessment.goal}
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto" data-testid="text-results-summary">
              Based on your {assessment.trainingDays} training days per week, {assessment.sleepHours} hours of sleep,
              and {assessment.dietPreference} diet, we've selected these supplements to help you achieve your goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onBuyClick={onBuyClick}
              />
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-center">Why These Supplements?</h3>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-trigger-protein">
                  <div className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-primary" />
                    <span className="font-semibold">Protein for Muscle Recovery</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-2">
                  High-quality protein supports muscle repair and growth after training. With {assessment.trainingDays} training
                  days per week, adequate protein intake is crucial for recovery and achieving your {goalLabels[assessment.goal]?.toLowerCase()} goals.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-trigger-creatine">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <span className="font-semibold">Creatine for Performance</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-2">
                  Creatine monohydrate is one of the most researched supplements, proven to enhance strength, power output,
                  and muscle mass. It's particularly effective for your training intensity and goals.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border rounded-lg px-6">
                <AccordionTrigger className="hover:no-underline" data-testid="accordion-trigger-recovery">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-primary" />
                    <span className="font-semibold">Recovery & Sleep Support</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-2">
                  With {assessment.sleepHours} hours of sleep, optimizing recovery is key. These supplements support better
                  sleep quality and faster recovery between training sessions.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
