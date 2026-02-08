import { useState } from "react";
import { FileText, DollarSign, Users, Phone, User, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const benefits = [
  { icon: DollarSign, title: "Fair Price", description: "Get more money for your crops" },
  { icon: Users, title: "No Middlemen", description: "Sell directly to buyers" },
  { icon: Phone, title: "We Call You", description: "We connect you with buyers" },
];

export function Marketplace() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  return (
    <section id="marketplace" className="py-20 bg-gradient-to-b from-accent/30 to-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
            <FileText className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Sell Your Crops</h2>
          <p className="text-muted-foreground text-lg">Direct to Buyers • No Middlemen • Fair Price</p>
        </div>

        {/* Form Card */}
        <div className="max-w-xl mx-auto">
          <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
            {/* Progress Steps */}
            <div className="bg-primary p-4">
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4].map((s) => (
                  <div key={s} className="flex items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                        s <= step
                          ? "bg-primary-foreground text-primary"
                          : "bg-primary-foreground/30 text-primary-foreground"
                      }`}
                    >
                      {s < step ? <CheckCircle className="w-5 h-5" /> : s}
                    </div>
                    {s < 4 && (
                      <div
                        className={`w-8 h-0.5 mx-1 ${
                          s < step ? "bg-primary-foreground" : "bg-primary-foreground/30"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="p-8">
              <h3 className="text-xl font-bold text-foreground text-center mb-6">Your Details</h3>

              <div className="space-y-4">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                    <User className="w-4 h-4 text-primary" />
                    Your Name
                  </label>
                  <Input
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                    <Phone className="w-4 h-4 text-primary" />
                    Mobile Number
                  </label>
                  <Input
                    placeholder="10 digit number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <Button className="w-full" size="lg" onClick={() => setStep(Math.min(step + 1, 4))}>
                  Next
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-card rounded-xl p-6 text-center shadow-sm border border-border/50">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{
                  backgroundColor: index === 0 ? "hsl(145 60% 90%)" : index === 1 ? "hsl(210 60% 90%)" : "hsl(30 60% 90%)",
                }}
              >
                <benefit.icon
                  className="w-6 h-6"
                  style={{
                    color: index === 0 ? "hsl(145 60% 35%)" : index === 1 ? "hsl(210 60% 45%)" : "hsl(30 60% 40%)",
                  }}
                />
              </div>
              <h4 className="font-bold text-foreground mb-2">{benefit.title}</h4>
              <p className="text-sm text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
