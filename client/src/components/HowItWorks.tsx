import { Card } from "@/components/ui/card";
import { ClipboardList, Brain, ShoppingBag } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: ClipboardList,
      title: "Answer Questions",
      description: "Tell us about your fitness goals, training schedule, diet, and lifestyle in a quick 2-minute assessment.",
    },
    {
      icon: Brain,
      title: "AI Analysis",
      description: "Our science-backed algorithm analyzes your profile and creates a personalized supplement plan just for you.",
    },
    {
      icon: ShoppingBag,
      title: "Get Recommendations",
      description: "Receive your custom supplement stack with product recommendations and convenient affiliate links to purchase.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/30" id="how-it-works">
      <div className="container px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-how-it-works-title">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get your personalized supplement plan in three simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <Card key={index} className="p-8 text-center space-y-4 hover-elevate transition-all">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <step.icon className="h-8 w-8" data-testid={`icon-step-${index + 1}`} />
              </div>
              <h3 className="text-xl font-semibold" data-testid={`text-step-title-${index + 1}`}>
                {step.title}
              </h3>
              <p className="text-muted-foreground" data-testid={`text-step-description-${index + 1}`}>
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
