import { ArrowRight, CheckCircle, DollarSign, TrendingUp, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-farm.jpg";
import { Navigate, useNavigate } from "react-router-dom";

const benefits = [
  { icon: CheckCircle, label: "Reduce Risk" },
  { icon: DollarSign, label: "Avoid Debt" },
  { icon: TrendingUp, label: "Better Prices" },
];

export function Hero() {
  const navigate = useNavigate();
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Aerial view of farm with drone"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <p className="text-primary-foreground/80 text-lg mb-4 animate-fade-in">
          Stop Gambling with Your Farm
        </p>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4 animate-fade-in-up">
          End the Guesswork
        </h1>
        
        <p className="text-2xl md:text-3xl font-semibold text-primary mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          Right Crop. Right Plan. Right Market.
        </p>
        
        <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Every year, farmers take loans for crops that fail or don't sell. Not anymore. Know before you plant.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <Button variant="hero" size="xl" type="button" onClick={() => navigate("/farm-plan")}>
            Start My Farm Plan
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button variant="heroOutline" size="xl">
            <span className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center text-xs">▶</span>
            How It Works
          </Button>
        </div>

        {/* Benefits */}
        <div className="flex flex-wrap justify-center gap-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-2 bg-background/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <benefit.icon className="w-5 h-5 text-primary" />
              <span className="text-primary-foreground font-medium">{benefit.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Chat Button */}
      <button className="chat-button">
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">Talk with Us</span>
      </button>
    </section>
  );
}
