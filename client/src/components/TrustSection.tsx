import { Shield, Users, FlaskConical } from "lucide-react";

export default function TrustSection() {
  const stats = [
    {
      icon: Users,
      value: "10,000+",
      label: "Personalized Plans Created",
    },
    {
      icon: FlaskConical,
      value: "Science-Backed",
      label: "Evidence-Based Recommendations",
    },
    {
      icon: Shield,
      value: "Trusted",
      label: "Safe & Effective Supplements",
    },
  ];

  return (
    <section className="py-12 border-t border-b">
      <div className="container px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-2">
              <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" data-testid={`icon-stat-${index + 1}`} />
              <div className="text-2xl font-bold" data-testid={`text-stat-value-${index + 1}`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${index + 1}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
