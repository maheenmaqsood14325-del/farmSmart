import { Lightbulb, Calculator, Store, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: 1,
    title: "Smart Crop Planner",
    description: "Tell us your location, soil type, water availability, and season. We show you the best crops ranked by safety and profit.",
    features: ["See investment needed", "Know expected income", "Check risk level", "Compare multiple crops"],
    icon: Lightbulb,
  },
  {
    number: 2,
    title: "Budget & Loan Risk Checker",
    description: "Enter your money and loan amount. We calculate if you can afford the crop and show your debt risk level.",
    features: ["Break-even calculator", "Debt risk meter", "Profit estimator", "Loan safety check"],
    icon: Calculator,
  },
  {
    number: 3,
    title: "Smart Selling Plan",
    description: "Know where to sell, current prices, market demand, and get warnings if too many farmers are growing the same crop.",
    features: ["Nearby markets", "Price trends", "Demand levels", "Overproduction alerts"],
    icon: Store,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 section-gradient">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
            <Lightbulb className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-muted-foreground text-lg">3 simple steps to plan your farm and avoid debt</p>
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto space-y-6">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative bg-card rounded-2xl p-6 shadow-card border border-border/50 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Timeline connector */}
              {index < steps.length - 1 && (
                <div className="absolute left-[2.5rem] top-full w-0.5 h-6 bg-primary/30" />
              )}

              <div className="flex gap-6">
                {/* Number and Icon */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-2">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground mb-4">{step.description}</p>

                  {/* Features Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {step.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 bg-accent/50 rounded-lg px-3 py-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="hero" size="xl">
            Start Planning Now
            <ArrowRight className="w-5 h-5" />
          </Button>
          <p className="text-muted-foreground text-sm mt-4">
            Free • Takes only 5 minutes • No registration needed
          </p>
        </div>
      </div>
    </section>
  );
}
