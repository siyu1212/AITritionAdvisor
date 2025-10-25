import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Beaker } from "lucide-react";

export default function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup submitted');
  };

  return (
    <footer className="py-12 border-t">
      <div className="container px-6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Beaker className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">SupplementAI</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-md">
                Get personalized, science-backed supplement recommendations tailored to your fitness goals and lifestyle.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Stay Updated</h3>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <Input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1"
                  required
                  data-testid="input-newsletter-email"
                />
                <Button type="submit" data-testid="button-newsletter-submit">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t text-sm text-muted-foreground">
            <div className="flex flex-wrap gap-6">
              <a href="#" className="hover:text-foreground transition-colors" data-testid="link-privacy">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground transition-colors" data-testid="link-terms">
                Terms of Service
              </a>
              <a href="#" className="hover:text-foreground transition-colors" data-testid="link-contact">
                Contact
              </a>
            </div>
            <p className="text-xs max-w-2xl text-center md:text-right">
              Disclaimer: Always consult with a healthcare professional before starting any supplement regimen. 
              We earn from qualifying purchases through affiliate links.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
