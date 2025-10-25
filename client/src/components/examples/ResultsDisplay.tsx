import ResultsDisplay from '../ResultsDisplay';

export default function ResultsDisplayExample() {
  const mockAssessment = {
    goal: "muscle-gain",
    trainingDays: 5,
    sleepHours: 7,
    dietPreference: "omnivore",
    caffeineTolerance: "medium",
    budget: "moderate",
    experience: "intermediate",
  };

  const mockProducts = [
    {
      id: "1",
      name: "Whey Protein Isolate",
      dosage: "25g per serving",
      timing: "Post-workout & Morning",
      benefit: "Supports muscle recovery and growth with fast-absorbing protein.",
      price: "$29.99",
      store: "myprotein" as const,
      affiliateLink: "https://example.com",
    },
    {
      id: "2",
      name: "Creatine Monohydrate",
      dosage: "5g daily",
      timing: "Anytime (consistent daily use)",
      benefit: "Enhances strength, power, and muscle mass gains.",
      price: "$19.99",
      store: "amazon" as const,
      affiliateLink: "https://example.com",
    },
    {
      id: "3",
      name: "Omega-3 Fish Oil",
      dosage: "2 capsules daily",
      timing: "With meals",
      benefit: "Supports heart health, reduces inflammation, aids recovery.",
      price: "$24.99",
      store: "iherb" as const,
      affiliateLink: "https://example.com",
    },
  ];

  return (
    <ResultsDisplay
      assessment={mockAssessment}
      products={mockProducts}
      onBuyClick={(id, store) => console.log(`Buy clicked: ${id} from ${store}`)}
    />
  );
}
