import { Beaker } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onGetStarted?: () => void;
}

export default function Header({ onGetStarted }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Beaker className="h-6 w-6 text-primary" data-testid="icon-logo" />
          <span className="text-xl font-bold" data-testid="text-brand">
            SupplementAI
          </span>
        </div>
        
        <nav className="flex items-center gap-6">
          <a 
            href="#how-it-works" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-how-it-works"
          >
            How It Works
          </a>
          <Button 
            onClick={onGetStarted}
            data-testid="button-get-started"
          >
            Get Started
          </Button>
        </nav>
      </div>
    </header>
  );
}
