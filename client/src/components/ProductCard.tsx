import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import { SiAmazon } from "react-icons/si";

export interface ProductData {
  id: string;
  name: string;
  dosage: string;
  timing: string;
  benefit: string;
  price: string;
  store: "myprotein" | "iherb" | "amazon";
  affiliateLink: string;
  imageUrl?: string;
}

interface ProductCardProps {
  product: ProductData;
  onBuyClick: (productId: string, store: string) => void;
}

const storeIcons = {
  myprotein: () => <span className="text-xs font-bold">MP</span>,
  iherb: () => <span className="text-xs font-bold">iH</span>,
  amazon: SiAmazon,
};

const storeNames = {
  myprotein: "MyProtein",
  iherb: "iHerb",
  amazon: "Amazon",
};

export default function ProductCard({ product, onBuyClick }: ProductCardProps) {
  const StoreIcon = storeIcons[product.store];
  
  return (
    <Card className="overflow-hidden shadow-md hover-elevate transition-all">
      <div className="aspect-square bg-muted flex items-center justify-center relative">
        {product.imageUrl ? (
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-muted-foreground text-sm">Product Image</div>
        )}
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="gap-1">
            <StoreIcon className="h-3 w-3" />
          </Badge>
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-semibold mb-2" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mb-1">
            <span className="font-medium">Dosage:</span> {product.dosage}
          </p>
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">Timing:</span> {product.timing}
          </p>
        </div>
        
        <p className="text-base" data-testid={`text-benefit-${product.id}`}>
          {product.benefit}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold" data-testid={`text-price-${product.id}`}>
            {product.price}
          </span>
        </div>
        
        <Button 
          className="w-full gap-2"
          onClick={() => {
            console.log(`Buy clicked for ${product.name} on ${product.store}`);
            onBuyClick(product.id, product.store);
          }}
          data-testid={`button-buy-${product.id}`}
        >
          Buy on {storeNames[product.store]}
          <ExternalLink className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
