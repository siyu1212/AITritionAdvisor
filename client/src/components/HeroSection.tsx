import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Supplement_product_hero_background_657897be.png";

interface HeroSectionProps {
  onGetStarted?: () => void;
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="container relative z-10 px-6 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-4xl mx-auto" data-testid="text-hero-headline">
          Your Personalized Supplement Plan in Minutes
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="text-hero-subheadline">
          Get science-backed supplement recommendations tailored to your fitness goals, training schedule, and lifestyle.
        </p>
        <Button 
          size="lg" 
          className="px-8 py-6 text-lg font-semibold h-auto"
          onClick={onGetStarted}
          data-testid="button-hero-cta"
        >
          Get Your Free Plan
        </Button>
      </div>
    </section>
  );
}
