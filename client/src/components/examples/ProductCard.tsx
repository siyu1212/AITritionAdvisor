import ProductCard from '../ProductCard';

export default function ProductCardExample() {
  const product = {
    id: "1",
    name: "Whey Protein Isolate",
    dosage: "25g per serving",
    timing: "Post-workout & Morning",
    benefit: "Supports muscle recovery and growth with fast-absorbing protein. Ideal for post-workout nutrition.",
    price: "$29.99",
    store: "myprotein" as const,
    affiliateLink: "https://example.com",
  };

  return (
    <div className="max-w-sm">
      <ProductCard 
        product={product} 
        onBuyClick={(id, store) => console.log(`Buy clicked: ${id} from ${store}`)}
      />
    </div>
  );
}
